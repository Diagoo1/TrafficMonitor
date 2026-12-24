using System.Runtime.InteropServices;
using TrafficMonitor.Core;

namespace TrafficMonitor.Shell;

/// <summary>
/// The details that appear over the speeds in the taskbar: the tooltip of Windows itself, made to look like those of
/// the taskbar beside it: same dark or light ground, font, distance, round corners and shadow.
/// </summary>
internal sealed class TaskbarTip : IDisposable
{
    private const uint TTM_ACTIVATE = 0x401, TTM_SETDELAYTIME = 0x403, TTM_SETMAXTIPWIDTH = 0x418, TTM_SETMARGIN = 0x41A,
        TTM_ADDTOOL = 0x432, TTM_SETTOOLINFO = 0x436, TTM_UPDATETIPTEXT = 0x439, WM_SETFONT = 0x30,
        WM_PAINT = 0xF, WM_ERASEBKGND = 0x14, WM_PRINTCLIENT = 0x318, WM_WINDOWPOSCHANGING = 0x46;
    private const int TTDT_AUTOPOP = 2, TTDT_INITIAL = 3, TTN_SHOW = -521, DWMWA_CORNERS = 33, DWMWA_BORDER = 34;
    private static readonly bool Windows11 = Environment.OSVersion.Version.Build >= 22000;

    private readonly nint _owner, _taskbar, _tip, _original;
    private readonly Native.WndProc _proc; // kept alive for as long as Windows can call it
    private nint _font;
    private uint _dpi;
    private bool? _light, _active;
    private bool _rtl;
    private string _text = " ";

    public TaskbarTip(nint owner, nint taskbar)
    {
        _owner = owner;
        _taskbar = taskbar;
        _tip = Native.CreateWindowEx(Native.WS_EX_TOPMOST | Native.WS_EX_NOACTIVATE, "tooltips_class32", null, Native.WS_POPUP | 0x3 /* always, plain & */, 0, 0, 0, 0, owner, 0, 0, 0);
        _proc = Handle;
        _original = Native.SetWindowLongPtr(_tip, -4 /* window procedure */, Marshal.GetFunctionPointerForDelegate(_proc));
        var info = Info();
        Native.SendMessage(_tip, TTM_ADDTOOL, 0, ref info);
        Native.SendMessage(_tip, TTM_SETDELAYTIME, TTDT_INITIAL, 400);
        Native.SendMessage(_tip, TTM_SETDELAYTIME, TTDT_AUTOPOP, 32000); // the longest there is: it stays while the mouse does
    }

    private Native.TOOLINFO Info() => new()
    {
        Size = Marshal.SizeOf<Native.TOOLINFO>(), Flags = 0x1u | 0x10 | (_rtl ? 0x4u : 0) /* whole window, subclass, right to left */, Hwnd = _owner, Id = _owner, Text = _text,
    };

    public void Update(string? text, bool light, uint dpi, bool rtl)
    {
        if (light != _light) { _light = light; Dress(light); _dpi = 0; }
        if (dpi != _dpi) Measure(dpi);
        if (_active != text is not null) { _active = text is not null; Native.SendMessage(_tip, TTM_ACTIVATE, text is not null ? 1 : 0, 0); }
        if (rtl != _rtl)
        {
            _rtl = rtl;
            var tool = Info();
            Native.SendMessage(_tip, TTM_SETTOOLINFO, 0, ref tool);
        }
        if (text is null || text == _text) return;
        _text = text;
        var info = Info();
        Native.SendMessage(_tip, TTM_UPDATETIPTEXT, 0, ref info);
    }

    private unsafe void Dress(bool light)
    {
        // Windows 10 has a dark tooltip of its own. The one of Windows 11 is still square, so there the frame comes from the window manager.
        if (!Windows11) { Native.SetWindowTheme(_tip, light ? "Explorer" : "DarkMode_Explorer", null); return; }
        Native.SetWindowTheme(_tip, "", "");
        int corners = 3 /* small and round */, border = light ? 0xE0E0E0 : 0x404040;
        Native.DwmSetWindowAttribute(_tip, DWMWA_CORNERS, &corners, sizeof(int));
        Native.DwmSetWindowAttribute(_tip, DWMWA_BORDER, &border, sizeof(int));
    }

    private void Measure(uint dpi)
    {
        _dpi = dpi;
        int Px(double size) => (int)Math.Round(size * dpi / 96);
        var old = _font;
        _font = Native.CreateFont(-Px(12), 0, 0, 0, 400, 0, 0, 0, 1, 0, 0, 4 /* smooth, without coloured edges */, 0, Windows11 ? "Segoe UI Variable Text" : "Segoe UI");
        Native.SendMessage(_tip, WM_SETFONT, _font, 0);
        if (old != 0) Native.DeleteObject(old);
        Native.SendMessage(_tip, TTM_SETMAXTIPWIDTH, 0, Px(320));
        var margin = new Native.RECT { Left = Px(7), Top = Px(5), Right = Px(7), Bottom = Px(6) };
        Native.SendMessage(_tip, TTM_SETMARGIN, 0, ref margin);
    }

