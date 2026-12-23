using DevWinUI;
using Microsoft.UI.Windowing;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;
using TrafficMonitor.Controls;
using TrafficMonitor.Core;
using Windows.Graphics;

namespace TrafficMonitor.Shell;

/// <summary>
/// The notifications: in the corner of the screen, above every window, without taking the keyboard from the program in use.
/// Those of Windows itself cannot be used, as they do not work for a program with administrator rights.
/// </summary>
public sealed class Notices
{
    private const int CardWidth = 380, Edge = 14, Most = 4;
    private readonly Window _window = new();
    private readonly StackPanel _cards = new() { Spacing = 10, VerticalAlignment = VerticalAlignment.Bottom };
    private readonly nint _hwnd;

    public unsafe Notices()
    {
        _window.Content = new Grid { Children = { _cards } };
        _window.Title = Loc.T("AppName");
        _window.AppWindow.HideFromSwitchers();
        _hwnd = WinRT.Interop.WindowNative.GetWindowHandle(_window);
        if (_window.AppWindow.Presenter is OverlappedPresenter p)
        {
            p.SetBorderAndTitleBar(false, false);
            p.IsResizable = p.IsMaximizable = p.IsMinimizable = false;
            p.IsAlwaysOnTop = true;
        }
        // Clear, plain and without a frame: only the cards are seen.
        _window.SystemBackdrop = new TransparentBackdrop();
        int corner = 1, border = unchecked((int)0xFFFFFFFE);
        Native.DwmSetWindowAttribute(_hwnd, 33, &corner, sizeof(int));
        Native.DwmSetWindowAttribute(_hwnd, 34, &border, sizeof(int));
        const nint Frame = 0x00C40000, RaisedEdge = 0x00000301;
        Native.SetWindowLongPtr(_hwnd, Native.GWL_STYLE, Native.GetWindowLongPtr(_hwnd, Native.GWL_STYLE) & ~Frame);
        Native.SetWindowLongPtr(_hwnd, Native.GWL_EXSTYLE, Native.GetWindowLongPtr(_hwnd, Native.GWL_EXSTYLE) & ~RaisedEdge | (nint)(Native.WS_EX_TOOLWINDOW | Native.WS_EX_NOACTIVATE));
        const uint FrameChanged = 0x0020;
        Native.SetWindowPos(_hwnd, 0, 0, 0, 0, 0, FrameChanged | Native.SWP_NOMOVE | Native.SWP_NOZORDER | Native.SWP_NOSIZE | Native.SWP_NOACTIVATE);
        _cards.SizeChanged += (_, _) => Place();
    }

    public NoticeCard Show(string title, string message, GrowlCardSeverity severity, string? button = null, Action? action = null, bool stays = false)
    {
        _cards.RequestedTheme = App.Current.Theme;
        _cards.FlowDirection = Loc.FlowDirection;
        var card = new NoticeCard(title, message, severity, button, action, stays);
        card.Gone += gone =>
        {
            _cards.Children.Remove(gone);
            if (_cards.Children.Count == 0) _window.AppWindow?.Hide();
        };
        _cards.Children.Add(card);
        if (_cards.Children.Count > Most) _cards.Children.OfType<NoticeCard>().FirstOrDefault(c => !c.IsClosed && c != card)?.Close();
        Place();
        _window.AppWindow.Show(activateWindow: false);
        return card;
    }

    /// <summary>As high as the cards together, so that no unseen part of the window takes clicks.</summary>
    private void Place()
    {
        if (_cards.Children.Count == 0) return;
        var area = DisplayArea.Primary.WorkArea;
        _window.AppWindow.Move(new PointInt32(area.X + area.Width / 2, area.Y + area.Height / 2)); // first onto that screen, for its scale
        double scale = Native.GetDpiForWindow(_hwnd) / 96.0;
        _cards.Measure(new Windows.Foundation.Size(CardWidth, double.PositiveInfinity));
        int width = (int)(CardWidth * scale), height = Math.Min(area.Height, (int)Math.Ceiling(_cards.DesiredSize.Height * scale)), edge = (int)(Edge * scale);
        _window.AppWindow.MoveAndResize(new RectInt32(area.X + area.Width - width - edge, area.Y + area.Height - height - edge, width, height));
    }

    public void ApplyTheme(ElementTheme theme) => _cards.RequestedTheme = theme;
    public void Close() => _window.Close();
}
