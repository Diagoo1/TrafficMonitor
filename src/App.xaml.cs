using System.ComponentModel;
using System.Diagnostics;
using DevWinUI;
using Microsoft.UI.Dispatching;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Media;
using TrafficMonitor.Core;
using TrafficMonitor.Models;
using TrafficMonitor.Services;
using TrafficMonitor.Shell;
using TrafficMonitor.Views;

namespace TrafficMonitor;

public partial class App : Application
{
    private const int RecentCount = 60;
    private static NetworkService? _network;

    public static new App Current => (App)Application.Current;

    public SettingsData Settings { get; } = RegistrySettingsService.Load();
    public HistoryService History { get; } = new();
    public ProcessNetworkService Programs { get; } = new(new ProgramHistory());
    public NetworkService Network => _network!;
    public WindowsUsage Record { get; private set; } = null!;
    public UpdateService Updates { get; } = new();
    public bool IsShellOpen => _shell?.AppWindow.IsVisible == true;
    public NetworkSample? LastSample { get; private set; }

    /// <summary>The last minute or so of samples, oldest first, for the charts.</summary>
    public List<NetworkSample> Recent { get; } = [];

    /// <summary>Raised on the UI thread for every new measurement.</summary>
    public event Action<NetworkSample>? SampleReceived;

    private readonly DispatcherQueue _ui = DispatcherQueue.GetForCurrentThread();
    private SystemEvents? _events;
    private TrayIcon? _tray;
    private MenuHost? _menuHost;
    private ShellWindow? _shell;
    private WidgetWindow? _widget;
    private TaskbarWidget? _taskbar;
    private bool _exiting, _welcomed;
    private bool _greeting; // the welcome screen or its tour is up, and nothing may lie over it
    private Controls.NoticeCard? _download;
    private Notices? _notices;

    public App()
    {
        ResourceManagerRequested += (_, e) => e.CustomResourceManager = Fonts.Finder();
        InitializeComponent();
        DispatcherShutdownMode = DispatcherShutdownMode.OnExplicitShutdown;
        UnhandledException += (_, e) =>
        {
            // A failure in one window should not take the monitor down with it.
            Log.Error("UI", e.Exception);
            e.Handled = true;
        };
        TaskScheduler.UnobservedTaskException += (_, e) => { Log.Error("Task", e.Exception); e.SetObserved(); };
    }

    protected override void OnLaunched(LaunchActivatedEventArgs launch)
    {
        // The main buttons are capsules too, also where the library uses its style by name.
        Resources["AccentButtonStyle"] = new Style(typeof(Button)) { BasedOn = (Style)Resources["AccentButtonStyle"], Setters = { new Setter(Control.CornerRadiusProperty, new CornerRadius(16)) } };
        var args = Environment.GetCommandLineArgs();
        Loc.SetLanguage(Settings.Language);
        ApplyFont();

        _events = new SystemEvents();
        _events.ActivateRequested += () => ShowShell();
        _events.QuitRequested += () => _ui.TryEnqueue(Quit);
        _events.SessionEnding += () => { RegistrySettingsService.Save(Settings); FlushHistory(); };

        _network = new NetworkService(History, Settings);
        Record = new WindowsUsage(Programs.History, _network, Settings);
        Programs.Traffic = () => _network.MeasuredBytes;
        _network.Updated += sample => _ui.TryEnqueue(() => OnSample(sample));
        _network.LimitReached += (used, limit) => _ui.TryEnqueue(() => OnLimitReached(used, limit));


        var page = args.FirstOrDefault(a => a.StartsWith(Program.PageArgument))?[Program.PageArgument.Length..];
        bool quiet = args.Contains(StartupService.AutostartArgument) || Settings.StartMinimized;
        _greeting = page is null && !quiet && (Settings.ShowWelcome || !Settings.TourSeen);
        _welcomed = page is not null; // opened for one page, such as after "restart as administrator"
        Accent.Apply(Settings);
        if (page is null && quiet) { StartRest(); return; }
        ShowShell(page);
        _ui.TryEnqueue(DispatcherQueuePriority.Low, StartRest); // the window comes first
    }

    private void StartRest()
    {
        if (_exiting) return;
        if (AppPaths.Profile.Length == 0) SyncStartup();
        _menuHost = new MenuHost();
        ApplySettings();
        _network!.Start();
        Programs.Ready += list => _ui.TryEnqueue(DispatcherQueuePriority.Low, () => ProcessesPage.WarmIcons(list));
        Programs.Start();
        Record.Start();
        Updates.Changed += ShowDownload;
        Updates.Run();
        // The start is over: what it needed is written down for the next one.
        _ = Task.Delay(TimeSpan.FromSeconds(6)).ContinueWith(_ => System.Runtime.ProfileOptimization.StartProfile(null!));
    }

