namespace TrafficMonitor.Core;

/// <summary>Small file log, so a failure on a user's machine leaves something to look at.</summary>
public static class Log
{
    private const long MaxBytes = 512 * 1024;
    private static readonly Lock Gate = new();
    public static readonly string FilePath = Path.Combine(AppPaths.DataFolder, "log.txt");

    public static void Error(string where, Exception ex) => Write($"ERROR {where}: {ex}");
    public static void Info(string message) => Write(message);

    private static void Write(string text)
    {
        lock (Gate)
        {
            try
            {
                Directory.CreateDirectory(AppPaths.DataFolder);
                var info = new FileInfo(FilePath);
                if (info.Exists && info.Length > MaxBytes)
                    File.Move(FilePath, FilePath + ".old", overwrite: true);
                File.AppendAllText(FilePath, $"{DateTime.Now:yyyy-MM-dd HH:mm:ss} {text}{Environment.NewLine}");
            }
            catch (IOException) { }
            catch (UnauthorizedAccessException) { }
        }
    }
}
