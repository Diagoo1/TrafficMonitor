using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Automation;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Media;
using TrafficMonitor.Core;
using Windows.Foundation;
using Windows.UI;

namespace TrafficMonitor.Controls;

/// <summary>A button with the accent in use; it opens a panel of suggested colours, gradients and a free choice.</summary>
public sealed partial class AccentPicker : DropDownButton
{
    private static readonly string[] Colors =
        ["#5CC8FF", "#3B82F6", "#6366F1", "#8B5CF6", "#D946EF", "#EC4899", "#F43F5E", "#FB923C", "#D4AF37", "#22C55E", "#14B8A6", "#94A3B8"];

    private static readonly (string Start, string End)[] Gradients =
        [("#5CCBEA", "#3B9EE5"), ("#22D3EE", "#4ADE80"), ("#5CC8FF", "#8B5CF6"), ("#8B5CF6", "#EC4899"), ("#F43F5E", "#FB923C"),
         ("#3B82F6", "#14B8A6"), ("#D4AF37", "#EF4444"), ("#6366F1", "#22D3EE"), ("#94A3B8", "#475569"), ("#EC4899", "#FBBF24"), ("#5EEAD4", "#6366F1")];

    private readonly Models.SettingsData _settings;
    private readonly Action _edited;
    private readonly Border _swatch = new() { Width = 64, Height = 20, CornerRadius = new CornerRadius(5) };
    private readonly List<(FontIcon Tick, string Start, string End)> _choices = [];
    private readonly ColorPicker _picker = new()
    {
        IsAlphaEnabled = false, IsColorChannelTextInputVisible = false, IsMoreButtonVisible = false, IsHexInputVisible = true,
        ColorSpectrumShape = ColorSpectrumShape.Box, HorizontalAlignment = HorizontalAlignment.Center,
    };
    private readonly ToggleSwitch _gradient = new() { OnContent = "", OffContent = "", MinWidth = 0, HorizontalAlignment = HorizontalAlignment.Right };
    private readonly PillTabs _ends = new() { HorizontalAlignment = HorizontalAlignment.Stretch };
    private bool _loading;

    /// <param name="settings">Where the choice is written; the page shows it to the user as a change that waits.</param>
    public AccentPicker(Models.SettingsData settings, Action edited)
    {
        (_settings, _edited) = (settings, edited);
        Content = _swatch;
        var panel = new StackPanel { Width = 336, Spacing = 12, Padding = new Thickness(4) };
        panel.Children.Add(Title("Accent_Suggested"));
        panel.Children.Add(Tiles(6, 40, 20, Colors.Select(c => (c, "")), "Accent_Color"));
        panel.Children.Add(Title("Accent_Gradients"));
        panel.Children.Add(Tiles(4, 40, 12, Gradients, "Accent_Gradient"));

        var own = new StackPanel { Spacing = 12, Visibility = Visibility.Collapsed };
        var twoColors = new Grid { Children = { new TextBlock { Text = Loc.T("Accent_TwoColors"), FontFamily = new FontFamily(Loc.FontFamily), VerticalAlignment = VerticalAlignment.Center }, _gradient } };
        AutomationProperties.SetName(_gradient, Loc.T("Accent_TwoColors"));
        _ends.Add("Accent_First", "\uE790");
        _ends.Add("Accent_Second", "\uE790");
        own.Children.Add(twoColors);
        own.Children.Add(_ends);
        own.Children.Add(_picker);
        var open = new Button { Content = Loc.T("Accent_Own"), CornerRadius = new CornerRadius(16), HorizontalAlignment = HorizontalAlignment.Stretch };
        open.Click += (_, _) => { own.Visibility = own.Visibility == Visibility.Visible ? Visibility.Collapsed : Visibility.Visible; };
        panel.Children.Add(open);
        panel.Children.Add(own);

        _gradient.Toggled += (_, _) =>
        {
            if (_loading) return;
            _settings.AccentColor2 = _gradient.IsOn ? Gradients.FirstOrDefault(g => g.Start == _settings.AccentColor, Gradients[1]).End : "";
            _ends.SelectedIndex = 0;
            Show();
            _edited();
        };
        _ends.SelectionChanged += (_, _) => { if (!_loading) Show(); };
        _picker.ColorChanged += (_, e) =>
        {
            if (_loading) return;
            var hex = Hex(e.NewColor);
            if (_gradient.IsOn && _ends.SelectedIndex == 1) _settings.AccentColor2 = hex; else _settings.AccentColor = hex;
            Preview();
            _edited();
        };

        var flyout = new Flyout
        {
            Placement = Microsoft.UI.Xaml.Controls.Primitives.FlyoutPlacementMode.BottomEdgeAlignedRight,
            Content = new ScrollViewer { Content = panel, MaxHeight = 620, VerticalScrollBarVisibility = ScrollBarVisibility.Auto },
        };
        flyout.Opening += (_, _) => { own.Visibility = Visibility.Collapsed; Show(); };
        Flyout = flyout;
        Show();
    }

