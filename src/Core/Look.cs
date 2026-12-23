using DevWinUI;
using Microsoft.UI.Windowing;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Controls.Primitives;
using Microsoft.UI.Xaml.Input;
using Microsoft.UI.Xaml.Media;

namespace TrafficMonitor.Core;

/// <summary>Repairs to finished controls that no style or resource reaches.</summary>
public static class Look
{
    public static IEnumerable<T> All<T>(DependencyObject parent) where T : DependencyObject
    {
        for (int i = 0; i < VisualTreeHelper.GetChildrenCount(parent); i++)
        {
            var child = VisualTreeHelper.GetChild(parent, i);
            if (child is T found) yield return found;
            foreach (var inner in All<T>(child)) yield return inner;
        }
    }

    /// <summary>Texts inside library controls that are fixed to the Windows font.</summary>
    public static void OwnFont(FrameworkElement control) => control.Loaded += (_, _) =>
    {
        foreach (var text in All<TextBlock>(control))
            if (!text.FontFamily.Source.Contains("Icons") && !text.FontFamily.Source.Contains("Symbol")) text.FontFamily = new FontFamily(Loc.FontFamily);
    };

    /// <summary>The window can be taken and moved by every free place in this part, not only by its title bar.
    /// A press stays a press: whatever answers to the mouse keeps it, and only a real movement moves the window.</summary>
    public static void MovesWindow(UIElement part)
    {
        const int Slack = 6; // pixels the mouse may tremble during a click
        Native.POINT start = default;
        Windows.Graphics.PointInt32 origin = default;
        AppWindow? window = null;
        bool pressed = false, moving = false;

        part.PointerPressed += (_, e) => // not raised for a press that a control has already answered to
        {
            pressed = moving = false;
            if (e.Pointer.PointerDeviceType != Microsoft.UI.Input.PointerDeviceType.Mouse || !e.GetCurrentPoint(part).Properties.IsLeftButtonPressed || !IsFree(e.OriginalSource as DependencyObject, part)) return;
            window = AppWindow.GetFromWindowId(part.XamlRoot.ContentIslandEnvironment.AppWindowId);
            if (window.Presenter is OverlappedPresenter { State: OverlappedPresenterState.Maximized }) return;
            Native.GetCursorPos(out start);
            origin = window.Position;
            pressed = true;
        };
        part.PointerMoved += (_, e) =>
        {
            if (!pressed) return;
            if (!e.GetCurrentPoint(part).Properties.IsLeftButtonPressed) { End(e); return; }
            Native.GetCursorPos(out var now);
            int dx = now.X - start.X, dy = now.Y - start.Y;
            if (!moving && Math.Max(Math.Abs(dx), Math.Abs(dy)) < Slack) return;
            if (!moving && !part.CapturePointer(e.Pointer)) { pressed = false; return; }
            moving = true;
            window!.Move(new(origin.X + dx, origin.Y + dy));
        };
        part.PointerReleased += (_, e) => End(e);
        part.PointerCaptureLost += (_, _) => pressed = moving = false;

        void End(PointerRoutedEventArgs e)
        {
            bool held = moving;
            pressed = moving = false;
            if (held) part.ReleasePointerCapture(e.Pointer);
        }
    }

    private static bool IsFree(DependencyObject? at, UIElement part)
    {
        for (; at is not null && at != part; at = VisualTreeHelper.GetParent(at))
            if (at is ButtonBase { IsEnabled: true } or NavigationViewItem or SelectorItem or ScrollBar or Thumb or Slider
                or Microsoft.UI.Xaml.Controls.TextBox or ComboBox or ToggleSwitch or ColorPicker or TextBlock { IsTextSelectionEnabled: true }) return false;
        return true;
    }

    /// <summary>Windows gives the main button of a dialog its own style back when the dialog opens; the shape stays ours.</summary>
    public static ContentDialog Capsules(ContentDialog dialog)
    {
        void Round() { foreach (var button in All<Button>(dialog)) button.CornerRadius = new CornerRadius(16); }
        dialog.Loaded += (_, _) => Round();
        dialog.Opened += (_, _) => Round();
        return dialog;
    }

    /// <summary>The arrow of a drop-down hops and changes colour under the mouse; the still one is used instead.</summary>
    public static void StillArrow(FrameworkElement control)
    {
        if (control is DropDownButton button) button.CornerRadius = new CornerRadius(8); // like the lists; capsules are for what acts
        // Brushes of its own: a shared one of Windows takes the colour of the theme it is put into, and texts elsewhere would keep it.
        foreach (var (theme, color) in ((string, Windows.UI.Color)[])[("Light", Windows.UI.Color.FromArgb(0x9E, 0, 0, 0)), ("Dark", Windows.UI.Color.FromArgb(0xC5, 255, 255, 255))])
        {
            var usual = new Microsoft.UI.Xaml.Media.SolidColorBrush(color);
            control.Resources.ThemeDictionaries[theme] = new ResourceDictionary
            {
                ["DropDownButtonForegroundSecondaryPointerOver"] = usual, ["DropDownButtonForegroundSecondaryPressed"] = usual,
            };
        }
        control.Loaded += (_, _) => { foreach (var icon in All<AnimatedIcon>(control)) icon.Source = null; };
    }

    // Time runs from left to right in every language. Turning the direction of a chart back does that too, but in a
    // right-to-left window Windows then leaves the drawing where it was when the width changes; a mirror follows the width.
    public static readonly DependencyProperty RunsForwardProperty = DependencyProperty.RegisterAttached("RunsForward", typeof(bool), typeof(Look),
        new PropertyMetadata(false, (d, _) =>
        {
            if (Loc.FlowDirection != FlowDirection.RightToLeft || d is not FrameworkElement chart) return;
            chart.RenderTransformOrigin = new Windows.Foundation.Point(0.5, 0.5);
            chart.RenderTransform = new Microsoft.UI.Xaml.Media.ScaleTransform { ScaleX = -1 };
        }));
    public static bool GetRunsForward(DependencyObject d) => (bool)d.GetValue(RunsForwardProperty);
    public static void SetRunsForward(DependencyObject d, bool value) => d.SetValue(RunsForwardProperty, value);
}
