using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls.Primitives;
using Microsoft.UI.Xaml.Media;

namespace TrafficMonitor.Core;

/// <summary>Makes a scroll bar open without the delay that is fixed inside the Windows template. Set by the style in App.xaml, so it covers every bar.</summary>
public sealed partial class QuickBar : DependencyObject
{
    public static readonly DependencyProperty OnProperty = DependencyProperty.RegisterAttached("On", typeof(bool), typeof(QuickBar), new PropertyMetadata(false, (d, _) =>
    {
        if (d is ScrollBar bar) bar.Loaded += (_, _) => Hurry(bar);
    }));

    public static bool GetOn(DependencyObject bar) => (bool)bar.GetValue(OnProperty);
    public static void SetOn(DependencyObject bar, bool value) => bar.SetValue(OnProperty, value);

    private static void Hurry(ScrollBar bar)
    {
        bar.ApplyTemplate();
        if (VisualTreeHelper.GetChildrenCount(bar) == 0 || VisualTreeHelper.GetChild(bar, 0) is not FrameworkElement root) return;
        foreach (var state in VisualStateManager.GetVisualStateGroups(root).SelectMany(g => g.States))
            if (state.Name.StartsWith("Expanded", StringComparison.Ordinal) && state.Storyboard is { } story)
                foreach (var part in story.Children) part.BeginTime = TimeSpan.Zero;
    }
}
