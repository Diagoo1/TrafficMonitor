using System.Diagnostics;
using System.Text;
using System.Text.RegularExpressions;
using Microsoft.Win32;
using TrafficMonitor.Core;

namespace TrafficMonitor.Services;

/// <summary>
/// Starting with Windows. The portable app uses the usual entry of the user. The installed app has two tasks,
/// made once during setup: they start it with administrator rights without asking each time.
/// </summary>
public static partial class StartupService
{
    public const string AutostartArgument = "--autostart";
    public const string TaskArgument = "--task";
    private const string RunKey = @"Software\Microsoft\Windows\CurrentVersion\Run";
    private const string AutostartTask = @"\TrafficMonitor\Autostart", OpenTask = @"\TrafficMonitor\Open";

    /// <summary>Set up by the installer, not a portable copy.</summary>
    public static bool IsInstalled { get; } = File.Exists(Path.Combine(AppContext.BaseDirectory, "unins000.exe"));

    /// <summary>At every start: repairs the entry of a moved portable exe, or reads what the task is set to.</summary>
    public static async Task<bool> SyncAsync(bool wanted)
    {
        if (!IsInstalled) return wanted && Apply(true);
        ApplyRunKey(false); // left by a portable copy; two entries would start the app twice
        return await Task.Run(() => IsOn(Schtasks($"/query /tn {AutostartTask} /xml").Text));
    }

    /// <summary>Returns false if Windows or the user refused.</summary>
    public static bool Apply(bool enabled) => IsInstalled
        ? Task.Run(() => ProgramControl.ElevatedAsync("schtasks.exe", $"/change /tn {AutostartTask} {(enabled ? "/enable" : "/disable")}")).Result
        : ApplyRunKey(enabled);

    private static bool ApplyRunKey(bool enabled)
    {
        try
        {
            using var key = Registry.CurrentUser.CreateSubKey(RunKey);
            var command = $"\"{Environment.ProcessPath}\" {AutostartArgument}";
            if (!enabled) key.DeleteValue(AppPaths.Name, throwOnMissingValue: false);
            else if (key.GetValue(AppPaths.Name) as string != command) key.SetValue(AppPaths.Name, command);
            return true;
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException or System.Security.SecurityException)
        {
            Log.Error("Startup entry", ex);
            return false;
        }
    }

    /// <summary>Starts the installed app through its task, with rights and without a question. False: start normally.</summary>
    public static bool StartWithRights()
    {
        Native.AllowSetForegroundWindow(-1); // so that the new window may come to the front
        return Schtasks($"/run /tn {OpenTask}").Code == 0;
    }

    /// <summary>An administrator whose programs run without the rights. Anybody else would have to use another account, with other settings.</summary>
    public static bool CouldGetRights
    {
        get
        {
            const int ElevationType = 18, Limited = 3;
            using var user = System.Security.Principal.WindowsIdentity.GetCurrent();
            return Native.GetTokenInformation(user.Token, ElevationType, out int type, sizeof(int), out _) && type == Limited;
        }
    }

    /// <summary>Starts this app again with administrator rights, after the question of Windows. False when the user said no.</summary>
    public static bool AskForRights(string[] args)
    {
        try
        {
            using var _ = Process.Start(new ProcessStartInfo(Environment.ProcessPath!)
            {
                UseShellExecute = true, Verb = "runas", Arguments = string.Join(' ', args.Prepend(Program.RestartedArgument)) + AppPaths.Same,
            });
            return true;
        }
        catch (System.ComponentModel.Win32Exception ex)
        {
            if (ex.NativeErrorCode != 1223) Log.Error("Rights", ex); // 1223: the user said no
            return false;
        }
    }

