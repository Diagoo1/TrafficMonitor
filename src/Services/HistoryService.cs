using System.Text.Json;
using TrafficMonitor.Core;
using TrafficMonitor.Models;

namespace TrafficMonitor.Services;

public sealed class HistoryService
{
    private readonly Lock _gate = new();
    private readonly string _path;
    private readonly string _backup;
    private readonly SortedDictionary<DateTime, HistoryData> _days = [];

    public HistoryService() : this(AppPaths.DataFolder) { }

    public HistoryService(string folder)
    {
        _path = Path.Combine(folder, "history.json");
        _backup = _path + ".bak";
        try { Directory.CreateDirectory(folder); }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException) { Log.Error("History folder", ex); } // the app still works, without saved history
        if (!TryLoad(_path)) TryLoad(_backup);
    }

    private bool TryLoad(string path)
    {
        if (!File.Exists(path)) return false;
        try
        {
            foreach (var item in JsonSerializer.Deserialize(File.ReadAllText(path), AppJson.Default.ListHistoryData) ?? [])
            {
                // Two entries for one day used to crash the history window; merge them.
                var date = item.Date.Date;
                if (_days.TryGetValue(date, out var day))
                {
                    day.UploadBytes += item.UploadBytes;
                    day.DownloadBytes += item.DownloadBytes;
                }
                else _days[date] = new HistoryData { Date = date, UploadBytes = item.UploadBytes, DownloadBytes = item.DownloadBytes };
            }
            return true;
        }
        catch (Exception ex) when (ex is JsonException or IOException or UnauthorizedAccessException)
        {
            // Keep the unreadable file: saving over it would destroy the user's history for good.
            Log.Error("History load", ex);
            _days.Clear();
            try { File.Copy(path, $"{path}.corrupt-{DateTime.Now:yyyyMMddHHmmss}"); }
            catch (IOException) { }
            catch (UnauthorizedAccessException) { }
            return false;
        }
    }

    public HistoryData GetDay(DateTime date)
    {
        lock (_gate)
            return _days.TryGetValue(date.Date, out var d)
                ? new HistoryData { Date = d.Date, UploadBytes = d.UploadBytes, DownloadBytes = d.DownloadBytes }
                : new HistoryData { Date = date.Date };
    }

    /// <summary>Stores the day's running totals and writes the file.</summary>
    public void SetDay(DateTime date, long upload, long download)
    {
        lock (_gate)
        {
            if (_days.TryGetValue(date.Date, out var day) && day.UploadBytes == upload && day.DownloadBytes == download)
                return;
            _days[date.Date] = new HistoryData { Date = date.Date, UploadBytes = upload, DownloadBytes = download };
            Save();
        }
    }

    private void Save()
    {
        try
        {
            var temp = _path + ".tmp";
            File.WriteAllText(temp, JsonSerializer.Serialize([.. _days.Values], AppJson.Default.ListHistoryData));
            // Atomic: there is never a moment without a complete history file on disk.
            if (File.Exists(_path)) File.Replace(temp, _path, _backup, ignoreMetadataErrors: true);
            else File.Move(temp, _path);
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
        {
            Log.Error("History save", ex);
        }
    }

    /// <summary>All recorded days, newest first.</summary>
    public List<HistoryData> GetHistory()
    {
        lock (_gate)
            return _days.Values.Reverse()
                .Select(d => new HistoryData { Date = d.Date, UploadBytes = d.UploadBytes, DownloadBytes = d.DownloadBytes })
                .ToList();
    }
}
