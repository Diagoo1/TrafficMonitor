using DevWinUI;
using Microsoft.UI.Input;
using Microsoft.UI.Windowing;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Input;
using Microsoft.UI.Xaml.Media;
using TrafficMonitor.Core;
using TrafficMonitor.Models;
using Windows.Graphics;

namespace TrafficMonitor.Shell;

/// <summary>The small always-available window on the desktop.</summary>
public sealed partial class WidgetWindow : Window
{
    private readonly nint _hwnd;
    private bool _dragging, _resizing, _moved, _hiddenForFullscreen;
    private Native.POINT _dragStart;
    private PointInt32 _windowStart;
    private SizeInt32 _sizeStart;

    private static SettingsData Settings => App.Current.Settings;

    private int _fontSize = Settings.FontSize;

    public WidgetWindow()
    {
        InitializeComponent();
        _hwnd = WinRT.Interop.WindowNative.GetWindowHandle(this);
        Title = Loc.T("AppName");
        AppWindow.HideFromSwitchers();
        AppWindow.SetIcon(Path.Combine(AppContext.BaseDirectory, "Assets", "Icons", "icon.ico"));
        if (AppWindow.Presenter is OverlappedPresenter p)
        {
            p.SetBorderAndTitleBar(false, false);
            p.IsResizable = p.IsMaximizable = p.IsMinimizable = false;
        }
        Root.FlowDirection = Loc.FlowDirection;
        Grip.Mirrored = Loc.IsRtl;
        Place();

        App.Current.SampleReceived += OnSample;
        Closed += (_, _) => App.Current.SampleReceived -= OnSample;
        if (App.Current.LastSample is { } s) OnSample(s);
        AppWindow.Show(activateWindow: false);
    }

    private void Place()
    {
        double scale = Native.GetDpiForWindow(_hwnd) / 96.0 * Settings.FontSize / 10;
        var size = new SizeInt32((int)(296 * scale * Settings.WidgetWidth / 100), (int)(200 * scale * Settings.WidgetHeight / 100));
        var position = new PointInt32(Settings.WindowLeft, Settings.WindowTop);

        // Saved positions may be negative (a monitor to the left) or on a monitor that is gone.
        var area = DisplayArea.GetFromPoint(position, DisplayAreaFallback.Nearest).WorkArea;
        position.X = Math.Clamp(position.X, area.X, Math.Max(area.X, area.X + area.Width - size.Width));
        position.Y = Math.Clamp(position.Y, area.Y, Math.Max(area.Y, area.Y + area.Height - size.Height));
        AppWindow.MoveAndResize(new RectInt32(position.X, position.Y, size.Width, size.Height));
    }

    public void ApplySettings()
    {
        var s = Settings;
        if (AppWindow.Presenter is OverlappedPresenter p) p.IsAlwaysOnTop = s.AlwaysOnTop;

        // Click-through leaves no way to reach the widget's own menu, but the tray and main window still have the switch.
        uint style = (uint)Native.GetWindowLongPtr(_hwnd, Native.GWL_EXSTYLE) | Native.WS_EX_LAYERED | Native.WS_EX_TOOLWINDOW;
        style = s.MousePenetrate ? style | Native.WS_EX_TRANSPARENT : style & ~Native.WS_EX_TRANSPARENT;
        Native.SetWindowLongPtr(_hwnd, Native.GWL_EXSTYLE, (nint)style);
        Native.SetLayeredWindowAttributes(_hwnd, 0, (byte)Math.Round(s.WindowOpacity * 255), Native.LWA_ALPHA);

        // The window itself is clear, and the ground in it has the round corners: those of Windows leave bright dots on a window without a frame.
        if (SystemBackdrop is null)
        {
            SystemBackdrop = new TransparentBackdrop();
            unsafe
            {
                int corner = 1; // square, which also drops the frame and the shadow
                Native.DwmSetWindowAttribute(_hwnd, 33, &corner, sizeof(int));
                int border = unchecked((int)0xFFFFFFFE); // no frame
                Native.DwmSetWindowAttribute(_hwnd, 34, &border, sizeof(int));
            }
        }
        // Without its shadow the window would show the old raised edge of Windows, so it is made a plain surface.
        const int GWL_STYLE = -16;
        const nint Frame = 0x00C40000, RaisedEdge = 0x00000301; // caption and sizing border; dialog, window and client edge
        Native.SetWindowLongPtr(_hwnd, GWL_STYLE, Native.GetWindowLongPtr(_hwnd, GWL_STYLE) & ~Frame);
        Native.SetWindowLongPtr(_hwnd, Native.GWL_EXSTYLE, Native.GetWindowLongPtr(_hwnd, Native.GWL_EXSTYLE) & ~RaisedEdge);
        const uint FrameChanged = 0x0020, NoMove = 0x0002, NoZOrder = 0x0004;
        Native.SetWindowPos(_hwnd, 0, 0, 0, 0, 0, FrameChanged | NoMove | NoZOrder | Native.SWP_NOSIZE | Native.SWP_NOACTIVATE);
        Surface.Visibility = s.WindowBgTransparent || s.UseCustomColors ? Visibility.Collapsed : Visibility.Visible;
        Paint.Visibility = !s.WindowBgTransparent && s.UseCustomColors ? Visibility.Visible : Visibility.Collapsed;
        Paint.Background = new SolidColorBrush(ColorText.Parse(s.BackColorHex, Microsoft.UI.Colors.Black));

        if (_fontSize != s.FontSize) { _fontSize = s.FontSize; Place(); }
        var font = new FontFamily(s.UseCustomFont ? Fonts.Source(s.FontName) : Loc.FontFamily);
        var custom = s.UseCustomColors ? new SolidColorBrush(ColorText.Parse(s.TextColorHex, Microsoft.UI.Colors.White)) : null;
        foreach (var text in Texts(Root))
        {
            text.FontFamily = font;
            text.Tag ??= text.FontSize; // the designed size
            text.FontSize = (double)text.Tag * s.FontSize / 10;
            if (custom is null) text.ClearValue(TextBlock.ForegroundProperty);
            else text.Foreground = custom;
        }

        Grid.SetColumn(UploadRow, s.SwapUpDown ? 1 : 0);
        Grid.SetColumn(DownloadRow, s.SwapUpDown ? 0 : 1);
        if (!s.ShowToolTip) ToolTipService.SetToolTip(Root, null);
        if (App.Current.LastSample is { } sample) OnSample(sample);
    }