    private async void SyncStartup() => Settings.StartWithWindows = await StartupService.SyncAsync(Settings.StartWithWindows);

    // ---------- data ----------

    private void OnSample(NetworkSample sample)
    {
        if (_exiting) return;
        LastSample = sample;
        Record.Watching = IsShellOpen;
        Recent.Add(sample);
        if (Recent.Count > RecentCount) Recent.RemoveAt(0);
        UpdateTray();
        _tray?.Update(sample);
        _taskbar?.Update(sample);
        SampleReceived?.Invoke(sample);
    }

    private void OnLimitReached(long used, long limit)
    {
        RegistrySettingsService.Save(Settings);
        Notify(Loc.T("Limit_Title"), Loc.T("Limit_Message", Format.Size(used), Format.Size(limit)), GrowlCardSeverity.Warning);
    }

    public static string TooltipText(NetworkSample s)
    {
        var settings = Current.Settings;
        // Arabic: each line runs from the right, but a number and its unit stay together from the left
        string Value(string text) => Loc.IsRtl ? $"\u202A{text}\u202C" : text;
        string Line(string text) => Loc.IsRtl ? $"\u202B{text}\u202C" : text;
        return Line("↑ " + Value(Format.Speed(s.Upload, settings))) + "\n" + Line("↓ " + Value(Format.Speed(s.Download, settings))) + "\n"
            + Line($"{Loc.T("Common_Today")}: {Value(Format.Size(s.TodayTotal))}");
    }

    public static void FlushHistory()
    {
        _network?.Flush();
        (Current as App)?.Programs.History.Save();
    }

    // ---------- settings ----------

    /// <summary>Saves and applies everything at once; safe to call after any change.</summary>
    public void SettingsChanged()
    {
        RegistrySettingsService.Save(Settings);
        ApplySettings();
        SettingsApplied?.Invoke();
    }

    /// <summary>Raised after a change from anywhere: the settings page, the tray menu, the dashboard.</summary>
    public event Action? SettingsApplied;

    public void RestoreDefaults()
    {
        bool start = StartupService.IsInstalled; // on after setup, off in a portable copy
        if (Settings.StartWithWindows != start) StartupService.Apply(start);
        RegistrySettingsService.Reset(Settings);
        Settings.StartWithWindows = start;
        ChangeLanguage(Settings.Language); // saves, and rebuilds every window with the new values
    }

    private bool _trayRefused;

    /// <summary>Without a taskbar (Explorer is not running) there is nowhere to put the icon; it is added once there is one.</summary>
    private void UpdateTray()
    {
        if (!Settings.ShowTrayIcon) { _tray?.Dispose(); _tray = null; }
        else if (_tray is null && Native.FindWindow("Shell_TrayWnd", null) != 0)
        {
            TrayIcon? tray = null;
            try { (tray = new TrayIcon()).ApplyTheme(Theme); _tray = tray; }
            catch (Exception ex)
            {
                // While Windows is still starting, the taskbar can be there and not take icons yet. The next measurement tries again.
                if (!_trayRefused) Log.Info("Tray icon refused for now: " + ex.Message);
                _trayRefused = true;
                try { tray?.Dispose(); } catch (Exception) { } // it was never there
            }
        }
    }

    private void ApplySettings()
    {
        _network?.Reselect();
        Accent.Apply(Settings);
        UpdateTray();

        if (Settings.ShowTaskbarWindow && _greeting && _taskbar is null) { } // it comes after the welcome, like the widget
        else if (Settings.ShowTaskbarWindow)
        {
            if (_taskbar is null)
            {
                _taskbar = new TaskbarWidget(Settings, LastSample);
                _taskbar.MenuRequested += () => _ui.TryEnqueue(ShowMenuAtCursor);
                _taskbar.DoubleClicked += () => _ui.TryEnqueue(() => RunAction(Settings.TaskbarDoubleClickAction == 3 ? 4 : Settings.TaskbarDoubleClickAction));
            }
            _taskbar.Refresh();
        }
        else { _taskbar?.Dispose(); _taskbar = null; }

        if (!Settings.HideMainWindow && _greeting && _widget is null) { } // it comes after the welcome
        else if (!Settings.HideMainWindow)
        {
            if (_widget is null) (_widget = new WidgetWindow()).Closed += (_, _) => _widget = null;
            _widget.ApplySettings();
        }
        else _widget?.Close();

        ApplyTheme();
    }

    public ElementTheme Theme => Settings.ThemeMode switch { 0 => ElementTheme.Light, 1 => ElementTheme.Dark, _ => ElementTheme.Default };

