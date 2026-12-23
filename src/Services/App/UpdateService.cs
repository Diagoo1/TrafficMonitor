using System.Diagnostics;
using System.Net.Http;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Text.Json;
using DevWinUI;
using TrafficMonitor.Core;

namespace TrafficMonitor.Services;

public enum UpdateState { Idle, Checking, UpToDate, Downloading, Ready, OnlyOnPage, Failed }

/// <summary>
/// Looks at the releases on GitHub, downloads a newer one, checks it against the SHA-256 GitHub publishes for it, and installs it.
/// Everything here runs on the UI thread except the waiting.
/// </summary>
public sealed class UpdateService
{
    private const string Project = "https://github.com/Diagoo1/TrafficMonitor";
    private const string SetupName = "TrafficMonitor-Setup.exe", PortableName = "TrafficMonitor.exe";
    private static readonly TimeSpan Every = TimeSpan.FromHours(12), Retry = TimeSpan.FromHours(1);

    // Only a test build has another address; a setting would let other programs feed us their files.
    private static readonly string? TestFeed = typeof(UpdateService).Assembly.GetCustomAttributes<AssemblyMetadataAttribute>().FirstOrDefault(a => a.Key == "UpdateFeed")?.Value;
    private static readonly string Feed = string.IsNullOrEmpty(TestFeed) ? "https://api.github.com/repos/Diagoo1/TrafficMonitor/releases/latest" : TestFeed;

    private static readonly bool IsSingleFile = Path.GetDirectoryName(Environment.ProcessPath) is { } folder
        && !Path.TrimEndingDirectorySeparator(AppContext.BaseDirectory).Equals(folder, StringComparison.OrdinalIgnoreCase);

    private sealed record Release(Version Version, string? Url, string? Sha256);

    private Release? _release;
    private string? _file;
    private bool _busy;

    public static Version Current { get; } = typeof(App).Assembly.GetName().Version!;
    public UpdateState State { get; private set; }
    public double Progress { get; private set; }
    public string NewVersion => _release?.Version.ToString(3) ?? "";
    public event Action? Changed;

    public async void Run()
    {
        DeleteLeftovers();
        var settings = App.Current.Settings;
        if (Version.TryParse(settings.LastVersion, out var last) && last < Current)
            App.Current.Notify(Loc.T("Update_DoneTitle"), Loc.T("Update_Done", Current.ToString(3)), GrowlCardSeverity.Success);
        if (settings.LastVersion != Current.ToString()) { settings.LastVersion = Current.ToString(); RegistrySettingsService.Save(settings); }

        await Task.Delay(TimeSpan.FromSeconds(string.IsNullOrEmpty(TestFeed) ? 45 : 5));
        while (true)
        {
            if (settings.AutoUpdate && State != UpdateState.Ready) await CheckAsync(automatic: true);
            var next = DateTime.UtcNow + (State == UpdateState.Failed ? Retry : Every);
            while (DateTime.UtcNow < next)
            {
                // Installs by itself, but never closes a window the user is looking at. One try per version.
                if (settings.AutoUpdate && State == UpdateState.Ready && !App.Current.IsShellOpen && CanInstallQuietly && settings.UpdateTried != NewVersion)
                {
                    settings.UpdateTried = NewVersion;
                    RegistrySettingsService.Save(settings);
                    Install(quiet: true);
                }
                await Task.Delay(TimeSpan.FromSeconds(10));
            }
        }
    }

    private static bool CanInstallQuietly => !StartupService.IsInstalled || Environment.IsPrivilegedProcess;

    public async Task CheckAsync(bool automatic)
    {
        if (_busy) return;
        _busy = true;
        try
        {
            Set(UpdateState.Checking);
            using var http = new HttpClient { Timeout = TimeSpan.FromMinutes(20) };
            http.DefaultRequestHeaders.UserAgent.ParseAdd("TrafficMonitor"); // GitHub requires a name
            using (var quick = new CancellationTokenSource(TimeSpan.FromSeconds(30)))
                _release = Read(await http.GetStringAsync(Feed, quick.Token));
            if (_release is null || _release.Version <= Current) { Set(UpdateState.UpToDate); return; }
            if (_release.Url is null || _release.Sha256 is null)
            {
                Set(UpdateState.OnlyOnPage);
                if (automatic && App.Current.Settings.UpdateTried != NewVersion)
                {
                    App.Current.Settings.UpdateTried = NewVersion;
                    RegistrySettingsService.Save(App.Current.Settings);
                    App.Current.Notify(Loc.T("Update_Title"), Loc.T("Update_Page", NewVersion), GrowlCardSeverity.Info, Loc.T("Update_OpenPage"), OpenPage);
                }
                return;
            }
            Set(UpdateState.Downloading);
            _file = await DownloadAsync(http, _release);
            Set(UpdateState.Ready);
            if (!Controls.UpdateDialog.IsOpen) App.Current.Notify(Loc.T("Update_Title"), Loc.T(automatic && CanInstallQuietly ? "Update_ReadySoon" : "Update_Ready", NewVersion), GrowlCardSeverity.Success, Loc.T("Update_Install"), () => Install(quiet: false));
        }
        catch (Exception ex) when (ex is HttpRequestException or IOException or UnauthorizedAccessException or OperationCanceledException or JsonException or InvalidDataException or KeyNotFoundException or InvalidOperationException)
        {
            Log.Error("Update", ex);
            Set(UpdateState.Failed);
        }
        finally { _busy = false; }
    }

