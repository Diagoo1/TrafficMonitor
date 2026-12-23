using System.Diagnostics;
using System.Net.NetworkInformation;
using System.Net.Sockets;
using TrafficMonitor.Core;
using TrafficMonitor.Models;

namespace TrafficMonitor.Services;

/// <summary>
/// Measures traffic on one background loop. Events are raised on that loop's thread;
/// handlers must hand off to the UI without waiting for it.
/// </summary>
public sealed class NetworkService : IDisposable
{
    private static readonly TimeSpan ResolveEvery = TimeSpan.FromSeconds(5);
    private static readonly TimeSpan FlushEvery = TimeSpan.FromSeconds(30);

    private readonly Lock _gate = new();
    private readonly HistoryService _history;
    private readonly SettingsData _settings;
    private readonly CancellationTokenSource _stop = new();

    private NetworkInterface? _nic;
    private long _resolvedAt, _flushedAt, _sampledAt;
    private long _lastReceived = -1, _lastSent = -1;
    private volatile bool _resolveNow = true;

    private DateTime _today = DateTime.Today;
    private DayCount _count;
    private long _measured; // everything since the start, to tell whether there is traffic at all

    public event Action<NetworkSample>? Updated;
    public event Action<long, long>? LimitReached;

    public NetworkService(HistoryService history, SettingsData settings)
    {
        _history = history;
        _settings = settings;
        var day = history.GetDay(_today);
        _count = new DayCount(new Bytes(day.UploadBytes, day.DownloadBytes));
        _flushedAt = Stopwatch.GetTimestamp();
    }

    public void Start()
    {
        NetworkChange.NetworkAddressChanged += OnNetworkChanged;
        _ = Task.Run(LoopAsync);
    }

    private void OnNetworkChanged(object? sender, EventArgs e) => _resolveNow = true;

    /// <summary>Call after the monitored connection changes in settings.</summary>
    public void Reselect() => _resolveNow = true;

    private async Task LoopAsync()
    {
        while (!_stop.IsCancellationRequested)
        {
            try { Tick(); }
            catch (Exception ex) { Log.Error("Network tick", ex); }

            try { await Task.Delay(_settings.UpdateInterval, _stop.Token); }
            catch (OperationCanceledException) { return; }
        }
    }

    private void Tick()
    {
        NetworkSample sample;
        bool limitReached;
        lock (_gate)
        {
            if (_stop.IsCancellationRequested) return;

            if (DateTime.Today != _today)
            {
                _history.SetDay(_today, _count.Total.Up, _count.Total.Down);
                _today = DateTime.Today;
                var day = _history.GetDay(_today);
                _count = new DayCount(new Bytes(day.UploadBytes, day.DownloadBytes));
            }

            if (_resolveNow || Stopwatch.GetElapsedTime(_resolvedAt) > ResolveEvery) Resolve();

            var (upload, download) = Measure();
            limitReached = CheckLimit();

            if (Stopwatch.GetElapsedTime(_flushedAt) > FlushEvery) FlushLocked();

            sample = new NetworkSample(upload, download, _count.Total.Up, _count.Total.Down,
                _nic?.Name ?? (_settings.AutoSelect ? "" : _settings.SelectedConnection),
                _nic is null ? ConnectionKind.Other : KindOf(_nic), _nic is not null);
        }

        // Outside the lock, so a handler can never block a flush during shutdown.
        Updated?.Invoke(sample);
        if (limitReached) LimitReached?.Invoke(sample.TodayTotal, _settings.LimitBytes);
    }

    private (double Upload, double Download) Measure()
    {
        if (_nic is null) return (0, 0);

        long received, sent;
        try
        {
            var stats = _nic.GetIPStatistics();
            (received, sent) = (stats.BytesReceived, stats.BytesSent);
        }
        catch (NetworkInformationException)
        {
            _nic = null;
            _resolveNow = true;
            return (0, 0);
        }

        long now = Stopwatch.GetTimestamp();
        // Real elapsed time: the timer is never exact, and the PC may have slept.
        double seconds = Stopwatch.GetElapsedTime(_sampledAt, now).TotalSeconds;
        bool comparable = _lastReceived >= 0 && received >= _lastReceived && sent >= _lastSent && seconds > 0;
        long down = comparable ? received - _lastReceived : 0;
        long up = comparable ? sent - _lastSent : 0;
        (_lastReceived, _lastSent, _sampledAt) = (received, sent, now);

        _count.Measured(up, down);
        Interlocked.Add(ref _measured, up + down);
        return comparable ? (up / seconds, down / seconds) : (0, 0);
    }

    private void Resolve()
    {
        _resolveNow = false;
        _resolvedAt = Stopwatch.GetTimestamp();

        var up = NetworkInterface.GetAllNetworkInterfaces()
            .Where(n => n.OperationalStatus == OperationalStatus.Up && n.NetworkInterfaceType != NetworkInterfaceType.Loopback)
            .ToList();
        var next = _settings.AutoSelect
            ? FindInternetAdapter(up)
            : up.FirstOrDefault(n => n.Name == _settings.SelectedConnection);

        if (next?.Id != _nic?.Id) _lastReceived = _lastSent = -1;
        _nic = next;
    }

