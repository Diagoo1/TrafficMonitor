namespace TrafficMonitor.Models;

/// <summary>One day of traffic. The property names are the history.json format, shared with version 1.</summary>
public sealed class HistoryData
{
    public DateTime Date { get; set; }
    public long UploadBytes { get; set; }
    public long DownloadBytes { get; set; }

    [System.Text.Json.Serialization.JsonIgnore]
    public long TotalBytes => UploadBytes + DownloadBytes;
}