    private static Release? Read(string json)
    {
        using var document = JsonDocument.Parse(json);
        var root = document.RootElement;
        if (!Version.TryParse(root.GetProperty("tag_name").GetString()?.TrimStart('v', 'V'), out var version)) return null;
        version = new Version(version.Major, version.Minor, Math.Max(0, version.Build), Math.Max(0, version.Revision));

        var wanted = RuntimeInformation.ProcessArchitecture != Architecture.X64 ? null : StartupService.IsInstalled ? SetupName : IsSingleFile ? PortableName : null;
        foreach (var asset in root.GetProperty("assets").EnumerateArray())
        {
            if (asset.GetProperty("name").GetString() != wanted) continue;
            var url = asset.GetProperty("browser_download_url").GetString()!;
            var digest = asset.TryGetProperty("digest", out var d) ? d.GetString() : null;
            if (string.IsNullOrEmpty(TestFeed) && !url.StartsWith(Project + "/")) break;
            if (digest?.StartsWith("sha256:") == true) return new Release(version, url, digest[7..]);
        }
        return new Release(version, null, null);
    }

    private async Task<string> DownloadAsync(HttpClient http, Release release)
    {
        // Setup runs as administrator, so its file waits where only administrators can change it.
        var folder = StartupService.IsInstalled && Environment.IsPrivilegedProcess ? UpdateFolder
            : IsSingleFile ? Path.GetDirectoryName(Environment.ProcessPath)! : Directory.CreateTempSubdirectory("TrafficMonitor-").FullName;
        Directory.CreateDirectory(folder);
        var file = Path.Combine(folder, IsSingleFile ? PortableName + ".new" : SetupName);

        using var response = await http.GetAsync(release.Url, HttpCompletionOption.ResponseHeadersRead);
        response.EnsureSuccessStatusCode();
        long size = response.Content.Headers.ContentLength ?? 0, done = 0;
        using var hash = IncrementalHash.CreateHash(HashAlgorithmName.SHA256);
        await using (var from = await response.Content.ReadAsStreamAsync())
        await using (var to = File.Create(file))
        {
            var buffer = new byte[128 * 1024];
            for (int read; (read = await from.ReadAsync(buffer)) > 0;)
            {
                hash.AppendData(buffer, 0, read);
                await to.WriteAsync(buffer.AsMemory(0, read));
                done += read;
                int percent = size > 0 ? (int)(100 * done / size) : 0;
                if (percent != (int)Progress) { Progress = percent; Changed?.Invoke(); }
            }
        }
        if (Convert.ToHexString(hash.GetHashAndReset()).Equals(release.Sha256, StringComparison.OrdinalIgnoreCase)) return file;
        File.Delete(file);
        throw new InvalidDataException("The downloaded file does not match the SHA-256 on GitHub.");
    }

    /// <summary>Starts setup, or puts the new portable exe in place of this one, and closes the app; the new one opens by itself.</summary>
    public void Install(bool quiet)
    {
        if (State != UpdateState.Ready || _file is null) return;
        try
        {
            if (StartupService.IsInstalled)
            {
                var setup = new ProcessStartInfo(_file, "/VERYSILENT /SUPPRESSMSGBOXES /NORESTART") { UseShellExecute = true };
                if (!Environment.IsPrivilegedProcess) setup.Verb = "runas";
                using var _ = Process.Start(setup);
            }
            else
            {
                var exe = Environment.ProcessPath!;
                File.Move(exe, exe + ".old", overwrite: true); // Windows lets a running exe be renamed, not replaced
                try { File.Move(_file, exe); }
                catch { File.Move(exe + ".old", exe); throw; }
                using var _ = Process.Start(new ProcessStartInfo(exe, $"{Program.RestartedArgument}{(quiet ? " " + StartupService.AutostartArgument : "")}") { UseShellExecute = false });
            }
            App.Current.Quit();
        }
        catch (Exception ex) when (ex is System.ComponentModel.Win32Exception or IOException or UnauthorizedAccessException)
        {
            if (ex is System.ComponentModel.Win32Exception { NativeErrorCode: 1223 }) return; // the user said no
            Log.Error("Install update", ex);
            Set(UpdateState.Failed);
        }
    }

    public static void OpenPage() => App.Current.Launch(Project + "/releases/latest");

    private static string UpdateFolder => Path.Combine(AppContext.BaseDirectory, "Update");

    private static void DeleteLeftovers()
    {
        try
        {
            if (IsSingleFile) File.Delete(Environment.ProcessPath + ".old");
            if (StartupService.IsInstalled && Directory.Exists(UpdateFolder)) Directory.Delete(UpdateFolder, recursive: true);
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException) { } // still in use: next time
    }

    private void Set(UpdateState state) { State = state; Progress = 0; Changed?.Invoke(); }
}
