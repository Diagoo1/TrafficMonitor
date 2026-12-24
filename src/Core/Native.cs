using System.Runtime.InteropServices;

namespace TrafficMonitor.Core;

internal static unsafe class Native
{
    public const int GWL_STYLE = -16, GWL_EXSTYLE = -20;
    public const uint WS_POPUP = 0x80000000, WS_CHILD = 0x40000000, WS_VISIBLE = 0x10000000;
    public const uint WS_EX_TOPMOST = 0x8, WS_EX_TRANSPARENT = 0x20, WS_EX_TOOLWINDOW = 0x80,
        WS_EX_LAYERED = 0x80000, WS_EX_NOACTIVATE = 0x08000000;
    public const uint SWP_NOSIZE = 1, SWP_NOMOVE = 2, SWP_NOZORDER = 4, SWP_NOACTIVATE = 0x10, SWP_SHOWWINDOW = 0x40;
    public const uint WM_DESTROY = 0x2, WM_ENDSESSION = 0x16, WM_CLOSE = 0x10, WM_MOUSEACTIVATE = 0x21, WM_TIMER = 0x113,
        WM_LBUTTONDBLCLK = 0x203, WM_RBUTTONUP = 0x205, WM_USER = 0x400, WM_NOTIFY = 0x4E, WM_QUIT = 0x12;
    public const uint LWA_ALPHA = 2;

    public delegate nint WndProc(nint hwnd, uint msg, nint wParam, nint lParam);

    [StructLayout(LayoutKind.Sequential)] public struct RECT { public int Left, Top, Right, Bottom; public readonly int Width => Right - Left; public readonly int Height => Bottom - Top; }
    [StructLayout(LayoutKind.Sequential)] public struct POINT { public int X, Y; }
    [StructLayout(LayoutKind.Sequential)] public struct SIZE { public int Width, Height; }
    [StructLayout(LayoutKind.Sequential)] public struct MSG { public nint Hwnd; public uint Message; public nint WParam, LParam; public uint Time; public POINT Point; }
    [StructLayout(LayoutKind.Sequential, Pack = 1)] public struct BLENDFUNCTION { public byte Op, Flags, Alpha, Format; }