    /// <summary>The adapter Windows would route internet traffic through, not merely the first one listed.</summary>
    private static NetworkInterface? FindInternetAdapter(List<NetworkInterface> up)
    {
        const uint publicAddress = 0x08080808; // only a routing-table lookup; nothing is sent
        if (Native.GetBestInterface(publicAddress, out var index) == 0 &&
            up.FirstOrDefault(n => IndexOf(n) == index) is { } best)
            return best;
        return up.FirstOrDefault(n => n.GetIPProperties().GatewayAddresses.Count > 0);
    }

    private static int IndexOf(NetworkInterface nic)
    {
        try { return nic.GetIPProperties().GetIPv4Properties()?.Index ?? -1; }
        catch (NetworkInformationException) { return -1; } // IPv4 disabled on this adapter
    }

    private bool CheckLimit()
    {
        if (!_settings.TrafficTipEnable || _count.Total.Total < _settings.LimitBytes) return false;
        var stamp = $"{_today:yyyy-MM-dd}|{_settings.LimitBytes}";
        if (_settings.LimitAlertStamp == stamp) return false;
        _settings.LimitAlertStamp = stamp;
        return true;
    }

    public void Flush() { lock (_gate) FlushLocked(); }

    private void FlushLocked()
    {
        _flushedAt = Stopwatch.GetTimestamp();
        _history.SetDay(_today, _count.Total.Up, _count.Total.Down);
    }

    /// <summary>Bytes on the connection since the start of the app.</summary>
    public long MeasuredBytes => Interlocked.Read(ref _measured);

    /// <summary>What Windows recorded today until the app began to count.</summary>
    public void SetBefore(DateTime day, Bytes record) { lock (_gate) if (day == _today) _count.Before(record); }

    /// <summary>What Windows recorded for a day. An earlier day never gets smaller by it.</summary>
    public void SetRecorded(DateTime day, Bytes record)
    {
        lock (_gate)
        {
            if (day == _today) { _count.Recorded(record); return; }
            var known = _history.GetDay(day);
            var larger = Bytes.Larger(new Bytes(known.UploadBytes, known.DownloadBytes), record);
            _history.SetDay(day, larger.Up, larger.Down);
        }
    }

    public List<ConnectionInfo> GetConnections()
    {
        string? monitored;
        lock (_gate) monitored = _nic?.Id;

        var list = new List<ConnectionInfo>();
        foreach (var nic in NetworkInterface.GetAllNetworkInterfaces())
        {
            if (nic.NetworkInterfaceType == NetworkInterfaceType.Loopback) continue;
            try
            {
                var ip = nic.GetIPProperties();
                var address = ip.UnicastAddresses.FirstOrDefault(a => a.Address.AddressFamily == AddressFamily.InterNetwork);
                var gateway = ip.GatewayAddresses.FirstOrDefault(g => g.Address.AddressFamily == AddressFamily.InterNetwork)
                              ?? ip.GatewayAddresses.FirstOrDefault();
                var stats = nic.GetIPStatistics();
                var mac = nic.GetPhysicalAddress().GetAddressBytes();
                var na = Loc.T("Common_NA");
                list.Add(new ConnectionInfo(
                    nic.Name, nic.Description, KindOf(nic), nic.OperationalStatus == OperationalStatus.Up, nic.Id == monitored,
                    address?.Address.ToString() ?? na, address?.IPv4Mask?.ToString() ?? na, gateway?.Address.ToString() ?? na,
                    ip.DnsAddresses.Count > 0 ? string.Join(", ", ip.DnsAddresses) : na,
                    mac.Length > 0 ? BitConverter.ToString(mac).Replace('-', ':') : na,
                    nic.OperationalStatus == OperationalStatus.Up ? nic.Speed : 0, stats.BytesReceived, stats.BytesSent));
            }
            catch (NetworkInformationException ex) { Log.Error($"Adapter {nic.Name}", ex); } // skip it, keep the rest
        }
        return list.OrderByDescending(c => c.IsMonitored).ThenByDescending(c => c.IsActive).ThenBy(c => c.Name).ToList();
    }

    private static ConnectionKind KindOf(NetworkInterface nic) => nic.NetworkInterfaceType switch
    {
        NetworkInterfaceType.Wireless80211 => ConnectionKind.WiFi,
        NetworkInterfaceType.Ethernet or NetworkInterfaceType.GigabitEthernet or
            NetworkInterfaceType.FastEthernetT or NetworkInterfaceType.FastEthernetFx => ConnectionKind.Ethernet,
        NetworkInterfaceType.Ppp or NetworkInterfaceType.Tunnel or (NetworkInterfaceType)53 => ConnectionKind.Vpn,
        NetworkInterfaceType.Wwanpp or NetworkInterfaceType.Wwanpp2 => ConnectionKind.Mobile,
        _ => ConnectionKind.Other,
    };

    public void Dispose()
    {
        NetworkChange.NetworkAddressChanged -= OnNetworkChanged;
        _stop.Cancel();
        Flush();
    }
}
