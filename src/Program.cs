using Microsoft.UI.Dispatching;
using Microsoft.UI.Xaml;
using TrafficMonitor.Core;
using TrafficMonitor.Services;
using TrafficMonitor.Shell;

namespace TrafficMonitor;

public static class Program
{
    public const string RestartedArgument = "--restarted";
    public const string PageArgument = "--page=";

    // For setup: close the running copy, make the tasks, remove them.
    private const string QuitArgument = "--quit", InstallArgument = "--setup-install", RemoveArgument = "--setup-remove";

    private static Mutex? _instance;

    [STAThread]
    private static int Main(string[] args)
    {
        // The single-file build unpacks itself; this tells the Windows App SDK where to.
        Environment.SetEnvironmentVariable("MICROSOFT_WINDOWSAPPRUNTIME_BASE_DIRECTORY", AppContext.BaseDirectory);

        AppDomain.CurrentDomain.UnhandledException += (_, e) =>
        {
            Log.Error("Fatal", e.ExceptionObject as Exception ?? new Exception(e.ExceptionObject.ToString()));
            App.FlushHistory();
        };

        switch (args.FirstOrDefault())
        {
            case QuitArgument: SystemEvents.QuitRunningInstance(); return TakeInstance(TimeSpan.FromSeconds(8)) ? 0 : 1;
            case InstallArgument: return StartupService.CreateTasks();
            case ProgramControl.RuleArgument: return args.Length == 3 && ProgramControl.ApplyRule(args[2], args[1]) ? 0 : 1;
            case RemoveArgument: StartupService.RemoveTasks(); return 0;
        }
        bool automatic = args.Contains(StartupService.AutostartArgument);
        if (StartupService.IsInstalled && !Environment.IsPrivilegedProcess && !automatic && !args.Contains(StartupService.TaskArgument)
            && StartupService.StartWithRights()) return 0;

        // After "restart as administrator" the old copy needs a moment to close.
        if (!TakeInstance(args.Contains(RestartedArgument) ? TimeSpan.FromSeconds(10) : TimeSpan.Zero))
        {
            if (!automatic) SystemEvents.ActivateRunningInstance();
            return 0;
        }

        // A portable copy asks right away: without rights the table of programs would be half empty, and nobody would know why.
        if (!automatic && !args.Contains(RestartedArgument) && !StartupService.IsInstalled && StartupService.CouldGetRights
            && (AppPaths.Profile.Length == 0 || Environment.GetEnvironmentVariable("TRAFFICMONITOR_RIGHTS") == "1")
            && RegistrySettingsService.Load().AskRights && StartupService.AskForRights(args)) return 0;

        // .NET notes which code a start needs, and gets it ready on the free processors the next time.
        try
        {
            Directory.CreateDirectory(AppPaths.DataFolder);
            System.Runtime.ProfileOptimization.SetProfileRoot(AppPaths.DataFolder);
            System.Runtime.ProfileOptimization.StartProfile("startup.profile");
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException) { } // only slower

        WinRT.ComWrappersSupport.InitializeComWrappers();
        Application.Start(p =>
        {
            SynchronizationContext.SetSynchronizationContext(
                new DispatcherQueueSynchronizationContext(DispatcherQueue.GetForCurrentThread()));
            _ = new App();
        });
        GC.KeepAlive(_instance);
        return 0;
    }

    private static bool TakeInstance(TimeSpan wait)
    {
        try
        {
            _instance = new Mutex(false, @"Local\" + AppPaths.Name);
            return _instance.WaitOne(wait);
        }
        catch (AbandonedMutexException) { return true; }        // the previous copy crashed; it is ours now
        catch (UnauthorizedAccessException) { return false; }   // an elevated copy is running
    }

    public static void ReleaseInstance()
    {
        try { _instance?.ReleaseMutex(); }
        catch (ApplicationException) { }
    }
}