    private static IEnumerable<TextBlock> Texts(Panel panel) => panel.Children.SelectMany(child => child switch
    {
        TextBlock text => new[] { text },
        Panel inner => Texts(inner),
        _ => Enumerable.Empty<TextBlock>(),
    });

    public void ApplyTheme(ElementTheme theme) => Root.RequestedTheme = theme;

    private void OnSample(NetworkSample s)
    {
        UploadText.Text = Format.Speed(s.Upload, Settings);
        DownloadText.Text = Format.Speed(s.Download, Settings);
        TodayText.Text = Format.Size(s.TodayTotal);
        UpPart.Width = new GridLength(Math.Max(0.06, (double)s.TodayUpload / Math.Max(1, s.TodayTotal)), GridUnitType.Star);
        DownPart.Width = new GridLength(Math.Max(0.06, (double)s.TodayDownload / Math.Max(1, s.TodayTotal)), GridUnitType.Star);
        KindIcon.Glyph = s.IsConnected ? s.Kind.Glyph() : "\uF384";
        AdapterText.Text = s.IsConnected ? s.Adapter : Loc.T("Status_Disconnected");
        UploadChart.Values = App.Current.Recent.Select(r => r.Upload).ToArray();
        DownloadChart.Values = App.Current.Recent.Select(r => r.Download).ToArray();
        if (Settings.ShowToolTip) ToolTipService.SetToolTip(Root, App.TooltipText(s));
        HideForFullscreen();
    }

    private int Designed(int size) => (int)(size * Native.GetDpiForWindow(_hwnd) / 96.0 * Settings.FontSize / 10);

    private void HideForFullscreen()
    {
        const int busy = 2, direct3D = 3, presentation = 4;
        bool hide = Settings.HideMainWindowFullscreen &&
            Native.SHQueryUserNotificationState(out int state) == 0 && state is busy or direct3D or presentation;
        if (!Settings.HideMainWindowFullscreen) hide = false;
        if (hide == _hiddenForFullscreen) return;
        _hiddenForFullscreen = hide;
        if (hide) AppWindow.Hide();
        else AppWindow.Show(activateWindow: false);
    }

    private void Root_PointerPressed(object sender, PointerRoutedEventArgs e)
    {
        if (Settings.LockWindowPos || !e.GetCurrentPoint(Root).Properties.IsLeftButtonPressed) return;
        _dragging = Root.CapturePointer(e.Pointer);
        _moved = false;
        Native.GetCursorPos(out _dragStart);
        _windowStart = AppWindow.Position;
        _sizeStart = AppWindow.Size;
        _resizing = ReferenceEquals(e.OriginalSource, Grip);
    }

    private void Root_PointerMoved(object sender, PointerRoutedEventArgs e)
    {
        if (!_dragging) return;
        Native.GetCursorPos(out var now);
        int dx = now.X - _dragStart.X, dy = now.Y - _dragStart.Y;
        if (!_moved && Math.Abs(dx) + Math.Abs(dy) < 4) return;
        _moved = true;
        if (!_resizing) { AppWindow.Move(new PointInt32(_windowStart.X + dx, _windowStart.Y + dy)); return; }
        // The corner under the mouse is the left one when the text runs from the right.
        var (width, height) = (Math.Clamp(_sizeStart.Width + (Loc.IsRtl ? -dx : dx), Designed(296) * 80 / 100, Designed(296) * 250 / 100), Math.Clamp(_sizeStart.Height + dy, Designed(200) * 90 / 100, Designed(200) * 250 / 100));
        AppWindow.MoveAndResize(new RectInt32(Loc.IsRtl ? _windowStart.X + _sizeStart.Width - width : _windowStart.X, _windowStart.Y, width, height));
    }

    private void Root_PointerReleased(object sender, PointerRoutedEventArgs e)
    {
        if (!_dragging) return;
        _dragging = false;
        Root.ReleasePointerCapture(e.Pointer);
        if (!_moved) return;
        if (_resizing) (Settings.WidgetWidth, Settings.WidgetHeight) = (100 * AppWindow.Size.Width / Designed(296), 100 * AppWindow.Size.Height / Designed(200));
        (Settings.WindowLeft, Settings.WindowTop) = (AppWindow.Position.X, AppWindow.Position.Y);
        Services.RegistrySettingsService.Save(Settings);
    }

    private void Root_DoubleTapped(object sender, DoubleTappedRoutedEventArgs e) => App.Current.RunAction(Settings.DoubleClickAction);
    private void Root_RightTapped(object sender, RightTappedRoutedEventArgs e) => App.Current.BuildMenu().ShowAt(Root, e.GetPosition(Root));
    private void Menu_Click(object sender, RoutedEventArgs e) => App.Current.BuildMenu().ShowAt(MenuButton);
    private void Close_Click(object sender, RoutedEventArgs e) => App.Current.ToggleWidget();
}
