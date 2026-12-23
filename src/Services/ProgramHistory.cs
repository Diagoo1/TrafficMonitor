using System.Text.Json;
using TrafficMonitor.Core;

namespace TrafficMonitor.Services;

/// <summary>What one program moved on one day.</summary>
public sealed class ProgramDay
{
    public DateTime Date { get; set; }
    public string Program { get; set; } = "";
    public long UploadBytes { get; set; }
    public long DownloadBytes { get; set; }

    [System.Text.Json.Serialization.JsonIgnore]
    public long TotalBytes => UploadBytes + DownloadBytes;
}

/// <summary>The traffic of every program, day by day, for two months. It stays on this computer, beside the history of the connection.</summary>
public sealed class ProgramHistory
{
    /// <summary>Stands for the traffic Windows records without saying whose it was.</summary>
    public const string Unidentified = "?";
    private const int KeepDays = 62;

    private readonly Lock _gate = new();
    private readonly string _path = Path.Combine(AppPaths.DataFolder, "programs.json");
    private readonly Dictionary<(DateTime Date, string Program), ProgramDay> _days = [];
    private readonly Dictionary<string, DayCount> _today = [];
    private DateTime _day = DateTime.Today, _saved = DateTime.UtcNow;
    private bool _changed;

    /// <summary>From when on the app has counted today: its start, or midnight.</summary>
    public DateTime CountingSince { get; private set; } = DateTime.Now;

    public ProgramHistory()
    {
        try
        {
            if (!File.Exists(_path)) return;
            var oldest = DateTime.Today.AddDays(-KeepDays);
            foreach (var day in JsonSerializer.Deserialize(File.ReadAllText(_path), AppJson.Default.ListProgramDay) ?? [])
            {
                if (day.Date < oldest) continue;
                // Two files of one package are one program.
                if (_days.TryAdd(Key(day.Date, day.Program), day)) continue;
                var known = _days[Key(day.Date, day.Program)];
                (known.UploadBytes, known.DownloadBytes) = (known.UploadBytes + day.UploadBytes, known.DownloadBytes + day.DownloadBytes);
            }
        }
        catch (Exception ex) when (ex is JsonException or IOException or UnauthorizedAccessException) { Log.Error("Program history load", ex); }
    }

    private static string Name(string program) => WindowsUsage.KeyOf(program).ToLowerInvariant();
    private static (DateTime, string) Key(DateTime date, string program) => (date.Date, Name(program));

    private void Turn()
    {
        if (_day == DateTime.Today) return;
        _day = CountingSince = DateTime.Today;
        _today.Clear();
    }

    private DayCount CountOf(string program)
    {
        var name = Name(program);
        if (_today.TryGetValue(name, out var count)) return count;
        var known = _days.TryGetValue((_day, name), out var day) ? new Bytes(day.UploadBytes, day.DownloadBytes) : default;
        return _today[name] = new DayCount(known);
    }

    private void Put(DateTime date, string program, Bytes total)
    {
        if (total.Total <= 0) return;
        var key = Key(date, program);
        if (!_days.TryGetValue(key, out var day)) _days[key] = day = new ProgramDay { Date = date, Program = program };
        if (day.UploadBytes == total.Up && day.DownloadBytes == total.Down) return;
        (day.UploadBytes, day.DownloadBytes) = (total.Up, total.Down);
        _changed = true;
    }

    /// <summary>Measured by the app just now.</summary>
    public void Add(string program, long up, long down)
    {
        if (up + down <= 0) return;
        lock (_gate)
        {
            Turn();
            var count = CountOf(program);
            count.Measured(up, down);
            Put(_day, program, count.Total);
            if (program.Contains('\\')) _days[Key(_day, program)].Program = program; // the record writes small letters
        }
    }

    /// <summary>What Windows recorded today until the app began to count.</summary>
    public void SetBefore(DateTime day, Dictionary<string, Bytes> record) => Take(day, record, (count, bytes) => count.Before(bytes));

    /// <summary>What Windows recorded for a day, today included.</summary>
    public void SetRecorded(DateTime day, Dictionary<string, Bytes> record) => Take(day, record, (count, bytes) => count.Recorded(bytes));

    private void Take(DateTime day, Dictionary<string, Bytes> record, Action<DayCount, Bytes> take)
    {
        lock (_gate)
        {
            Turn();
            foreach (var (program, bytes) in record)
            {
                if (day == _day)
                {
                    var count = CountOf(program);
                    take(count, bytes);
                    Put(day, program, count.Total);
                }
                else Put(day, program, Bytes.Larger(bytes, _days.TryGetValue(Key(day, program), out var known) ? new Bytes(known.UploadBytes, known.DownloadBytes) : default));
            }
        }
    }

    /// <summary>The last days of one program, oldest first; days without traffic too.</summary>
    public List<ProgramDay> Of(string program, int days)
    {
        lock (_gate)
            return [.. Enumerable.Range(0, days).Select(i => DateTime.Today.AddDays(i - days + 1))
                .Select(date => _days.TryGetValue(Key(date, program), out var d) ? Copy(d) : new ProgramDay { Date = date, Program = program })];
    }

    /// <summary>Everything of today, by the name both counts share.</summary>
    public Dictionary<string, ProgramDay> Today()
    {
        lock (_gate)
        {
            var today = DateTime.Today;
            return _days.Where(d => d.Key.Date == today).ToDictionary(d => WindowsUsage.KeyOf(d.Value.Program), d => Copy(d.Value), StringComparer.OrdinalIgnoreCase);
        }
    }

    private static ProgramDay Copy(ProgramDay d) => new() { Date = d.Date, Program = d.Program, UploadBytes = d.UploadBytes, DownloadBytes = d.DownloadBytes };

    public void SaveSometimes() { if (DateTime.UtcNow - _saved > TimeSpan.FromMinutes(5)) Save(); }

    public void Save()
    {
        lock (_gate)
        {
            _saved = DateTime.UtcNow;
            if (!_changed) return;
            try
            {
                var temp = _path + ".tmp";
                Directory.CreateDirectory(AppPaths.DataFolder);
                var oldest = DateTime.Today.AddDays(-KeepDays);
                File.WriteAllText(temp, JsonSerializer.Serialize([.. _days.Values.Where(d => d.Date >= oldest).OrderBy(d => d.Date)], AppJson.Default.ListProgramDay));
                File.Move(temp, _path, overwrite: true);
                _changed = false;
            }
            catch (Exception ex) when (ex is IOException or UnauthorizedAccessException) { Log.Error("Program history save", ex); }
        }
    }
}