    [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
    public struct WNDCLASSEX
    {
        public int Size; public uint Style; public nint WndProc; public int ClsExtra, WndExtra;
        public nint Instance, Icon, Cursor, Background; public string? MenuName; public string ClassName; public nint IconSm;
    }

    [StructLayout(LayoutKind.Sequential)]
    public struct BITMAPINFOHEADER
    {
        public int Size, Width, Height; public short Planes, BitCount; public int Compression, SizeImage, XPels, YPels, ClrUsed, ClrImportant;
    }

    [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
    public struct TOOLINFO
    {
        public int Size; public uint Flags; public nint Hwnd, Id; public RECT Rect; public nint Instance;
        [MarshalAs(UnmanagedType.LPWStr)] public string? Text; public nint Param, Reserved;
    }

    [StructLayout(LayoutKind.Sequential)] public struct MONITORINFO { public int Size; public RECT Monitor, Work; public uint Flags; }
    [StructLayout(LayoutKind.Sequential)] public struct WINDOWPOS { public nint Hwnd, After; public int X, Y, Width, Height; public uint Flags; }
    [StructLayout(LayoutKind.Sequential)] public struct PAINTSTRUCT { public nint Dc; public int Erase; public RECT Rect; public int Restore, Update; public fixed byte Reserved[32]; }

    // ---- windows ----
    [DllImport("user32", CharSet = CharSet.Unicode, SetLastError = true)] public static extern ushort RegisterClassEx(ref WNDCLASSEX c);
    [DllImport("user32", CharSet = CharSet.Unicode, SetLastError = true)] public static extern nint CreateWindowEx(uint ex, string cls, string? name, uint style, int x, int y, int w, int h, nint parent, nint menu, nint inst, nint param);
    [DllImport("user32", CharSet = CharSet.Unicode)] public static extern nint DefWindowProc(nint h, uint m, nint w, nint l);
    [DllImport("user32")] public static extern bool DestroyWindow(nint h);
    [DllImport("user32")] public static extern bool IsWindow(nint h);
    [DllImport("user32")] public static extern bool IsWindowVisible(nint h);
    [DllImport("user32", CharSet = CharSet.Unicode)] public static extern nint FindWindow(string cls, string? name);
    [DllImport("user32", CharSet = CharSet.Unicode)] public static extern nint FindWindowEx(nint parent, nint after, string cls, string? name);
    [DllImport("user32")] public static extern bool GetWindowRect(nint h, out RECT r);
    [DllImport("user32")] public static extern bool SetWindowPos(nint h, nint after, int x, int y, int w, int ht, uint flags);
    [DllImport("user32", EntryPoint = "GetWindowLongPtrW")] public static extern nint GetWindowLongPtr(nint h, int i);
    [DllImport("user32", EntryPoint = "SetWindowLongPtrW")] public static extern nint SetWindowLongPtr(nint h, int i, nint v);
    [DllImport("user32")] public static extern bool SetLayeredWindowAttributes(nint h, uint key, byte alpha, uint flags);
    [DllImport("user32")] public static extern bool UpdateLayeredWindow(nint h, nint dst, POINT* pos, SIZE* size, nint src, POINT* srcPos, uint key, BLENDFUNCTION* blend, uint flags);
    [DllImport("user32")] public static extern uint GetDpiForWindow(nint h);
    [DllImport("user32")] public static extern nint MonitorFromWindow(nint h, uint flags);
    [DllImport("user32", EntryPoint = "GetMonitorInfoW")] public static extern bool GetMonitorInfo(nint monitor, ref MONITORINFO info);
    [DllImport("user32")] public static extern bool SetForegroundWindow(nint h);
    [DllImport("user32")] public static extern bool AllowSetForegroundWindow(int pid);
    [DllImport("user32")] public static extern bool ChangeWindowMessageFilter(uint m, uint action);
    [DllImport("user32")] public static extern bool GetCursorPos(out POINT p);
    [DllImport("user32", CharSet = CharSet.Unicode)] public static extern nint LoadCursor(nint inst, nint name);

    // ---- messages ----
    [DllImport("user32")] public static extern int GetMessage(out MSG m, nint h, uint min, uint max);
    [DllImport("user32")] public static extern bool TranslateMessage(ref MSG m);
    [DllImport("user32")] public static extern nint DispatchMessage(ref MSG m);
    [DllImport("user32")] public static extern bool ReleaseCapture();
    [DllImport("user32")] public static extern bool PostMessage(nint h, uint m, nint w, nint l);
    [DllImport("user32")] public static extern bool PostThreadMessage(uint thread, uint m, nint w, nint l);
    [DllImport("user32")] public static extern nint SetTimer(nint h, nint id, uint ms, nint proc);
    [DllImport("user32", CharSet = CharSet.Unicode)] public static extern uint RegisterWindowMessage(string name);
    [DllImport("user32")] public static extern bool ChangeWindowMessageFilterEx(nint h, uint m, uint action, nint info);
    [DllImport("user32", CharSet = CharSet.Unicode)] public static extern nint SendMessage(nint h, uint m, nint w, ref TOOLINFO l);
    [DllImport("user32", CharSet = CharSet.Unicode, EntryPoint = "SendMessageW")] public static extern nint SendMessage(nint h, uint m, nint w, ref RECT l);
    [DllImport("user32", CharSet = CharSet.Unicode, EntryPoint = "SendMessageW")] public static extern nint SendMessage(nint h, uint m, nint w, nint l);
    [DllImport("kernel32")] public static extern uint GetCurrentThreadId();
    [DllImport("kernel32", CharSet = CharSet.Unicode)] public static extern nint GetModuleHandle(string? name);

    // ---- drawing ----
    [DllImport("gdi32")] public static extern nint CreateCompatibleDC(nint dc);
    [DllImport("gdi32")] public static extern nint CreateCompatibleBitmap(nint dc, int width, int height);
    [DllImport("gdi32")] public static extern bool BitBlt(nint dc, int x, int y, int width, int height, nint from, int fromX, int fromY, uint how);
    [DllImport("gdi32")] public static extern bool DeleteDC(nint dc);
    [DllImport("gdi32")] public static extern nint SelectObject(nint dc, nint o);
    [DllImport("gdi32")] public static extern bool DeleteObject(nint o);
    [DllImport("gdi32")] public static extern nint CreateDIBSection(nint dc, BITMAPINFOHEADER* bi, uint usage, out nint bits, nint section, uint offset);
    [DllImport("gdi32")] public static extern uint SetTextColor(nint dc, uint color);
    [DllImport("gdi32")] public static extern nint CreateSolidBrush(uint color);
    [DllImport("gdi32")] public static extern int SetBkMode(nint dc, int mode);
    [DllImport("user32")] public static extern int FillRect(nint dc, ref RECT r, nint brush);
    [DllImport("user32")] public static extern bool GetClientRect(nint h, out RECT r);
    [DllImport("user32")] public static extern nint BeginPaint(nint h, out PAINTSTRUCT p);
    [DllImport("user32")] public static extern bool EndPaint(nint h, ref PAINTSTRUCT p);
    [DllImport("user32", CharSet = CharSet.Unicode, EntryPoint = "DrawTextW")] public static extern int DrawText(nint dc, string text, int length, ref RECT r, uint flags);
    [DllImport("user32", CharSet = CharSet.Unicode, EntryPoint = "CallWindowProcW")] public static extern nint CallWindowProc(nint proc, nint h, uint m, nint w, nint l);
    [DllImport("user32")] public static extern bool DestroyIcon(nint icon);
    [DllImport("gdi32", CharSet = CharSet.Unicode, EntryPoint = "CreateFontW")] public static extern nint CreateFont(int height, int width, int escapement, int orientation, int weight, uint italic, uint underline, uint strikeOut, uint charSet, uint outPrecision, uint clipPrecision, uint quality, uint pitch, string face);
    [DllImport("uxtheme", CharSet = CharSet.Unicode)] public static extern int SetWindowTheme(nint h, string? app, string? ids);
    [DllImport("dwmapi")] public static extern int DwmSetWindowAttribute(nint h, int attr, int* value, int size);

    // ---- shell / network / processes ----
    [DllImport("shell32")] public static extern int SHQueryUserNotificationState(out int state);
    [DllImport("iphlpapi")] public static extern int GetBestInterface(uint dest, out uint index);
    [DllImport("iphlpapi")] public static extern uint GetExtendedTcpTable(byte* table, ref int size, bool sort, int family, int cls, uint reserved);
    [DllImport("iphlpapi")] public static extern uint GetExtendedUdpTable(byte* table, ref int size, bool sort, int family, int cls, uint reserved);
    [DllImport("kernel32")] public static extern nint OpenProcess(uint access, bool inherit, int pid);
    [DllImport("kernel32")] public static extern bool CloseHandle(nint h);
    [DllImport("kernel32", CharSet = CharSet.Unicode)] public static extern uint QueryDosDevice(string name, char* target, uint size);
    [DllImport("advapi32")] public static extern bool GetTokenInformation(nint token, int kind, out int value, int size, out int needed);
    [DllImport("kernel32", CharSet = CharSet.Unicode)] public static extern bool QueryFullProcessImageName(nint h, uint flags, char* name, ref int size);
    [DllImport("kernel32")] public static extern bool GetProcessTimes(nint h, out long created, out long exited, out long kernel, out long user);
}
