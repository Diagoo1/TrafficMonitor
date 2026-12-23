using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Drawing.Text;
using System.Runtime.InteropServices;
using Microsoft.Win32;
using TrafficMonitor.Core;
using TrafficMonitor.Models;

namespace TrafficMonitor.Shell;

/// <summary>
/// The speeds inside the Windows taskbar. A plain layered Win32 window that is a child of the taskbar.
/// It has its own thread because a child window shares input with its parent: if it lived on the UI
/// thread, any pause in the app would freeze the whole taskbar.
/// </summary>
public sealed unsafe class TaskbarWidget : IDisposable
{
    private const uint WM_REFRESH = Native.WM_USER + 1;
    private const int TimerMs = 500;

    private readonly SettingsData _settings;
    private readonly string _className = AppPaths.Name + ".Taskbar." + Guid.NewGuid().ToString("N");
    private readonly Native.WndProc _proc;
    private readonly Thread _thread;
    private readonly ManualResetEventSlim _started = new();

    private uint _threadId;
    private volatile bool _closing;
    private volatile NetworkSample? _sample;
    private nint _hwnd, _taskbar, _tooltip;
    private string _tooltipText = "";
    private (string, string, int, int, bool, bool, bool, string) _drawn;

    public event Action? MenuRequested;
    public event Action? DoubleClicked;

    public TaskbarWidget(SettingsData settings, NetworkSample? sample)
    {
        _settings = settings;
        _sample = sample;
        _proc = Handle;
        _thread = new Thread(Run) { IsBackground = true, Name = "Taskbar widget" };
        _thread.SetApartmentState(ApartmentState.STA);
        _thread.Start();
        _started.Wait();
    }

    public void Update(NetworkSample sample) { _sample = sample; Refresh(); }
    public void Refresh() => Native.PostThreadMessage(_threadId, WM_REFRESH, 0, 0);

    private void Run()
    {
        _threadId = Native.GetCurrentThreadId();
        var cls = new Native.WNDCLASSEX
        {
            Size = Marshal.SizeOf<Native.WNDCLASSEX>(), Style = 8 /* double clicks */, ClassName = _className,
            Instance = Native.GetModuleHandle(null), Cursor = Native.LoadCursor(0, 32512),
            WndProc = Marshal.GetFunctionPointerForDelegate(_proc),
        };
        Native.RegisterClassEx(ref cls);
        Native.SetTimer(0, 0, TimerMs, 0);
        Tick();
        _started.Set();

        while (!_closing && Native.GetMessage(out var msg, 0, 0, 0) > 0)
        {
            if (msg.Hwnd == 0 && msg.Message is WM_REFRESH or Native.WM_TIMER) Tick();
            else { Native.TranslateMessage(ref msg); Native.DispatchMessage(ref msg); }
        }
        if (_tooltip != 0) Native.DestroyWindow(_tooltip);
        if (_hwnd != 0) Native.DestroyWindow(_hwnd);
    }

    private void Tick()
    {
        try
        {
            // When Explorer restarts, Windows destroys our window with the old taskbar. Join the new one.
            if (_hwnd == 0 || !Native.IsWindow(_hwnd) || !Native.IsWindow(_taskbar)) Attach();
            if (_hwnd != 0) Draw();
        }
        catch (Exception ex) { Log.Error("Taskbar widget", ex); }
    }

    private void Attach()
    {
        _hwnd = _tooltip = 0;
        _drawn = default;
        _taskbar = Native.FindWindow("Shell_TrayWnd", null);
        if (_taskbar == 0) return;
        _hwnd = Native.CreateWindowEx(Native.WS_EX_LAYERED | Native.WS_EX_TOOLWINDOW | Native.WS_EX_NOACTIVATE,
            _className, "Traffic Monitor", Native.WS_CHILD | Native.WS_VISIBLE, 0, 0, 10, 10, _taskbar, 0, Native.GetModuleHandle(null), 0);
        if (_hwnd == 0)
        {
            Log.Info($"Taskbar widget: CreateWindowEx failed, error {Marshal.GetLastWin32Error()}");
            return;
        }
        CreateTooltip();
    }

