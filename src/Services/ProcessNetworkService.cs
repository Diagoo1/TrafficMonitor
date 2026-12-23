using System.Collections.Concurrent;
using System.Diagnostics;
using TrafficMonitor.Core;

namespace TrafficMonitor.Services;

public sealed record ProcessTraffic(
    int Pid, string Name, string Description, string? Path, int Connections,
    double Upload, double Download, long TotalUpload, long TotalDownload)
{
    public long Total => TotalUpload + TotalDownload;
}

/// <summary>
/// Lists the processes that use the network. Bytes per process come from Windows kernel network events,
/// which only an administrator may read. Without that the service still lists processes and their
/// connection counts, and leaves the speeds out rather than showing numbers that are not network traffic.
/// </summary>
public sealed class ProcessNetworkService(ProgramHistory history) : IDisposable
{
    public ProgramHistory History => history;

    private sealed class Counter { public long Up, Down, LastUp, LastDown, Created; }
    private sealed record Details(long Created, string? Path, string Description);

    private readonly CancellationTokenSource _stop = new();
    private readonly ConcurrentDictionary<int, Counter> _counters = new();
    private readonly Dictionary<int, Details> _details = [];
    private readonly Dictionary<int, long> _ended = [];
    private readonly Dictionary<string, string> _descriptions = new(StringComparer.OrdinalIgnoreCase);
    private NetworkTrace? _trace;

    private readonly SemaphoreSlim _wake = new(0);
    private volatile bool _watching;

    /// <summary>Somebody looks at the list: every second then. Otherwise only the history is kept, which needs rights and little work.</summary>
    public bool Watching { get => _watching; set { _watching = value; _wake.Release(); } }

    public bool HasSpeeds { get; private set; }

    /// <summary>The rights are there, but Windows tells nothing: another program holds the measuring, or it broke. The speeds are unknown then, not zero.</summary>
    public bool Stuck { get; private set; }

    /// <summary>Bytes on the whole connection since the start, from another source than the packets.</summary>
    public Func<long>? Traffic { get; set; }
    public event Action<List<ProcessTraffic>>? Updated;

    /// <summary>The last list, so that the page has something to show at once. Null until the first one, which <see cref="Ready"/> tells.</summary>
    public List<ProcessTraffic>? Latest { get; private set; }
    public event Action<List<ProcessTraffic>>? Ready;

    public void Start()
    {
        if (Environment.IsPrivilegedProcess) StartTrace();
        _ = Task.Run(LoopAsync);
    }

    private void StartTrace()
    {
        try
        {
            _trace = new NetworkTrace(AppPaths.Name + "-Network", Add);
            HasSpeeds = true;
        }
        catch (Exception ex)
        {
            Log.Error("Start network trace", ex);
            (HasSpeeds, Stuck) = (false, true);
        }
        (_seenEvents, _seenTraffic, _seenAt) = (0, Traffic?.Invoke() ?? 0, Stopwatch.GetTimestamp());
    }

    private long _seenEvents, _seenTraffic, _seenAt;
    private int _restarts;

    /// <summary>
    /// The guard against false zeros. The connection moves data while no packet is reported: the measuring is started again,
    /// and if that does not help, the speeds are taken back instead of shown as zero. It keeps trying, and recovers by itself.
    /// </summary>
    private void Guard()
    {
        const long Enough = 200_000; // more than the small talk of a quiet network
        if (!Environment.IsPrivilegedProcess) return;
        long events = _trace?.Events ?? 0, traffic = Traffic?.Invoke() ?? 0;
        if (events != _seenEvents)
        {
            (_seenEvents, _seenTraffic, _seenAt) = (events, traffic, Stopwatch.GetTimestamp());
            if (_restarts > 0) Log.Info("Measuring the programs works again");
            _restarts = 0;
            (HasSpeeds, Stuck) = (true, false);
            return;
        }
        // With this much traffic there are packets every second, so a few seconds without any mean that they do not reach us.
        double quiet = Stopwatch.GetElapsedTime(_seenAt).TotalSeconds;
        if (traffic - _seenTraffic < Enough || quiet < 4) return;
        HasSpeeds = false; // unknown from here on, not zero
        if (quiet < _restarts switch { 0 => 4, 1 => 10, _ => 120 }) return;
        if (++_restarts <= 3) Log.Info($"No packets reported while {traffic - _seenTraffic} bytes went by; starting to measure again ({_restarts})");
        _trace?.Dispose();
        _trace = null;
        StartTrace();
        (HasSpeeds, Stuck) = (false, Stuck || _restarts >= 2); // the next packet that comes in takes this back
    }

