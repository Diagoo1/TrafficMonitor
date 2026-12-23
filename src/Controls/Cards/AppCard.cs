using Microsoft.UI.Text;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Automation;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Markup;
using Microsoft.UI.Xaml.Media;

namespace TrafficMonitor.Controls;

/// <summary>
/// One setting: icon, title, description, and the control on the other side. It looks like the settings card of the
/// library but is only a few elements, so a page with dozens of them opens at once.
/// </summary>
[ContentProperty(Name = nameof(Inner))]
public sealed partial class AppCard : UserControl
{
    private const double Narrow = 440; // below this the control goes under the text
    private readonly Grid _ground = new() { Style = (Style)Application.Current.Resources["Card"], Padding = new Thickness(0), MinHeight = 68 };
    private readonly Grid _line = new() { Padding = new Thickness(16, 14, 16, 14), ColumnSpacing = 16 };
    private readonly StackPanel _texts = new() { VerticalAlignment = VerticalAlignment.Center };
    private readonly TextBlock _title = TitleText(""), _description;
    private FrameworkElement? _icon, _inner;

    /// <summary>Only for a card that can be pressed as a whole.</summary>
    public event RoutedEventHandler? Click;

    public AppCard()
    {
        _description = new TextBlock { Style = (Style)Application.Current.Resources["Muted"], TextWrapping = TextWrapping.Wrap, Visibility = Visibility.Collapsed };
        _texts.Children.Add(_title);
        _texts.Children.Add(_description);
        foreach (var width in (GridLength[])[GridLength.Auto, new GridLength(1, GridUnitType.Star), GridLength.Auto]) _line.ColumnDefinitions.Add(new ColumnDefinition { Width = width });
        _line.RowDefinitions.Add(new RowDefinition());
        _line.RowDefinitions.Add(new RowDefinition { Height = GridLength.Auto });
        Grid.SetColumn(_texts, 1);
        _line.Children.Add(_texts);
        _ground.Children.Add(_line);
        Content = _ground;
        SizeChanged += (_, _) => Place();
        IsEnabledChanged += (_, _) => _texts.Opacity = IsEnabled ? 1 : 0.45;
    }

    public string Title { get => _title.Text; set { _title.Text = value; AutomationProperties.SetName(this, value); } }

    public string Description
    {
        get => _description.Text;
        set { _description.Text = value; _description.Visibility = value.Length > 0 ? Visibility.Visible : Visibility.Collapsed; _title.Margin = new Thickness(0, 0, 0, value.Length > 0 ? 3 : 0); }
    }

    public FrameworkElement? HeaderIcon
    {
        get => _icon;
        set { Put(ref _icon, value, 0); if (value is FontIcon icon) (icon.FontSize, icon.Width, icon.Margin) = (20, 20, new Thickness(4, 0, 4, 0)); }
    }

    public FrameworkElement? Inner
    {
        get => _inner;
        set
        {
            Put(ref _inner, value, 2);
            if (value is not null) value.HorizontalAlignment = HorizontalAlignment.Right;
            // "On" and "Off" would come from Windows in its own language, not the app's.
            if (value is ToggleSwitch toggle) (toggle.OnContent, toggle.OffContent, toggle.MinWidth) = ("", "", 0);
        }
    }

    public bool IsClickEnabled
    {
        get => _ground.Children[0] is Button;
        set
        {
            if (value == IsClickEnabled) return;
            _ground.Children.Clear();
            if (!value) { _ground.Children.Add(_line); return; }
            var button = new Button
            {
                Content = _line, Padding = new Thickness(0), BorderThickness = new Thickness(0), CornerRadius = new CornerRadius(12), Background = new SolidColorBrush(Microsoft.UI.Colors.Transparent),
                HorizontalAlignment = HorizontalAlignment.Stretch, VerticalAlignment = VerticalAlignment.Stretch, HorizontalContentAlignment = HorizontalAlignment.Stretch,
            };
            AutomationProperties.SetName(button, Title);
            button.Click += (s, e) => Click?.Invoke(this, e);
            _ground.Children.Add(button);
            Inner = new FontIcon { Glyph = Core.Loc.FlowDirection == FlowDirection.RightToLeft ? "\uE76B" : "\uE76C", FontSize = 13 };
        }
    }

    /// <summary>Shows the card that was looked for.</summary>
    public void Glow(bool on)
    {
        if (on) _ground.Background = (Brush)Core.Accent.Brushes(ActualTheme == ElementTheme.Light)["BrandSoftBrush"];
        else _ground.ClearValue(Panel.BackgroundProperty);
    }

    private void Put(ref FrameworkElement? place, FrameworkElement? value, int column)
    {
        if (place is not null) _line.Children.Remove(place);
        place = value;
        if (value is null) return;
        Grid.SetColumn(value, column);
        value.VerticalAlignment = VerticalAlignment.Center;
        _line.Children.Add(value);
    }

    private void Place()
    {
        if (_inner is null) return;
        bool under = ActualWidth < Narrow && _inner.ActualWidth > 90;
        if (Grid.GetRow(_inner) == (under ? 1 : 0)) return;
        Grid.SetRow(_inner, under ? 1 : 0);
        Grid.SetColumn(_inner, under ? 1 : 2);
        Grid.SetColumnSpan(_inner, under ? 2 : 1);
        _inner.Margin = new Thickness(0, under ? 10 : 0, 0, 0);
        _inner.HorizontalAlignment = under ? HorizontalAlignment.Left : HorizontalAlignment.Right;
    }

    public static TextBlock TitleText(string text) => new() { Text = text, FontSize = 15, FontWeight = FontWeights.SemiBold, TextWrapping = TextWrapping.Wrap };

    public static FontIcon AccentIcon(string glyph) => new() { Glyph = glyph, Style = (Style)Application.Current.Resources["AccentIcon"] };
}