    private void Draw()
    {
        if (!Native.GetWindowRect(_taskbar, out var bar) || bar.Width == 0 || bar.Height == 0) return;
        float scale = Native.GetDpiForWindow(_taskbar) / 96f;
        var s = _settings;
        var sample = _sample;

        string up = Format.TaskbarSpeed(sample?.Upload ?? 0, s), down = Format.TaskbarSpeed(sample?.Download ?? 0, s);
        var (first, second) = s.TaskbarSwapUpDown ? (down, up) : (up, down);

        bool horizontal = bar.Width > bar.Height;
        bool light = SystemUsesLightTheme();
        using var font = new Font("Segoe UI Semibold", 11.5f * scale, GraphicsUnit.Pixel);

        int height = Math.Min((int)(34 * scale), (horizontal ? bar.Height : 40) - 2);
        // Sized for the widest value, so the widget does not jump around as speeds change.
        int width;
        using (var screen = Graphics.FromHwnd(0))
        {
            string widest = (s.TaskbarShortMode ? "888" : s.DigitsNumber == 5 ? "888.88" : "888.8")
                + (s.TaskbarSeparateValueUnit ? " " : "") + (s.TaskbarShortMode ? "M" : s.UnitByte ? "MB/s" : "Mbps");
            width = (int)Math.Ceiling(screen.MeasureString(widest, font, int.MaxValue, StringFormat.GenericTypographic).Width + (s.TaskbarShowArrows ? 26 : 10) * scale);
        }
        if (!horizontal) width = Math.Min(width, bar.Width);

        var (x, y) = Position(bar, width, height, scale, horizontal);
        UpdateTooltipText(sample);

        var state = (first, second, width, height, light, s.TaskbarShowArrows, s.TaskbarSwapUpDown, $"{s.AccentColor}{s.AccentColor2}{s.ArrowStyle}");
        if (state != _drawn)
        {
            Paint(first, second, width, height, scale, font, light);
            _drawn = state;
        }
        Native.GetWindowRect(_hwnd, out var now);
        if (now.Left - bar.Left != x || now.Top - bar.Top != y)
            Native.SetWindowPos(_hwnd, 0, x, y, 0, 0, Native.SWP_NOSIZE | Native.SWP_NOACTIVATE);
    }

    private (int X, int Y) Position(Native.RECT bar, int width, int height, float scale, bool horizontal)
    {
        int offsetX = (int)(_settings.TaskbarOffsetX * scale), offsetY = (int)(_settings.TaskbarOffsetY * scale);
        var tray = Native.FindWindowEx(_taskbar, 0, "TrayNotifyWnd", null);
        bool hasTray = tray != 0 && Native.GetWindowRect(tray, out var t) && t.Width > 0;
        Native.GetWindowRect(tray, out var trayRect);

        int x, y;
        if (horizontal)
        {
            // The left edge is only free on Windows 11 with centred icons, and only while there are few enough
            // of them: a full taskbar pushes the Start button into the corner. Then the right side is used.
            int leftX = (int)((Advanced("TaskbarDa", 1) == 1 ? 160 : 8) * scale); // step past the Widgets button
            var start = Native.FindWindowEx(_taskbar, 0, "Start", null);
            bool left = _settings.TaskbarOnLeft && Environment.OSVersion.Version.Build >= 22000 &&
                start != 0 && Native.GetWindowRect(start, out var s) && s.Left - bar.Left >= leftX + width;
            if (left) x = leftX;
            else x = (hasTray ? trayRect.Left - bar.Left : bar.Width - (int)(90 * scale)) - width - (int)(4 * scale);
            y = (bar.Height - height) / 2;
        }
        else
        {
            x = (bar.Width - width) / 2;
            y = (hasTray ? trayRect.Top - bar.Top : bar.Height) - height - (int)(4 * scale);
        }
        return (Math.Clamp(x + offsetX, 0, Math.Max(0, bar.Width - width)),
                Math.Clamp(y + offsetY, 0, Math.Max(0, bar.Height - height)));
    }

    private void Paint(string first, string second, int width, int height, float scale, Font font, bool light)
    {
        var header = new Native.BITMAPINFOHEADER
        {
            Size = sizeof(Native.BITMAPINFOHEADER), Width = width, Height = -height, Planes = 1, BitCount = 32,
        };
        nint dc = Native.CreateCompatibleDC(0);
        nint dib = Native.CreateDIBSection(dc, &header, 0, out var bits, 0, 0);
        nint old = Native.SelectObject(dc, dib);
        try
        {
            using (var bitmap = new Bitmap(width, height, width * 4, PixelFormat.Format32bppPArgb, bits))
            using (var g = Graphics.FromImage(bitmap))
            using (var brush = new SolidBrush(light ? Color.FromArgb(255, 26, 26, 26) : Color.White))
            using (var format = new StringFormat(StringFormat.GenericTypographic) { LineAlignment = StringAlignment.Center, FormatFlags = StringFormatFlags.NoWrap })
            {
                g.Clear(Color.FromArgb(1, 0, 0, 0)); // almost invisible, but it still receives the mouse
                g.TextRenderingHint = TextRenderingHint.AntiAliasGridFit;
                float pad = 5 * scale, half = height / 2f;
                if (_settings.TaskbarShowArrows)
                {
                    g.SmoothingMode = SmoothingMode.AntiAlias;
                    DrawArrow(g, pad + 5 * scale, half / 2, scale, up: !_settings.TaskbarSwapUpDown, light, _settings.ArrowStyle);
                    DrawArrow(g, pad + 5 * scale, half * 1.5f, scale, up: _settings.TaskbarSwapUpDown, light, _settings.ArrowStyle);
                    pad += 16 * scale;
                }
                g.DrawString(first, font, brush, new RectangleF(pad, 0, width - pad, half), format);
                g.DrawString(second, font, brush, new RectangleF(pad, half, width - pad, half), format);
            }
            var size = new Native.SIZE { Width = width, Height = height };
            var origin = new Native.POINT();
            var blend = new Native.BLENDFUNCTION { Alpha = 255, Format = 1 };
            if (!Native.UpdateLayeredWindow(_hwnd, 0, null, &size, dc, &origin, 0, &blend, 2))
                Log.Info("Taskbar widget: UpdateLayeredWindow failed");
        }
        finally
        {
            Native.SelectObject(dc, old);
            Native.DeleteObject(dib);
            Native.DeleteDC(dc);
        }
    }

