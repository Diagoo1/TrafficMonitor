using System.ComponentModel;
using System.Diagnostics;
using System.Globalization;
using System.Security;
using System.Security.Cryptography;
using System.Text;
using Microsoft.Win32;
using TrafficMonitor.Core;

namespace TrafficMonitor.Services;

/// <summary>What the right-click menu can do to a program: keep it off the internet, keep it out of Windows startup.</summary>
public static class ProgramControl
{
    /// <summary>For the copy of this app that is started with rights to make one rule.</summary>
    public const string RuleArgument = "--rule";
    private const string RuleName = "TrafficMonitor block", UntilTime = "until ", UntilRestart = "until restart";
    private const string Run = @"Software\Microsoft\Windows\CurrentVersion\Run", Run32 = @"Software\WOW6432Node\Microsoft\Windows\CurrentVersion\Run";
    private const string Approved = @"Software\Microsoft\Windows\CurrentVersion\Explorer\StartupApproved\";

    public sealed record StartupEntry(bool Machine, string List, string Name, bool Enabled);

    public static bool IsThisApp(string? path) => path is not null && path.Equals(Environment.ProcessPath, StringComparison.OrdinalIgnoreCase);

    /// <summary>Part of Windows: without the internet it can take the whole computer offline, so the user is warned first.</summary>
    public static bool IsSystem(string? path) =>
        path is not null && path.StartsWith(Environment.GetFolderPath(Environment.SpecialFolder.Windows) + "\\", StringComparison.OrdinalIgnoreCase);

    /// <summary>A program kept off the internet: until a time, until the next restart, or until the user allows it again.</summary>
    public sealed record Block(DateTime? Until, bool Restart);

    /// <summary>The way back is written into the firewall rule itself, so it is known after a restart of this app too.</summary>
    public static Dictionary<string, Block> BlockedPrograms()
    {
        var result = new Dictionary<string, Block>(StringComparer.OrdinalIgnoreCase);
        try
        {
            using var key = Registry.LocalMachine.OpenSubKey(@"SYSTEM\CurrentControlSet\Services\SharedAccess\Parameters\FirewallPolicy\FirewallRules");
            foreach (var name in key?.GetValueNames() ?? [])
                if (key!.GetValue(name) is string rule && rule.Contains($"|Name={RuleName}|"))
                {
                    var parts = rule.Split('|');
                    var end = parts.FirstOrDefault(p => p.StartsWith("Desc="))?[5..] ?? "";
                    DateTime? until = end.StartsWith(UntilTime) && DateTime.TryParse(end[UntilTime.Length..], CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind, out var time) ? time : null;
                    foreach (var app in parts.Where(p => p.StartsWith("App="))) result[Environment.ExpandEnvironmentVariables(app[4..])] = new Block(until, end == UntilRestart);
                }
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException or SecurityException) { Log.Error("Firewall rules", ex); }
        return result;
    }

    /// <summary>A rule for a time of zero stays until <see cref="AllowAsync"/>. Windows asks at most once, for everything together.</summary>
    public static Task<bool> BlockAsync(string path, TimeSpan time = default, bool untilRestart = false) =>
        RuleAsync(path, untilRestart ? "restart" : ((int)time.TotalMinutes).ToString(CultureInfo.InvariantCulture));

    public static Task<bool> AllowAsync(string path) => RuleAsync(path, "allow");

    private static Task<bool> RuleAsync(string path, string what) => Environment.IsPrivilegedProcess
        ? Task.Run(() => ApplyRule(path, what))
        : ElevatedAsync(Environment.ProcessPath!, $"{RuleArgument} {what} \"{path}\"");

    /// <summary>With administrator rights: makes or removes the rule, and the task of Windows that removes it later, even while this app is closed.</summary>
    public static bool ApplyRule(string path, string what)
    {
        if (path.Contains('"') || !Path.IsPathFullyQualified(path)) return false;
        string task = ReturnTask(path), remove = $"advfirewall firewall delete rule name=\"{RuleName}\" program=\"{path}\"";
        StartupService.Schtasks($"/delete /tn {task} /f");
        RunTool("netsh.exe", remove); // also before a new one, so that there is never a second rule
        if (what == "allow") return !BlockedPrograms().ContainsKey(path);
        if (IsThisApp(path) || !File.Exists(path)) return false;

        bool restart = what == "restart";
        int minutes = restart ? 0 : int.Parse(what, CultureInfo.InvariantCulture);
        var until = DateTime.UtcNow.AddMinutes(minutes);
        var end = restart ? UntilRestart : minutes > 0 ? UntilTime + until.ToString("yyyy-MM-ddTHH:mm:ssZ", CultureInfo.InvariantCulture) : "until allowed";
        bool done = true;
        foreach (var direction in new[] { "out", "in" })
            done &= RunTool("netsh.exe", $"advfirewall firewall add rule name=\"{RuleName}\" description=\"{end}\" dir={direction} action=block program=\"{path}\" enable=yes");
        if (done && (restart || minutes > 0)) done = StartupService.CreateTask(task, ReturnXml(task, remove, restart ? null : until), WindowsTemp) == 0;
        if (!done) RunTool("netsh.exe", remove); // rather no block than one that does not end as promised
        return done;
    }