    private void Add(int pid, int up, int down)
    {
        if (pid <= 0) return;
        var counter = _counters.GetOrAdd(pid, static _ => new Counter());
        if (up > 0) Interlocked.Add(ref counter.Up, up);
        if (down > 0) Interlocked.Add(ref counter.Down, down);
    }

    private async Task LoopAsync()
    {
        long last = Stopwatch.GetTimestamp();
        while (!_stop.IsCancellationRequested)
        {
            try
            {
                if (!_watching && !Environment.IsPrivilegedProcess && Latest is not null) await _wake.WaitAsync(_stop.Token);
                Guard();
                long now = Stopwatch.GetTimestamp();
                var list = Snapshot(Stopwatch.GetElapsedTime(last, now).TotalSeconds);
                last = now;
                bool first = Latest is null;
                Latest = list;
                if (first) Ready?.Invoke(list);
                history.SaveSometimes();
                if (_watching) Updated?.Invoke(list);
            }
            catch (OperationCanceledException) { return; }
            catch (Exception ex) { Log.Error("Process list", ex); }

            try { await _wake.WaitAsync(_watching ? 1000 : 5000, _stop.Token); }
            catch (OperationCanceledException) { return; }
        }
    }

    private List<ProcessTraffic> Snapshot(double seconds)
    {
        var connections = CountConnections();
        var names = new Dictionary<int, string>();
        foreach (var process in Process.GetProcesses())
            using (process) names[process.Id] = process.ProcessName; // readable for every process, elevated or not

        // Windows reports up to a second late, so an ended program is kept for a moment: its last bytes still count.
        foreach (var pid in _counters.Keys.Union(_details.Keys).Where(p => !names.ContainsKey(p)).ToList())
        {
            if (_counters.TryGetValue(pid, out var ended) && _details.TryGetValue(pid, out var known) && ended.Created == known.Created && known.Path is not null)
            {
                long up = Interlocked.Read(ref ended.Up), down = Interlocked.Read(ref ended.Down);
                history.Add(known.Path, up - ended.LastUp, down - ended.LastDown);
                (ended.LastUp, ended.LastDown) = (up, down);
            }
            if (!_ended.TryGetValue(pid, out var since)) _ended[pid] = Stopwatch.GetTimestamp();
            else if (Stopwatch.GetElapsedTime(since).TotalSeconds > 4) { _counters.TryRemove(pid, out _); _details.Remove(pid); _ended.Remove(pid); }
        }
        foreach (var pid in _ended.Keys.Where(names.ContainsKey).ToList()) _ended.Remove(pid);

        var list = new List<ProcessTraffic>();
        foreach (var pid in connections.Keys.Union(_counters.Keys))
        {
            if (pid <= 4 || !names.TryGetValue(pid, out var name)) continue;
            var info = GetDetails(pid, name);

            double up = 0, down = 0;
            long totalUp = 0, totalDown = 0;
            if (_counters.TryGetValue(pid, out var counter))
            {
                if (counter.Created == 0) counter.Created = info.Created;
                if (counter.Created != info.Created)
                {
                    _counters.TryRemove(pid, out _); // Windows gave the id to a new process
                }
                else
                {
                    totalUp = Interlocked.Read(ref counter.Up);
                    totalDown = Interlocked.Read(ref counter.Down);
                    if (seconds > 0) (up, down) = ((totalUp - counter.LastUp) / seconds, (totalDown - counter.LastDown) / seconds);
                    history.Add(info.Path ?? name, totalUp - counter.LastUp, totalDown - counter.LastDown);
                    (counter.LastUp, counter.LastDown) = (totalUp, totalDown);
                }
            }
            list.Add(new ProcessTraffic(pid, name, info.Description, info.Path,
                connections.GetValueOrDefault(pid), up, down, totalUp, totalDown));
        }
        return list;
    }

    public static DateTime? StartOf(int pid)
    {
        var handle = Native.OpenProcess(0x1000, false, pid);
        if (handle == 0) return null;
        try { return Native.GetProcessTimes(handle, out var created, out _, out _, out _) ? DateTime.FromFileTime(created) : null; }
        finally { Native.CloseHandle(handle); }
    }

    /// <summary>One open connection. The state is the number Windows gives it: 2 waits for others, 5 is connected; 0 for UDP, which has none.</summary>
    public sealed record Connection(bool Tcp, System.Net.IPAddress Address, int Port, int State);