    private static void DrawArrow(Graphics g, float x, float y, float scale, bool up, bool light, int style)
    {
        var c = up ? Accent.Upload(light) : Accent.Download(light);
        var color = Color.FromArgb(c.R, c.G, c.B);
        float k = 0.68f * scale; // from the 30-unit grid of the shapes
        foreach (var line in Controls.Arrows.Get(style, up))
        {
            var shade = line.Soft ? Color.FromArgb(120, color) : color;
            using var pen = new Pen(shade, 1.7f * scale) { StartCap = LineCap.Round, EndCap = LineCap.Round, LineJoin = LineJoin.Round };
            using var brush = new SolidBrush(shade);
            var points = line.Points.Select(p => new PointF(x + (p.X - 15) * k, y + (p.Y - 15) * k)).ToArray();
            if (line.Solid) g.FillPolygon(brush, points);
            else g.DrawLines(pen, points);
        }
    }

    // ---------- tooltip ----------
    private const uint TTM_SETMAXTIPWIDTH = 0x418, TTM_ADDTOOL = 0x432, TTM_UPDATETIPTEXT = 0x439, TTM_ACTIVATE = 0x401;

    private Native.TOOLINFO ToolInfo(string text) => new()
    {
        Size = Marshal.SizeOf<Native.TOOLINFO>(), Flags = 0x1 | 0x10 /* whole window, subclass */, Hwnd = _hwnd, Id = _hwnd, Text = text,
    };

    private void CreateTooltip()
    {
        _tooltip = Native.CreateWindowEx(Native.WS_EX_TOPMOST, "tooltips_class32", null, Native.WS_POPUP | 0x3, 0, 0, 0, 0, _hwnd, 0, 0, 0);
        _tooltipText = " ";
        var info = ToolInfo(_tooltipText);
        Native.SendMessage(_tooltip, TTM_ADDTOOL, 0, ref info);
        Native.SendMessage(_tooltip, TTM_SETMAXTIPWIDTH, 0, 400);
    }

    private void UpdateTooltipText(NetworkSample? sample)
    {
        Native.SendMessage(_tooltip, TTM_ACTIVATE, _settings.TaskbarShowToolTip && sample is not null ? 1 : 0, 0);
        if (sample is null) return;
        var text = App.TooltipText(sample);
        if (text == _tooltipText) return;
        _tooltipText = text;
        var info = ToolInfo(text);
        Native.SendMessage(_tooltip, TTM_UPDATETIPTEXT, 0, ref info);
    }

    private nint Handle(nint hwnd, uint msg, nint w, nint l)
    {
        switch (msg)
        {
            case Native.WM_MOUSEACTIVATE: return 3; // never take focus from the user's window
            case Native.WM_RBUTTONUP: MenuRequested?.Invoke(); return 0;
            case Native.WM_LBUTTONDBLCLK: DoubleClicked?.Invoke(); return 0;
        }
        return Native.DefWindowProc(hwnd, msg, w, l);
    }

    private static bool SystemUsesLightTheme() => Read(@"Software\Microsoft\Windows\CurrentVersion\Themes\Personalize", "SystemUsesLightTheme", 0) == 1;
    private static int Advanced(string name, int fallback) => Read(@"Software\Microsoft\Windows\CurrentVersion\Explorer\Advanced", name, fallback);

    private static int Read(string path, string name, int fallback)
    {
        using var key = Registry.CurrentUser.OpenSubKey(path);
        return key?.GetValue(name) as int? ?? fallback;
    }

    public void Dispose()
    {
        _closing = true;
        Refresh();
        _thread.Join(2000);
    }
}