    /// <summary>The firewall can be turned off, for one kind of network or for all; then a rule does nothing.</summary>
    public static bool FirewallIsOff()
    {
        using var policy = Registry.LocalMachine.OpenSubKey(@"SYSTEM\CurrentControlSet\Services\SharedAccess\Parameters\FirewallPolicy");
        return new[] { "StandardProfile", "PublicProfile" }.Any(profile =>
        {
            using var key = policy?.OpenSubKey(profile);
            return key?.GetValue("EnableFirewall") is 0;
        });
    }

    /// <summary>For the removal of this app, before the rules themselves go.</summary>
    public static void RemoveReturnTasks()
    {
        foreach (var path in BlockedPrograms().Keys) StartupService.Schtasks($"/delete /tn {ReturnTask(path)} /f");
    }

    private static string WindowsTemp => Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Windows), "Temp");

    private static string ReturnTask(string path) =>
        @"\TrafficMonitor\Allow-" + Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(path.ToLowerInvariant())))[..16];

    /// <summary>Only tools of Windows run in it, as the system. The task goes once the rule is gone.</summary>
    private static string ReturnXml(string task, string remove, DateTime? until)
    {
        // A start after "shut down" is no real restart for Windows (kind 1), so the boot trigger misses it; the event does not.
        const string Started = """
            <BootTrigger><Delay>PT15S</Delay></BootTrigger>
            <EventTrigger><Subscription>&lt;QueryList&gt;&lt;Query Id="0" Path="System"&gt;&lt;Select Path="System"&gt;*[System[Provider[@Name='Microsoft-Windows-Kernel-Boot'] and EventID=27]] and *[EventData[Data[@Name='BootType']='1']]&lt;/Select&gt;&lt;/Query&gt;&lt;/QueryList&gt;</Subscription></EventTrigger>
            """;
        var command = $"/d /c \"netsh.exe {remove} && schtasks.exe /delete /tn {task} /f\"";
        return $"""
            <?xml version="1.0" encoding="UTF-16"?>
            <Task version="1.2" xmlns="http://schemas.microsoft.com/windows/2004/02/mit/task">
              <RegistrationInfo><Description>Traffic Monitor: allows a program on the internet again</Description></RegistrationInfo>
              <Triggers>{(until is { } time ? $"<TimeTrigger><StartBoundary>{time.ToString("yyyy-MM-ddTHH:mm:ssZ", CultureInfo.InvariantCulture)}</StartBoundary></TimeTrigger>" : Started)}</Triggers>
              <Principals><Principal id="Author"><UserId>S-1-5-18</UserId><RunLevel>HighestAvailable</RunLevel></Principal></Principals>
              <Settings>
                <MultipleInstancesPolicy>IgnoreNew</MultipleInstancesPolicy>
                <DisallowStartIfOnBatteries>false</DisallowStartIfOnBatteries>
                <StopIfGoingOnBatteries>false</StopIfGoingOnBatteries>
                <StartWhenAvailable>true</StartWhenAvailable>
                <ExecutionTimeLimit>PT5M</ExecutionTimeLimit>
              </Settings>
              <Actions Context="Author"><Exec><Command>{SecurityElement.Escape(Path.Combine(Environment.SystemDirectory, "cmd.exe"))}</Command><Arguments>{SecurityElement.Escape(command)}</Arguments></Exec></Actions>
            </Task>
            """;
    }

    private static bool RunTool(string tool, string arguments)
    {
        using var process = Process.Start(new ProcessStartInfo(Path.Combine(Environment.SystemDirectory, tool), arguments) { UseShellExecute = false, CreateNoWindow = true });
        process?.WaitForExit();
        return process?.ExitCode == 0;
    }

    public static List<StartupEntry> FindStartup(string path)
    {
        var found = new List<StartupEntry>();
        try
        {
            foreach (var (machine, key, list) in new[] { (false, Run, "Run"), (true, Run, "Run"), (true, Run32, "Run32") })
            {
                using var run = Hive(machine).OpenSubKey(key);
                foreach (var name in run?.GetValueNames() ?? [])
                    if (run!.GetValue(name) is string command && Starts(command, path)) found.Add(new(machine, list, name, IsOn(machine, list, name)));
            }
            foreach (var (machine, folder) in new[] { (false, Environment.SpecialFolder.Startup), (true, Environment.SpecialFolder.CommonStartup) })
                foreach (var link in Directory.EnumerateFiles(Environment.GetFolderPath(folder), "*.lnk"))
                {
                    var bytes = File.ReadAllBytes(link); // the target is in the shortcut as plain text
                    if (Encoding.Latin1.GetString(bytes).Contains(path, StringComparison.OrdinalIgnoreCase)
                        || bytes.AsSpan().IndexOf(Encoding.Unicode.GetBytes(path)) >= 0)
                        found.Add(new(machine, "StartupFolder", Path.GetFileName(link), IsOn(machine, "StartupFolder", Path.GetFileName(link))));
                }
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException or SecurityException) { Log.Error("Startup entries", ex); }
        return found;
    }

    /// <summary>Uses the same switch as Task Manager, so the program's own entry stays and can be turned on again.</summary>
    public static async Task<bool> SetStartupAsync(string path, bool on)
    {
        var entries = await Task.Run(() => FindStartup(path));
        if (entries.Count == 0)
        {
            if (!on) return true;
            using var run = Registry.CurrentUser.CreateSubKey(Run);
            run.SetValue(Path.GetFileNameWithoutExtension(path), $"\"{path}\"");
            return true;
        }
        bool done = true;
        foreach (var entry in entries.Where(e => e.Enabled != on))
        {
            byte[] value = [(byte)(on ? 2 : 3), 0, 0, 0, .. BitConverter.GetBytes(on ? 0 : DateTime.UtcNow.ToFileTimeUtc())];
            if (!entry.Machine || Environment.IsPrivilegedProcess)
            {
                using var key = Hive(entry.Machine).CreateSubKey(Approved + entry.List);
                key.SetValue(entry.Name, value, RegistryValueKind.Binary);
            }
            else done &= !entry.Name.Contains('"') && await ElevatedAsync("reg.exe",
                $"add \"HKLM\\{Approved}{entry.List}\" /v \"{entry.Name}\" /t REG_BINARY /d {Convert.ToHexString(value)} /f");
        }
        return done;
    }

    private static RegistryKey Hive(bool machine) => machine ? Registry.LocalMachine : Registry.CurrentUser;

    private static bool IsOn(bool machine, string list, string name)
    {
        using var key = Hive(machine).OpenSubKey(Approved + list);
        return key?.GetValue(name) is not byte[] { Length: > 0 } state || (state[0] & 1) == 0;
    }

    private static bool Starts(string command, string path)
    {
        command = Environment.ExpandEnvironmentVariables(command);
        if (command.Contains(path, StringComparison.OrdinalIgnoreCase)) return true;
        // Some programs are started by a helper beside them: ...\Discord\Update.exe --processStart Discord.exe
        var starter = command.StartsWith('"') ? command.Split('"')[1] : command.Split(' ')[0];
        return command.Contains(" " + Path.GetFileName(path), StringComparison.OrdinalIgnoreCase)
            && Path.GetDirectoryName(starter) is { Length: > 3 } folder && path.StartsWith(folder + "\\", StringComparison.OrdinalIgnoreCase);
    }

    /// <summary>Runs a Windows tool with administrator rights; asks only if the app does not have them already.</summary>
    public static async Task<bool> ElevatedAsync(string tool, string arguments)
    {
        try
        {
            var start = new ProcessStartInfo(Path.Combine(Environment.SystemDirectory, tool), arguments)
            {
                UseShellExecute = !Environment.IsPrivilegedProcess, CreateNoWindow = true, WindowStyle = ProcessWindowStyle.Hidden,
            };
            if (start.UseShellExecute) start.Verb = "runas";
            using var process = Process.Start(start);
            if (process is null) return false;
            await process.WaitForExitAsync();
            return process.ExitCode == 0;
        }
        catch (Win32Exception ex)
        {
            if (ex.NativeErrorCode != 1223) Log.Error(tool, ex); // 1223: the user said no
            return false;
        }
    }
}