    /// <summary>Called by setup, as administrator. An update keeps the user's choice about starting with Windows.</summary>
    public static int CreateTasks()
    {
        var old = Schtasks($"/query /tn {AutostartTask} /xml");
        bool enabled = old.Code != 0 || IsOn(old.Text);
        int first = CreateTask(AutostartTask, TaskXml(AutostartArgument, atLogon: true, enabled), AppContext.BaseDirectory);
        int second = CreateTask(OpenTask, TaskXml(TaskArgument, atLogon: false, enabled: true), AppContext.BaseDirectory);
        return first != 0 ? first : second;
    }

    public static void RemoveTasks()
    {
        Schtasks($"/delete /tn {AutostartTask} /f");
        Schtasks($"/delete /tn {OpenTask} /f");
        ProgramControl.RemoveReturnTasks();
        ApplyRunKey(false);
    }

    /// <summary>The description goes through a file, in a folder where only administrators can change it.</summary>
    public static int CreateTask(string name, string xml, string folder)
    {
        var file = Path.Combine(folder, $"task-{Guid.NewGuid():N}.xml");
        try
        {
            File.WriteAllText(file, xml, Encoding.Unicode);
            var (code, text) = Schtasks($"/create /tn {name} /xml \"{file}\" /f");
            if (code != 0) Log.Info($"Task {name}: {code} {text}");
            return code;
        }
        finally { File.Delete(file); }
    }

    /// <summary>For whoever logs on, with the highest rights that person has. Users may run the task but not change it.</summary>
    public static string TaskXml(string argument, bool atLogon, bool enabled) => $"""
        <?xml version="1.0" encoding="UTF-16"?>
        <Task version="1.2" xmlns="http://schemas.microsoft.com/windows/2004/02/mit/task">
          <RegistrationInfo>
            <Description>Traffic Monitor</Description>
            <SecurityDescriptor>D:(A;;FA;;;BA)(A;;FA;;;SY)(A;;GRGX;;;BU)</SecurityDescriptor>
          </RegistrationInfo>
          <Triggers>{(atLogon ? "<LogonTrigger><Enabled>true</Enabled></LogonTrigger>" : "")}</Triggers>
          <Principals>
            <Principal id="Author"><GroupId>S-1-5-32-545</GroupId><RunLevel>HighestAvailable</RunLevel></Principal>
          </Principals>
          <Settings>
            <MultipleInstancesPolicy>Parallel</MultipleInstancesPolicy>
            <DisallowStartIfOnBatteries>false</DisallowStartIfOnBatteries>
            <StopIfGoingOnBatteries>false</StopIfGoingOnBatteries>
            <AllowStartOnDemand>true</AllowStartOnDemand>
            <Enabled>{(enabled ? "true" : "false")}</Enabled>
            <ExecutionTimeLimit>PT0S</ExecutionTimeLimit>
            <Priority>5</Priority>
          </Settings>
          <Actions Context="Author">
            <Exec><Command>"{System.Security.SecurityElement.Escape(Environment.ProcessPath)}"</Command><Arguments>{argument}</Arguments></Exec>
          </Actions>
        </Task>
        """;

    [GeneratedRegex("<Settings>.*?<Enabled>false</Enabled>.*?</Settings>", RegexOptions.Singleline)]
    private static partial Regex Off();

    public static bool IsOn(string taskXml) => taskXml.Contains("<Settings>") && !Off().IsMatch(taskXml);

    public static (int Code, string Text) Schtasks(string arguments)
    {
        try
        {
            using var process = Process.Start(new ProcessStartInfo(Path.Combine(Environment.SystemDirectory, "schtasks.exe"), arguments)
            {
                UseShellExecute = false, CreateNoWindow = true, RedirectStandardOutput = true, RedirectStandardError = true,
            })!;
            var error = process.StandardError.ReadToEndAsync();
            var text = process.StandardOutput.ReadToEnd();
            process.WaitForExit();
            return (process.ExitCode, text + error.Result);
        }
        catch (Exception ex) when (ex is System.ComponentModel.Win32Exception or InvalidOperationException) { Log.Error("schtasks", ex); return (-1, ""); }
    }
}
