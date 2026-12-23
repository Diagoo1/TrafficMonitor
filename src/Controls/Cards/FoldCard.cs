using Microsoft.UI.Text;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Automation;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Media;
using Microsoft.UI.Xaml.Media.Animation;
using Windows.Foundation;

namespace TrafficMonitor.Controls;

/// <summary>
/// A card that opens and closes. Its height really grows, so the cards below move along with it;
/// the Windows expander changes its height at once and slides the content afterwards, which looks like a flicker.
/// </summary>
public sealed partial class FoldCard : UserControl
{
    private readonly Border _clip = new() { Height = 0 };
    private readonly RotateTransform _turn = new();
    private readonly Storyboard _move = new();
    private readonly FrameworkElement _body;
    private bool _open;

    public FoldCard(string glyph, string title, string description, FrameworkElement state, FrameworkElement body, bool open)
    {
        _body = body;
        body.VerticalAlignment = VerticalAlignment.Top;
        _clip.Child = body;

        var texts = new StackPanel { VerticalAlignment = VerticalAlignment.Center, Spacing = 1 };
        texts.Children.Add(new TextBlock { Text = title, FontSize = 15, FontWeight = FontWeights.SemiBold, TextTrimming = TextTrimming.CharacterEllipsis });
        texts.Children.Add(new TextBlock { Text = description, Style = (Style)Application.Current.Resources["Muted"], TextTrimming = TextTrimming.CharacterEllipsis });
        var arrow = new FontIcon { Glyph = "\uE70D", FontSize = 12, Opacity = 0.7, RenderTransform = _turn, RenderTransformOrigin = new Point(0.5, 0.5) };

        var line = new Grid { ColumnSpacing = 14 };
        foreach (var width in (GridLength[])[GridLength.Auto, new GridLength(1, GridUnitType.Star), GridLength.Auto, GridLength.Auto]) line.ColumnDefinitions.Add(new ColumnDefinition { Width = width });
        FrameworkElement[] parts = [new IconChip { Glyph = glyph }, texts, state, arrow];
        for (int i = 0; i < parts.Length; i++) { Grid.SetColumn(parts[i], i); line.Children.Add(parts[i]); }
        state.VerticalAlignment = VerticalAlignment.Center;

        var header = new Button
        {
            Content = line, Padding = new Thickness(18, 14, 20, 14), BorderThickness = new Thickness(0), CornerRadius = new CornerRadius(15),
            Background = new SolidColorBrush(Microsoft.UI.Colors.Transparent),
            HorizontalAlignment = HorizontalAlignment.Stretch, HorizontalContentAlignment = HorizontalAlignment.Stretch,
        };
        AutomationProperties.SetName(header, title);
        header.Click += (_, _) => Toggle();

        var stack = new StackPanel { Children = { header, _clip } };
        Content = new Grid { Style = (Style)Application.Current.Resources["Card"], Padding = new Thickness(0), CornerRadius = new CornerRadius(16), Children = { stack } };

        _open = open;
        _turn.Angle = open ? 180 : 0;
        if (open) _clip.Height = double.NaN; else body.Visibility = Visibility.Collapsed;
        _move.Completed += (_, _) =>
        {
            _move.Stop();
            _clip.Height = _open ? double.NaN : 0; // free again, for when the window gets narrower
            _turn.Angle = _open ? 180 : 0;
            _body.Opacity = 1;
            if (!_open) _body.Visibility = Visibility.Collapsed;
        };
    }

    public bool IsOpen => _open;

    private void Toggle()
    {
        double from = _clip.ActualHeight, angle = _turn.Angle;
        _open = !_open;
        _body.Visibility = Visibility.Visible;
        double to = 0;
        if (_open)
        {
            _body.Measure(new Size(ActualWidth - 2, double.PositiveInfinity));
            to = _body.DesiredSize.Height;
        }
        _move.Stop();
        _move.Children.Clear();
        bool still = !new Windows.UI.ViewManagement.UISettings().AnimationsEnabled;
        void Add(DependencyObject target, string property, double start, double end)
        {
            var run = new DoubleAnimation
            {
                From = start, To = end, Duration = TimeSpan.FromMilliseconds(still ? 1 : 260), EnableDependentAnimation = true,
                EasingFunction = new CubicEase { EasingMode = EasingMode.EaseInOut },
            };
            Storyboard.SetTarget(run, target);
            Storyboard.SetTargetProperty(run, property);
            _move.Children.Add(run);
        }
        _clip.Height = from;
        Add(_clip, "Height", from, to);
        Add(_turn, "Angle", angle, _open ? 180 : 0);
        Add(_body, "Opacity", _open ? 0.2 : 1, _open ? 1 : 0.2);
        _move.Begin();
    }
}