    /// <summary>A message from the tooltip: it is about to appear. True: it has its place already, see Hold.</summary>
    public bool Notify(nint l) => l != 0 && Marshal.ReadIntPtr(l) == _tip && Marshal.ReadInt32(l, nint.Size * 2) == TTN_SHOW;

    /// <summary>The window, its size and its timing are the tooltip's; the place is ours, and on Windows 11 the paint.</summary>
    private unsafe nint Handle(nint hwnd, uint msg, nint w, nint l)
    {
        switch (msg)
        {
            case WM_WINDOWPOSCHANGING: Hold((Native.WINDOWPOS*)l); break;
            case WM_ERASEBKGND when Windows11: return 1;
            case WM_PRINTCLIENT when Windows11: Paint(w); return 0;
            case WM_PAINT when Windows11:
                // Painted aside first, so the words never blink.
                nint screen = Native.BeginPaint(hwnd, out var paint), aside = Native.CreateCompatibleDC(screen);
                Native.GetClientRect(hwnd, out var all);
                nint sheet = Native.CreateCompatibleBitmap(screen, all.Width, all.Height), old = Native.SelectObject(aside, sheet);
                Paint(aside);
                Native.BitBlt(screen, 0, 0, all.Width, all.Height, aside, 0, 0, 0xCC0020 /* copy */);
                Native.SelectObject(aside, old);
                Native.DeleteObject(sheet);
                Native.DeleteDC(aside);
                Native.EndPaint(hwnd, ref paint);
                return 0;
        }
        return Native.CallWindowProc(_original, hwnd, msg, w, l);
    }

    private void Paint(nint dc)
    {
        const uint measure = 0x400, plain = 0x800 /* & as it is */, right = 0x2, rtl = 0x20000;
        if (!Native.GetClientRect(_tip, out var all)) return;
        bool light = _light == true;
        var ground = Native.CreateSolidBrush(light ? 0xF9F9F9u : 0x2C2C2Cu);
        Native.FillRect(dc, ref all, ground);
        Native.DeleteObject(ground);
        var old = Native.SelectObject(dc, _font);
        Native.SetBkMode(dc, 1);
        Native.SetTextColor(dc, light ? 0x1A1A1Au : 0xFFFFFFu);
        uint flags = plain | (_rtl ? right | rtl : 0);
        var size = new Native.RECT();
        Native.DrawText(dc, _text, -1, ref size, flags | measure);
        int side = (int)Math.Round(9 * _dpi / 96.0), top = Math.Max(0, (all.Height - size.Height) / 2);
        var place = new Native.RECT { Left = side, Top = top, Right = all.Width - side, Bottom = all.Height };
        Native.DrawText(dc, _text, -1, ref place, flags);
        Native.SelectObject(dc, old);
    }

    /// <summary>
    /// Centred over the speeds, a little away from the taskbar. With every new number the tooltip first jumps to the mouse,
    /// so each of its moves is turned into this one. While it shows it can grow, but does not shrink back and forth.
    /// </summary>
    private unsafe void Hold(Native.WINDOWPOS* to)
    {
        const uint hide = 0x80;
        if ((to->Flags & hide) != 0 || (to->Flags & (Native.SWP_NOMOVE | Native.SWP_NOSIZE)) == (Native.SWP_NOMOVE | Native.SWP_NOSIZE)) return;
        if (!Native.GetWindowRect(_tip, out var tip) || !Native.GetWindowRect(_owner, out var at) || !Native.GetWindowRect(_taskbar, out var bar)) return;
        var info = new Native.MONITORINFO { Size = Marshal.SizeOf<Native.MONITORINFO>() };
        if (!Native.GetMonitorInfo(Native.MonitorFromWindow(_taskbar, 2), ref info)) return;

        int width = tip.Width, height = tip.Height;
        if ((to->Flags & Native.SWP_NOSIZE) == 0)
        {
            if (Native.IsWindowVisible(_tip)) to->Width = Math.Max(to->Width, tip.Width);
            (width, height) = (to->Width, to->Height);
        }
        int gap = (int)(8 * _dpi / 96), x = (at.Left + at.Right - width) / 2, y = (at.Top + at.Bottom - height) / 2;
        var all = info.Monitor;
        if (bar.Width > bar.Height) y = bar.Top > (all.Top + all.Bottom) / 2 ? bar.Top - gap - height : bar.Bottom + gap;
        else x = bar.Left > (all.Left + all.Right) / 2 ? bar.Left - gap - width : bar.Right + gap;
        to->X = Math.Clamp(x, all.Left + gap, Math.Max(all.Left + gap, all.Right - gap - width));
        to->Y = Math.Clamp(y, all.Top + gap, Math.Max(all.Top + gap, all.Bottom - gap - height));
        to->Flags &= ~Native.SWP_NOMOVE;
    }

    public void Dispose()
    {
        Native.DestroyWindow(_tip);
        if (_font != 0) Native.DeleteObject(_font);
    }
}
