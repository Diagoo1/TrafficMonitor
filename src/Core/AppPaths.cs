namespace TrafficMonitor.Core;

/// <summary>Where the app keeps its data. Set TRAFFICMONITOR_PROFILE to run an isolated copy (used for testing);
/// a copy started again with administrator rights gets it as an argument, because Windows does not hand the variables on.</summary>
public static class AppPaths
{
    public static readonly string Profile = Environment.GetEnvironmentVariable("TRAFFICMONITOR_PROFILE")
        ?? Environment.GetCommandLineArgs().FirstOrDefault(a => a.StartsWith(Argument, StringComparison.Ordinal))?[Argument.Length..] ?? "";
    private const string Argument = "--profile=";

    /// <summary>For a copy started again: says nothing in the usual case.</summary>
    public static string Same => Profile.Length > 0 ? " " + Argument + Profile : "";

    public static readonly string Name = "TrafficMonitor" + (Profile.Length > 0 ? "-" + Profile : "");
    public static readonly string RegistryPath = @"SOFTWARE\" + Name;

    public static readonly string DataFolder =
        Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), Name);
}