    private static string Hex(Color c) => $"#{c.R:X2}{c.G:X2}{c.B:X2}";
    private static TextBlock Title(string key) => new() { Text = Loc.T(key), FontFamily = new FontFamily(Loc.FontFamily), FontWeight = Microsoft.UI.Text.FontWeights.SemiBold };

    public static Brush Fill(string start, string end)
    {
        var a = ColorText.Parse(start, Microsoft.UI.Colors.White);
        return new LinearGradientBrush
        {
            StartPoint = new Point(0, 0), EndPoint = new Point(1, 1),
            GradientStops = { new GradientStop { Color = a, Offset = 0 }, new GradientStop { Color = ColorText.Parse(end, a), Offset = 1 } },
        };
    }

    private Grid Tiles(int columns, double height, double radius, IEnumerable<(string Start, string End)> choices, string name)
    {
        var grid = new Grid { ColumnSpacing = 8, RowSpacing = 8 };
        for (int i = 0; i < columns; i++) grid.ColumnDefinitions.Add(new ColumnDefinition());
        int n = 0;
        foreach (var (start, end) in choices)
        {
            if (n % columns == 0) grid.RowDefinitions.Add(new RowDefinition { Height = new GridLength(height) });
            var fill = new Border { Background = Fill(start, end), CornerRadius = new CornerRadius(radius) };
            var tick = new FontIcon { Glyph = "\uE73E", FontSize = 15, Foreground = new SolidColorBrush(Windows.UI.Color.FromArgb(255, 11, 27, 38)) };
            fill.Child = tick;
            var button = new Button
            {
                Content = fill, Padding = new Thickness(0), BorderThickness = new Thickness(0), CornerRadius = new CornerRadius(radius),
                Background = new SolidColorBrush(Microsoft.UI.Colors.Transparent),
                HorizontalAlignment = columns == 6 ? HorizontalAlignment.Center : HorizontalAlignment.Stretch, VerticalAlignment = VerticalAlignment.Stretch,
                HorizontalContentAlignment = HorizontalAlignment.Stretch, VerticalContentAlignment = VerticalAlignment.Stretch,
            };
            if (columns == 6) button.Width = height; // a circle
            AutomationProperties.SetName(button, $"{Loc.T(name)} {n + 1}");
            button.Click += (_, _) => { (_settings.AccentColor, _settings.AccentColor2) = (start, end); Show(); _edited(); };
            Grid.SetRow(button, n / columns);
            Grid.SetColumn(button, n++ % columns);
            grid.Children.Add(button);
            _choices.Add((tick, start, end));
        }
        return grid;
    }

    public void Show()
    {
        _loading = true;
        _gradient.IsOn = _settings.AccentColor2.Length > 0;
        _ends.Visibility = _gradient.IsOn ? Visibility.Visible : Visibility.Collapsed;
        if (_ends.SelectedIndex < 0 || !_gradient.IsOn) _ends.SelectedIndex = 0;
        _picker.Color = ColorText.Parse(_ends.SelectedIndex == 1 ? _settings.AccentColor2 : _settings.AccentColor, Microsoft.UI.Colors.White);
        _loading = false;
        Preview();
    }

    private void Preview()
    {
        _swatch.Background = Fill(_settings.AccentColor, _settings.AccentColor2);
        foreach (var (tick, start, end) in _choices)
            tick.Visibility = start == _settings.AccentColor && end == _settings.AccentColor2 ? Visibility.Visible : Visibility.Collapsed;
    }
}
