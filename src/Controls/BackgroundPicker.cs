using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Automation;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Controls.Primitives;
using Microsoft.UI.Xaml.Media;
using TrafficMonitor.Core;

namespace TrafficMonitor.Controls;

/// <summary>The colour behind the pages, the menu and the widget: the one of Windows, a suggested one, or any other.</summary>
public sealed partial class BackgroundPicker : DropDownButton
{
    private static readonly string[] Colors = ["", "#000000", "#15171C", "#0E1A2B", "#0C2230", "#1B1530", "#2A1220", "#2B1512", "#2A2012", "#10241A", "#1C2A2E", "#26262B"];

    private readonly Models.SettingsData _settings;
    private readonly Action _edited;
    private readonly Border _swatch = new() { Width = 64, Height = 20, CornerRadius = new CornerRadius(5) };
    private readonly List<(Border Fill, FontIcon Tick, string Color)> _choices = [];
    private readonly ColorPicker _picker = new()
    {
        IsAlphaEnabled = false, IsColorChannelTextInputVisible = false, IsMoreButtonVisible = false, IsHexInputVisible = true,
        HorizontalAlignment = HorizontalAlignment.Center, Visibility = Visibility.Collapsed,
    };
    private bool _loading;

    public BackgroundPicker(Models.SettingsData settings, Action edited)
    {
        (_settings, _edited) = (settings, edited);
        Content = _swatch;
        var grid = new Grid { ColumnSpacing = 8, RowSpacing = 8 };
        for (int i = 0; i < 6; i++) grid.ColumnDefinitions.Add(new ColumnDefinition());
        for (int i = 0; i < Colors.Length; i++)
        {
            string color = Colors[i];
            if (i % 6 == 0) grid.RowDefinitions.Add(new RowDefinition { Height = new GridLength(44) });
            var tick = new FontIcon { Glyph = "\uE73E", FontSize = 15 };
            var fill = new Border { Child = tick, CornerRadius = new CornerRadius(12) };
            var button = Plain(fill);
            AutomationProperties.SetName(button, color.Length == 0 ? Loc.T("Window_ColorDefault") : $"{Loc.T("Accent_Color")} {i}");
            button.Click += (_, _) => Choose(color);
            Grid.SetRow(button, i / 6);
            Grid.SetColumn(button, i % 6);
            grid.Children.Add(button);
            _choices.Add((fill, tick, color));
        }
        var usual = new Button { Content = Loc.T("Window_ColorDefault"), CornerRadius = new CornerRadius(16), HorizontalAlignment = HorizontalAlignment.Stretch };
        usual.Click += (_, _) => Choose("");
        var own = new Button { Content = Loc.T("Accent_Own"), CornerRadius = new CornerRadius(16), HorizontalAlignment = HorizontalAlignment.Stretch };
        own.Click += (_, _) => _picker.Visibility = _picker.Visibility == Visibility.Visible ? Visibility.Collapsed : Visibility.Visible;
        _picker.ColorChanged += (_, e) =>
        {
            if (_loading) return;
            _settings.WindowColor = $"#{e.NewColor.R:X2}{e.NewColor.G:X2}{e.NewColor.B:X2}";
            Preview();
            _edited();
        };
        var panel = new StackPanel { Width = 336, Spacing = 12, Padding = new Thickness(4), Children = { grid, usual, own, _picker } };
        var flyout = new Flyout { Placement = FlyoutPlacementMode.BottomEdgeAlignedRight, Content = new ScrollViewer { Content = panel, MaxHeight = 620 } };
        flyout.Opening += (_, _) => { _picker.Visibility = Visibility.Collapsed; Show(); };
        Flyout = flyout;
        Loaded += (_, _) => Show();
        ActualThemeChanged += (_, _) => Preview();
    }

    private static Button Plain(FrameworkElement content) => new()
    {
        Content = content, Padding = new Thickness(0), CornerRadius = new CornerRadius(12),
        HorizontalAlignment = HorizontalAlignment.Stretch, VerticalAlignment = VerticalAlignment.Stretch,
        HorizontalContentAlignment = HorizontalAlignment.Stretch, VerticalContentAlignment = VerticalAlignment.Stretch,
    };

    private void Choose(string color)
    {
        _settings.WindowColor = color;
        Show();
        _edited();
    }

    public void Show()
    {
        _loading = true;
        _picker.Color = ColorText.Parse(_settings.WindowColor, Accent.Ground("", ActualTheme == ElementTheme.Light));
        _loading = false;
        Preview();
    }

    /// <summary>The samples stand out a little more than the colour they give, so that the dark ones can be told apart.</summary>
    private void Preview()
    {
        bool light = ActualTheme == ElementTheme.Light;
        _swatch.Background = Sample(_settings.WindowColor);
        foreach (var (fill, tick, color) in _choices)
        {
            fill.Background = Sample(color);
            tick.Visibility = color == _settings.WindowColor ? Visibility.Visible : Visibility.Collapsed;
        }
        SolidColorBrush Sample(string color) => new(Accent.Sample(color, light));
    }
}