    private void ApplyTheme()
    {
        _shell?.ApplyTheme(Theme);
        _shell?.ApplyBackdrop();
        _widget?.ApplyTheme(Theme); _notices?.ApplyTheme(Theme);
        _tray?.ApplyTheme(Theme);
    }

    public void ChangeLanguage(string code)
    {
        Settings.Language = code;
        RegistrySettingsService.Save(Settings);
        Loc.SetLanguage(code);
        ApplyFont();
        _shell?.Rebuild();
        if (_widget is not null) { _widget.Close(); _widget = null; }
        ApplySettings();
        SweepFonts();
    }

    /// <summary>Deletes imported fonts the user removed, once nothing is written in them.</summary>
    public void SweepFonts() => Fonts.Sweep(Settings.AppFont, Settings.UseCustomFont ? Settings.FontName : "");

    private void ApplyFont()
    {
        Loc.FontFamily = Fonts.Source(Settings.AppFont);
        Resources["ContentControlThemeFontFamily"] = new FontFamily(Loc.FontFamily);
    }

    // ---------- windows ----------

    public void ShowShell(string? page = null)
    {
        if (_shell is null)
        {
            _shell = new ShellWindow();
            _shell.Closed += (_, _) => { _shell = null; GreetingOver(); };
            _shell.ApplyTheme(Theme);
            if (!_welcomed) { _welcomed = true; if (page is null) _shell.Welcome(); }
        }
        if (page is not null) _shell.Navigate(page);
        _shell.BringToFront();
    }

    public void StartTour() { ShowShell(); _shell!.StartTour(); }

    /// <summary>The welcome screen and its tour are done: the widget may appear, if it is on.</summary>
    public void GreetingOver()
    {
        if (!_greeting) return;
        _greeting = false;
        if (!_exiting) ApplySettings();
    }

    public void ToggleWidget()
    {
        if (_greeting && !Settings.HideMainWindow) { GreetingOver(); return; } // on, only not to be seen yet
        _greeting = false;
        Settings.HideMainWindow = !Settings.HideMainWindow;
        SettingsChanged();
    }

    public void ToggleTaskbar()
    {
        if (_greeting && Settings.ShowTaskbarWindow) { GreetingOver(); return; } // on, only not to be seen yet
        _greeting = false;
        Settings.ShowTaskbarWindow = !Settings.ShowTaskbarWindow;
        SettingsChanged();
    }

    /// <summary>0 connections, 1 history, 2 options, 3 task manager, 4 nothing.</summary>
    public void RunAction(int action)
    {
        switch (action)
        {
            case 0: ShowShell(ShellWindow.Connections); break;
            case 1: ShowShell(ShellWindow.History); break;
            case 2: ShowShell(ShellWindow.Settings); break;
            case 3: Launch("taskmgr.exe"); break;
        }
    }

    public void Launch(string target)
    {
        // An administrator copy hands links and folders to Explorer, so the browser does not get its rights.
        bool handOver = Environment.IsPrivilegedProcess && !target.EndsWith(".exe");
        try { Process.Start(handOver ? new ProcessStartInfo("explorer.exe", $"\"{target}\"") : new ProcessStartInfo(target) { UseShellExecute = true })?.Dispose(); }
        catch (Exception ex) when (ex is Win32Exception or FileNotFoundException)
        {
            if (ex is Win32Exception { NativeErrorCode: 1223 }) return; // the user said no to the UAC prompt
            Notify(Loc.T("Common_Error"), ex.Message, GrowlCardSeverity.Error);
        }
    }

    public void ShowInFolder(string file) => Process.Start("explorer.exe", $"/select,\"{file}\"")?.Dispose();

    public void RestartAsAdministrator(string page)
    {
        try
        {
            using var _ = Process.Start(new ProcessStartInfo(Environment.ProcessPath!)
            {
                UseShellExecute = true, Verb = "runas", Arguments = $"{Program.RestartedArgument} {Program.PageArgument}{page}{AppPaths.Same}",
            });
        }
        catch (Win32Exception ex)
        {
            if (ex.NativeErrorCode != 1223) Notify(Loc.T("Common_Error"), ex.Message, GrowlCardSeverity.Error);
            return; // keep running as we are
        }
        Quit();
    }

    public void Notify(string title, string message, GrowlCardSeverity severity, string? button = null, Action? action = null)
    {
        try
        {
            (_notices ??= new Notices()).Show(title, message, severity, button, action);
        }
        catch (Exception ex) { Log.Error("Notification", ex); }
    }

