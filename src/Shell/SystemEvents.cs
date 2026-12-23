using System.Runtime.InteropServices;
using TrafficMonitor.Core;

namespace TrafficMonitor.Shell;

/// <summary>
/// Hidden top-level window that hears what a normal window cannot be relied on for: Windows shutting
/// down, and a second copy of the app asking this one to show itself.
/// </summary>
public sealed class SystemEvents : IDisposable
{
    private static readonly string ClassName = AppPaths.Name + ".Events";
    private static readonly uint ActivateMessage = Native.RegisterWindowMessage(AppPaths.Name + ".Activate");
    private static readonly uint QuitMessage = Native.RegisterWindowMessage(AppPaths.Name + ".Quit");

    private readonly Native.WndProc _proc; // kept alive for as long as Windows can call it
    private readonly nint _hwnd;

    public event Action? ActivateRequested;
    public event Action? SessionEnding;
    public event Action? QuitRequested;

    public SystemEvents()
    {
        _proc = Handle;
        var instance = Native.GetModuleHandle(null);
        var cls = new Native.WNDCLASSEX
        {
            Size = Marshal.SizeOf<Native.WNDCLASSEX>(), ClassName = ClassName, Instance = instance,
            WndProc = Marshal.GetFunctionPointerForDelegate(_proc),
        };
        Native.RegisterClassEx(ref cls);
        _hwnd = Native.CreateWindowEx(Native.WS_EX_TOOLWINDOW, ClassName, null, Native.WS_POPUP, 0, 0, 0, 0, 0, 0, instance, 0);
        // Lets a normal copy reach this one when this one runs as administrator.
        Native.ChangeWindowMessageFilterEx(_hwnd, ActivateMessage, 1, 0);
        Native.ChangeWindowMessageFilterEx(_hwnd, QuitMessage, 1, 0);
        // Explorer announces a new taskbar this way; without it the tray icon of an administrator copy would not come back.
        Native.ChangeWindowMessageFilter(Native.RegisterWindowMessage("TaskbarCreated"), 1);
    }

    private nint Handle(nint hwnd, uint msg, nint w, nint l)
    {
        if (msg == ActivateMessage) ActivateRequested?.Invoke();
        else if (msg == QuitMessage) QuitRequested?.Invoke();
        else if (msg == Native.WM_ENDSESSION && w != 0) SessionEnding?.Invoke();
        return Native.DefWindowProc(hwnd, msg, w, l);
    }

    public static void ActivateRunningInstance()
    {
        Native.AllowSetForegroundWindow(-1);
        Post(ActivateMessage);
    }

    public static void QuitRunningInstance() => Post(QuitMessage);

    private static void Post(uint message)
    {
        var hwnd = Native.FindWindow(ClassName, null);
        if (hwnd != 0) Native.PostMessage(hwnd, message, 0, 0);
    }

    public void Dispose() => Native.DestroyWindow(_hwnd);
}
