using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Automation;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Media;
using TrafficMonitor.Core;

namespace TrafficMonitor.Controls;

/// <summary>A button with the arrows in use; it opens the other shapes.</summary>
public sealed partial class ArrowPicker : DropDownButton
{
    /// <summary>Marks the shape in the settings it was given.</summary>
    public Action Show { get; }

    public ArrowPicker(Models.SettingsData settings, Action edited)
    {
        var grid = new Grid { ColumnSpacing = 8, RowSpacing = 8, Padding = new Thickness(4) };
        var tiles = new List<Button>();
        for (int i = 0; i < Arrows.Count; i++)
        {
            int style = i;
            if (i < 4) grid.ColumnDefinitions.Add(new ColumnDefinition { Width = new GridLength(92) });
            if (i % 4 == 0) grid.RowDefinitions.Add(new RowDefinition { Height = new GridLength(60) });
            var tile = new Button
            {
                Content = Pair(i, 28), CornerRadius = new CornerRadius(12), BorderThickness = new Thickness(0), Padding = new Thickness(0),
                HorizontalAlignment = HorizontalAlignment.Stretch, VerticalAlignment = VerticalAlignment.Stretch,
            };
            AutomationProperties.SetName(tile, $"{Loc.T("Settings_Arrows")} {i + 1}");
            tile.Click += (_, _) => { settings.ArrowStyle = style; Mark(); edited(); };
            Grid.SetColumn(tile, i % 4);
            Grid.SetRow(tile, i / 4);
            grid.Children.Add(tile);
            tiles.Add(tile);
        }
        Flyout = new Flyout { Content = grid, Placement = Microsoft.UI.Xaml.Controls.Primitives.FlyoutPlacementMode.BottomEdgeAlignedRight };
        Show = Mark;
        Mark();
        ActualThemeChanged += (_, _) => Mark();

        void Mark()
        {
            Content = Pair(settings.ArrowStyle, 24);
            for (int i = 0; i < tiles.Count; i++)
                if (i == settings.ArrowStyle) tiles[i].Background = Chosen();
                else tiles[i].ClearValue(BackgroundProperty);
        }
    }

    private Brush Chosen() => (Brush)Accent.Brushes(ActualTheme == ElementTheme.Light)["BrandSoftBrush"];

    public static StackPanel Pair(int? style, double size) => new()
    {
        Orientation = Orientation.Horizontal, Spacing = 6, FlowDirection = FlowDirection.LeftToRight,
        Children = { new SpeedIcon(style) { IsUpload = true, Width = size, Height = size }, new SpeedIcon(style) { Width = size, Height = size } },
    };
}
