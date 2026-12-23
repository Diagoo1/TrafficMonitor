using System.Net.NetworkInformation;
using System.Text.RegularExpressions;
using TrafficMonitor.Core;
using TrafficMonitor.Models;
using Windows.Networking.Connectivity;

namespace TrafficMonitor.Services;

public readonly record struct Bytes(long Up, long Down)
{
    public long Total => Up + Down;
    public static Bytes operator +(Bytes a, Bytes b) => new(a.Up + b.Up, a.Down + b.Down);
    /// <summary>Two counts of the same traffic, each of which can only miss some of it.</summary>
    public static Bytes Larger(Bytes a, Bytes b) => new(Math.Max(a.Up, b.Up), Math.Max(a.Down, b.Down));
}

/// <summary>
/// Windows keeps its own record of what every program moved, also while this app is closed, and shows it without administrator rights.
/// It runs some minutes late: new traffic can appear, hide and come back before it stays. It misses traffic for a while but never counts it twice.
/// So it is never added to what this app measured in the same time: see <see cref="DayCount"/>.
/// </summary>
public sealed partial class WindowsUsage(ProgramHistory programs, NetworkService network, SettingsData settings) : IDisposable
{
    private const int DaysBack = 59; // Windows refuses more than 60
    private static readonly TimeSpan Settles = TimeSpan.FromMinutes(20);

    private readonly CancellationTokenSource _stop = new();
    private readonly SemaphoreSlim _wake = new(0);
    private readonly string _mark = Path.Combine(AppPaths.DataFolder, "record.txt");
    private volatile bool _watching;

    /// <summary>Somebody looks at the numbers: read more often.</summary>
    public bool Watching { get => _watching; set { if (_watching == value) return; _watching = value; if (value) _wake.Release(); } }

    /// <summary>Null until the first answer. False where Windows does not keep the record or does not show it.</summary>
    public bool? Available { get; private set; }

    /// <summary>The first day Windows has anything about.</summary>
    public DateTime? Since { get; private set; }

    /// <summary>Raised on the thread of the loop after each reading.</summary>
    public event Action? Updated;

    public void Start() => _ = Task.Run(LoopAsync);

    private async Task LoopAsync()
    {
        while (!_stop.IsCancellationRequested)
        {
            try { await ReadAsync(); }
            catch (Exception ex)
            {
                if (Available is null) Log.Error("Windows usage record", ex);
                Available ??= false;
            }
            Updated?.Invoke();
            try { await _wake.WaitAsync(_watching ? TimeSpan.FromSeconds(20) : TimeSpan.FromMinutes(3), _stop.Token); }
            catch (OperationCanceledException) { return; }
        }
    }

    private async Task ReadAsync()
    {
        var today = DateTime.Today;
        var profiles = Profiles();
        // What was before this start is certain only after a while, so it is asked for again until then.
        var from = programs.CountingSince;
        if (from.Date == today && from > today && DateTime.Now - from < Settles)
        {
            var (before, line) = await UsageAsync(profiles, today, from);
            programs.SetBefore(today, before);
            network.SetBefore(today, line);
        }
        var (now, total) = await UsageAsync(profiles, today, DateTime.Now);
        programs.SetRecorded(today, now);
        network.SetRecorded(today, total);
        Available = true;
        if (total.Total > 0) Since ??= today;
        Updated?.Invoke(); // today first; the earlier days follow
        await ReadEarlierAsync(profiles, today);
    }

    private DateTime _earlierRead;

