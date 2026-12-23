using Microsoft.UI.Windowing;
using TrafficMonitor.Core;

namespace TrafficMonitor.Shell;

internal static class WindowExtensions
{
    /// <summary>Keeps a window out of Alt+Tab and the taskbar. Windows refuses this while Explorer is not running, which must not stop the app.</summary>
    public static void HideFromSwitchers(this AppWindow window)
    {
        try { window.IsShownInSwitchers = false; }
        catch (Exception e) when (e is NotImplementedException or System.Runtime.InteropServices.COMException)
        {
            // A tool window is left out of both as well.
            nint hwnd = Microsoft.UI.Win32Interop.GetWindowFromWindowId(window.Id);
            Native.SetWindowLongPtr(hwnd, Native.GWL_EXSTYLE, Native.GetWindowLongPtr(hwnd, Native.GWL_EXSTYLE) | (nint)Native.WS_EX_TOOLWINDOW);
        }
    }
}
