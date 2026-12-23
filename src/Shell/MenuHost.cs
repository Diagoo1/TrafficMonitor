using DevWinUI;
using Microsoft.UI.Windowing;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Controls.Primitives;
using TrafficMonitor.Core;
using Windows.Graphics;

namespace TrafficMonitor.Shell;

/// <summary>An invisible window that lets the app menu open at the mouse, outside any app window.</summary>
public sealed class MenuHost
{
    private readonly Window _window = new();
    private readonly Grid _root = new();
    private readonly nint _hwnd;
    private MenuFlyout? _open;

    public MenuHost()
    {
        _window.Content = _root;
        _window.AppWindow.HideFromSwitchers();
        _hwnd = WinRT.Interop.WindowNative.GetWindowHandle(_window);
        // Fully transparent; the menu itself is a separate window and stays visible.
        Native.SetWindowLongPtr(_hwnd, Native.GWL_EXSTYLE, Native.GetWindowLongPtr(_hwnd, Native.GWL_EXSTYLE) | (nint)(Native.WS_EX_LAYERED | Native.WS_EX_TOOLWINDOW));
        Native.SetLayeredWindowAttributes(_hwnd, 0, 0, Native.LWA_ALPHA);
        if (_window.AppWindow.Presenter is OverlappedPresenter p)
        {
            p.SetBorderAndTitleBar(false, false);
            p.IsResizable = false;
            p.IsAlwaysOnTop = true;
        }
        _window.Activated += (_, e) =>
        {
            if (e.WindowActivationState == WindowActivationState.Deactivated) _open?.Hide();
        };
    }

    public void ShowAtCursor(MenuFlyout menu, ElementTheme theme)
    {
        _open?.Hide();
        _open = menu;
        _root.RequestedTheme = theme;
        _root.FlowDirection = Loc.FlowDirection; // a menu takes its direction from the element it opens on
        Native.GetCursorPos(out var p);
        _window.AppWindow.MoveAndResize(new RectInt32(p.X, p.Y, 1, 1));
        _window.Activate();
        Native.SetForegroundWindow(_hwnd); // so that clicking elsewhere closes the menu

        menu.ShouldConstrainToRootBounds = false;
        menu.Closed += (_, _) =>
        {
            if (_open != menu) return;
            _open = null;
            _window.AppWindow?.Hide(); // null once the app is closing
        };
        void Show() => menu.ShowAt(_root, new FlyoutShowOptions { Position = default, Placement = FlyoutPlacementMode.TopEdgeAlignedLeft });
        if (_root.IsLoaded) Show();
        else _root.Loaded += OnLoaded;
        void OnLoaded(object s, RoutedEventArgs e) { _root.Loaded -= OnLoaded; Show(); }
    }

    public void Close() => _window.Close();
}
