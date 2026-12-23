using DevWinUI;
using Microsoft.UI.Xaml.Controls;
using TrafficMonitor.Core;

namespace TrafficMonitor.Controls;

/// <summary>DevWinUI's segmented toggle as a row of round tabs with a pill that slides to the chosen one.</summary>
public sealed partial class PillTabs : SegmentedToggle
{
    public PillTabs()
    {
        InitializeComponent();
        Accent.Share(this, "SegmentedToggle");
        // In a narrow window the tabs scroll; the chosen one is always in full view.
        SelectionChanged += (_, _) => (SelectedItem as Microsoft.UI.Xaml.UIElement)?.StartBringIntoView();
    }

    public void Add(string key, string glyph, object? tag = null) =>
        Items.Add(new SegmentedToggleItem { Content = Loc.T(key), Icon = new FontIconSource { Glyph = glyph, FontSize = 15 }, Tag = tag });
}