    /// <summary>Finished days do not change, so each is read once, an hour after it ended.</summary>
    private async Task ReadEarlierAsync(List<Profile> profiles, DateTime today)
    {
        if (_earlierRead == today || DateTime.Now < today.AddHours(1) && _earlierRead != default) return;
        var (settled, since) = ReadMark();
        if (since is not null) Since = since;
        var oldest = today.AddDays(-DaysBack);
        for (var day = settled < oldest ? oldest : settled.AddDays(1); day < today; day = day.AddDays(1))
        {
            if (_stop.IsCancellationRequested) return;
            var (all, line) = await UsageAsync(profiles, day, day.AddDays(1));
            if (line.Total == 0 && all.Count == 0) continue;
            programs.SetRecorded(day, all);
            network.SetRecorded(day, line);
            if (Since is null || day < Since) Since = day;
        }
        _earlierRead = today;
        bool final = DateTime.Now >= today.AddHours(1);
        try { File.WriteAllLines(_mark, [$"{today.AddDays(final ? -1 : -2):yyyy-MM-dd}", $"{Since:yyyy-MM-dd}"]); }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException) { Log.Error("Usage record mark", ex); }
        if (!final) _earlierRead = today.AddDays(-1); // once more when yesterday is complete
    }

    private (DateTime Settled, DateTime? Since) ReadMark()
    {
        static DateTime? Day(string? text) => DateTime.TryParseExact(text, "yyyy-MM-dd", null, System.Globalization.DateTimeStyles.None, out var day) ? day : null;
        try
        {
            if (File.Exists(_mark)) { var lines = File.ReadAllLines(_mark); return (Day(lines.ElementAtOrDefault(0)) ?? default, Day(lines.ElementAtOrDefault(1))); }
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException) { Log.Error("Usage record mark", ex); }
        return default;
    }

    private sealed record Profile(ConnectionProfile Of, bool Line);

    /// <summary>All networks this computer knows. The line itself is Wi-Fi, cable or mobile: a VPN goes through one of them and would count twice.</summary>
    private List<Profile> Profiles()
    {
        const uint Ethernet = 6, WiFi = 71, Mobile = 243, Mobile2 = 244;
        var adapters = NetworkInterface.GetAllNetworkInterfaces();
        var list = new List<Profile>();
        foreach (var profile in NetworkInformation.GetConnectionProfiles())
        {
            if (profile.NetworkAdapter is not { } adapter) continue;
            var own = adapters.FirstOrDefault(a => Guid.TryParse(a.Id, out var id) && id == adapter.NetworkAdapterId);
            bool line = settings.AutoSelect || settings.SelectedConnection.Length == 0
                // An adapter that is up without a way out belongs to a virtual machine or a cable between two computers.
                ? adapter.IanaInterfaceType is Ethernet or WiFi or Mobile or Mobile2 && !(own is { OperationalStatus: OperationalStatus.Up } && own.GetIPProperties().GatewayAddresses.Count == 0)
                : own?.Name == settings.SelectedConnection;
            list.Add(new Profile(profile, line));
        }
        return list;
    }

    private static async Task<(Dictionary<string, Bytes> Programs, Bytes Line)> UsageAsync(List<Profile> profiles, DateTime from, DateTime to)
    {
        var all = new Dictionary<string, Bytes>(StringComparer.OrdinalIgnoreCase);
        var line = new Bytes();
        var states = new NetworkUsageStates();
        var (start, end) = (new DateTimeOffset(from), new DateTimeOffset(to));
        foreach (var profile in profiles)
        {
            foreach (var use in await profile.Of.GetAttributedNetworkUsageAsync(start, end, states))
            {
                var bytes = new Bytes((long)use.BytesSent, (long)use.BytesReceived);
                if (bytes.Total == 0) continue;
                var name = NameOf(use.AttributionId);
                all[name] = all.GetValueOrDefault(name) + bytes;
            }
            if (!profile.Line) continue;
            foreach (var use in await profile.Of.GetNetworkUsageAsync(start, end, DataUsageGranularity.Total, states))
                line += new Bytes((long)use.BytesSent, (long)use.BytesReceived);
        }
        return (all, line);
    }

    // ---------- names ----------

    private static Dictionary<string, string> _drives = [];

    /// <summary>Windows writes \device\harddiskvolume3\… for C:\…, the family name for an app from the Store, and nothing for its own services.</summary>
    private static string NameOf(string id)
    {
        if (string.IsNullOrWhiteSpace(id)) return ProgramHistory.Unidentified;
        if (id.StartsWith("System\\", StringComparison.OrdinalIgnoreCase)) return "System";
        if (!id.StartsWith(@"\device\", StringComparison.OrdinalIgnoreCase)) return id;
        int end = id.IndexOf('\\', @"\device\".Length);
        if (end < 0) return id;
        var volume = id[..end];
        if (!_drives.TryGetValue(volume, out var drive))
        {
            _drives = ReadDrives(); // a disk may have been added since
            if (!_drives.TryGetValue(volume, out drive)) return id;
        }
        return drive + id[end..];
    }

    private static unsafe Dictionary<string, string> ReadDrives()
    {
        var drives = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
        var target = stackalloc char[512];
        for (char letter = 'A'; letter <= 'Z'; letter++)
            if (Native.QueryDosDevice($"{letter}:", target, 512) != 0) drives[new string(target)] = $"{letter}:";
        return drives;
    }

    [GeneratedRegex(@"\\(?:WindowsApps\\([^\\_]+)_[^\\]*_|SystemApps\\([^\\_]+)_)([a-z0-9]{13})\\", RegexOptions.IgnoreCase)]
    private static partial Regex PackageFolder();

    [GeneratedRegex(@"^[\w.\-]+_[a-z0-9]{13}$", RegexOptions.IgnoreCase)]
    private static partial Regex Family();

    public static bool IsPackage(string key) => Family().IsMatch(key);

    /// <summary>One name for a program in both counts: its file, or the family name of the package it belongs to.</summary>
    public static string KeyOf(string program)
    {
        if (!program.Contains("Apps\\", StringComparison.OrdinalIgnoreCase)) return program;
        var match = PackageFolder().Match(program);
        return match.Success ? $"{match.Groups[1].Value}{match.Groups[2].Value}_{match.Groups[3].Value}" : program;
    }

    public void Dispose() => _stop.Cancel();
}

/// <summary>
/// One day of traffic from two counts that must not be added up: the record of Windows for the whole day, and
/// the record until this app started plus what the app has measured since. Each can only miss something, so the larger one is nearer to the truth.
/// </summary>
public sealed class DayCount(Bytes known)
{
    private Bytes _before = known, _own, _recorded = known; // known: what the app had saved about this day

    public Bytes Total => Bytes.Larger(_recorded, _before + _own);
    public void Measured(long up, long down) => _own += new Bytes(up, down);
    public void Before(Bytes record) => _before = Bytes.Larger(_before, record);
    public void Recorded(Bytes record) => _recorded = Bytes.Larger(_recorded, record);
}