    public static List<Connection> ConnectionsOf(int[] pids)
    {
        var found = new List<Connection>();
        static int Port(ReadOnlySpan<byte> row, int at) => row[at] << 8 | row[at + 1];
        static int Number(ReadOnlySpan<byte> row, int at) => BitConverter.ToInt32(row[at..]);
        Read(true, 2, 24, 20, (pid, row) => { if (pids.Contains(pid)) { int s = Number(row, 0); found.Add(s == 2 ? new(true, new(row.Slice(4, 4)), Port(row, 8), s) : new(true, new(row.Slice(12, 4)), Port(row, 16), s)); } });
        Read(true, 23, 56, 52, (pid, row) => { if (pids.Contains(pid)) { int s = Number(row, 48); found.Add(s == 2 ? new(true, new(row[..16]), Port(row, 20), s) : new(true, new(row.Slice(24, 16)), Port(row, 44), s)); } });
        Read(false, 2, 12, 8, (pid, row) => { if (pids.Contains(pid)) found.Add(new(false, new(row[..4]), Port(row, 4), 0)); });
        Read(false, 23, 28, 24, (pid, row) => { if (pids.Contains(pid)) found.Add(new(false, new(row[..16]), Port(row, 20), 0)); });
        return found;
    }

    private delegate void RowReader(int pid, ReadOnlySpan<byte> row);

    private unsafe Details GetDetails(int pid, string name)
    {
        const uint queryLimited = 0x1000; // allowed even for elevated and most protected processes
        long created = -1;
        string? path = null;
        var handle = Native.OpenProcess(queryLimited, false, pid);
        if (handle != 0)
        {
            try
            {
                Native.GetProcessTimes(handle, out created, out _, out _, out _);
                if (_details.TryGetValue(pid, out var known) && known.Created == created) return known;
                var buffer = stackalloc char[1024];
                int size = 1024;
                if (Native.QueryFullProcessImageName(handle, 0, buffer, ref size)) path = new string(buffer, 0, size);
            }
            finally { Native.CloseHandle(handle); }
        }
        // Windows hides where its own services run from; a protected program of that name is the one of Windows.
        if (path is null && Path.Combine(Environment.SystemDirectory, name + ".exe") is var own && File.Exists(own)) path = own;
        return _details[pid] = new Details(created, path, path is null ? name : _descriptions.TryGetValue(path, out var text) ? text : _descriptions[path] = Describe(path, name));
    }

    public static string Describe(string path, string name)
    {
        string text = name;
        try
        {
            if (FileVersionInfo.GetVersionInfo(path).FileDescription is { } d && !string.IsNullOrWhiteSpace(d)) text = d.Trim();
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException) { }
        return text;
    }

    private static Dictionary<int, int> CountConnections()
    {
        const int v4 = 2, v6 = 23;
        var result = new Dictionary<int, int>();
        // row size and offset of the owning pid, for each table layout
        RowReader count = (pid, _) => result[pid] = result.GetValueOrDefault(pid) + 1;
        Read(tcp: true, v4, 24, 20, count);
        Read(tcp: true, v6, 56, 52, count);
        Read(tcp: false, v4, 12, 8, count);
        Read(tcp: false, v6, 28, 24, count);
        return result;
    }

    private static unsafe void Read(bool tcp, int family, int rowSize, int pidOffset, RowReader reader)
    {
        const uint insufficientBuffer = 122;
        int size = 16 * 1024;
        // The table can grow between the two calls, so retry instead of giving up.
        for (int attempt = 0; attempt < 5; attempt++)
        {
            var buffer = new byte[size];
            fixed (byte* table = buffer)
            {
                uint error = tcp
                    ? Native.GetExtendedTcpTable(table, ref size, false, family, 5, 0)
                    : Native.GetExtendedUdpTable(table, ref size, false, family, 1, 0);
                if (error == insufficientBuffer) continue;
                if (error != 0) return;
                int rows = *(int*)table;
                for (int i = 0; i < rows; i++)
                {
                    var row = new ReadOnlySpan<byte>(table + 4 + i * rowSize, rowSize);
                    reader(BitConverter.ToInt32(row[pidOffset..]), row);
                }
                return;
            }
        }
    }

    public void Dispose()
    {
        _stop.Cancel();
        _trace?.Dispose();
        _trace = null;
        history.Save();
    }
}