    /// <summary>One notification follows a download from start to end. The update window shows the same, so not both.</summary>
    private void ShowDownload()
    {
        if (_exiting) return;
        try
        {
            if (Updates.State != UpdateState.Downloading || Controls.UpdateDialog.IsOpen)
            {
                _download?.Close();
                _download = null;
            }
            else if (_download is null)
            {
                _download = (_notices ??= new Notices()).Show(Loc.T("Update_Title"), Loc.T("Update_Downloading", Updates.NewVersion), GrowlCardSeverity.Info, stays: true);
                _download.Progress = Updates.Progress;
            }
            else if (!_download.IsClosed) _download.Progress = Updates.Progress; // closed by the user: leave it closed
        }
        catch (Exception ex) { Log.Error("Notification", ex); }
    }

    // ---------- menu ----------

    public void ShowMenuAtCursor() => _menuHost?.ShowAtCursor(BuildMenu(), Theme);

    public MenuFlyout BuildMenu()
    {
        var menu = new MenuFlyout();
        MenuFlyoutItem Item(string text, string glyph, Action action)
        {
            var item = new MenuFlyoutItem { Text = text, Icon = new FontIcon { Glyph = glyph } };
            item.Click += (_, _) => action();
            return item;
        }

        var connections = new MenuFlyoutSubItem { Text = Loc.T("Menu_SelectNetworkConnections"), Icon = new FontIcon { Glyph = "\uE839" } };
        void Radio(string text, bool isChecked, bool enabled, Action action)
        {
            var item = new RadioMenuFlyoutItem { Text = text, GroupName = "connection", IsChecked = isChecked, IsEnabled = enabled };
            item.Click += (_, _) => action();
            connections.Items.Add(item);
        }
        Radio(Loc.T("Menu_AutoSelect"), Settings.AutoSelect, true, () => Monitor(null));
        connections.Items.Add(new MenuFlyoutSeparator());
        foreach (var c in Network.GetConnections())
            Radio($"{c.Name} ({c.Kind.DisplayName()})", !Settings.AutoSelect && Settings.SelectedConnection == c.Name, c.IsActive, () => Monitor(c.Name));

        menu.Items.Add(Item(Loc.T("Nav_Dashboard"), "\uE80F", () => ShowShell(ShellWindow.Dashboard)));
        menu.Items.Add(Item(Loc.T("Nav_Processes"), "\uE9F5", () => ShowShell(ShellWindow.Processes)));
        menu.Items.Add(Item(Loc.T("Nav_History"), "\uE9D9", () => ShowShell(ShellWindow.History)));
        menu.Items.Add(Item(Loc.T("Menu_SpeedTest"), "\uEC4A", () => ShowShell(ShellWindow.SpeedTest)));
        menu.Items.Add(connections);
        menu.Items.Add(new MenuFlyoutSeparator());
        menu.Items.Add(Item(Loc.T(Settings.HideMainWindow || _greeting ? "Menu_ShowWidget" : "Menu_HideWidget"), "\uE7C4", ToggleWidget));
        menu.Items.Add(Item(Loc.T(Settings.ShowTaskbarWindow && !_greeting ? "Menu_HideTaskbar" : "Menu_ShowTaskbar"), "\uE90E", ToggleTaskbar));
        menu.Items.Add(Item(Loc.T("Menu_TaskManager"), "\uE9D2", () => Launch("taskmgr.exe")));
        menu.Items.Add(new MenuFlyoutSeparator());
        menu.Items.Add(Item(Loc.T("Nav_Settings"), "\uE713", () => ShowShell(ShellWindow.Settings)));
        menu.Items.Add(Item(Loc.T("Menu_Exit"), "\uE7E8", Quit));

        foreach (var item in menu.Items.Concat(connections.Items)) item.FontFamily = new FontFamily(Loc.FontFamily);
        return menu;
    }

    /// <summary>Monitors one connection by name, or follows the active one when null.</summary>
    public void Monitor(string? name)
    {
        Settings.AutoSelect = name is null;
        if (name is not null) Settings.SelectedConnection = name;
        SettingsChanged();
    }

    // ---------- exit ----------

    public void Quit()
    {
        if (_exiting) return;
        _exiting = true;
        RegistrySettingsService.Save(Settings);
        Record.Dispose();
        _network?.Dispose(); // stops measuring and writes today's totals
        Safely(Programs.Dispose);
        Safely(() => _taskbar?.Dispose());
        Safely(() => _tray?.Dispose());
        Safely(() => _shell?.Close());
        Safely(() => _widget?.Close());
        Safely(() => _notices?.Close());
        Safely(() => _menuHost?.Close());
        Safely(() => _events?.Dispose());
        Program.ReleaseInstance();
        Exit();

        // One window failing to close must not leave the app running with no way to reach it.
        static void Safely(Action close)
        {
            try { close(); }
            catch (Exception ex) { Log.Error("Exit", ex); }
        }
    }
}
