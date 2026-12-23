using DevWinUI;
using Microsoft.UI.Text;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Media;
using Microsoft.UI.Xaml.Media.Animation;
using TrafficMonitor.Core;

namespace TrafficMonitor.Shell;

/// <summary>Explains the app: DevWinUI's spotlight over one part after the other, with a card in the app's own look.</summary>
public sealed partial class Tour : UserControl
{
    private readonly SpotlightOverlay _spot = new()
    {
        CutoutPadding = new Thickness(5), CutoutCornerRadius = 20, OutlineThickness = 2, CalloutGap = 14, CalloutMaxWidth = 340,
        TargetAnimation = SpotlightOverlayAnimation.None, BringTargetIntoView = true, CloseOnEscape = true, NavigateWithArrowKeys = false,
    };
    private readonly TextBlock _title = new() { FontSize = 17, FontWeight = FontWeights.Bold, TextWrapping = TextWrapping.Wrap };
    private readonly TextBlock _text = new() { TextWrapping = TextWrapping.Wrap, Opacity = 0.8 };
    private readonly TextBlock _count = new() { FontSize = 12, Opacity = 0.65, VerticalAlignment = VerticalAlignment.Center, FlowDirection = FlowDirection.LeftToRight };
    private readonly Button _skip = Small("Tour_Skip"), _back = Small("Tour_Back"), _next = Small("Tour_Next");
    private string[] _keys = [];
    private bool _over = true;
    private Storyboard? _breath;

    public Tour()
    {
        Accent.Share(_spot, "SpotlightOverlay");
        _next.Style = (Style)Application.Current.Resources["AccentButtonStyle"];
        var buttons = new StackPanel { Orientation = Orientation.Horizontal, Spacing = 8, HorizontalAlignment = HorizontalAlignment.Right, Children = { _back, _next } };
        var foot = new Grid { Margin = new Thickness(0, 8, 0, 0), ColumnSpacing = 12 };
        foot.ColumnDefinitions.Add(new ColumnDefinition { Width = GridLength.Auto });
        foot.ColumnDefinitions.Add(new ColumnDefinition { Width = GridLength.Auto });
        foot.ColumnDefinitions.Add(new ColumnDefinition());
        Grid.SetColumn(_count, 1);
        Grid.SetColumn(buttons, 2);
        foreach (var part in (FrameworkElement[])[_skip, _count, buttons]) foot.Children.Add(part);
        _spot.CalloutContent = new Border
        {
            Style = (Style)Application.Current.Resources["PopupCard"], Width = 340,
            Child = new StackPanel { Spacing = 6, Children = { _title, _text, foot } },
        };
        _skip.Click += (_, _) => _spot.Close();
        _back.Click += (_, _) => _spot.Previous();
        _next.Click += (_, _) => { if (_spot.IsLastStep) _spot.Close(); else _spot.Next(); };
        _spot.StepChanged += (_, _) => Describe();
        _spot.Closed += (_, _) => End();
        Visibility = Visibility.Collapsed;
        Content = _spot;
    }

    private static Button Small(string key) => new() { Content = Loc.T(key), MinWidth = 76, CornerRadius = new CornerRadius(16) };

    public void Begin((string Key, FrameworkElement Target)[] stops)
    {
        stops = [.. stops.Where(s => s.Target is { Visibility: Visibility.Visible, ActualHeight: > 0 })]; // the live card hides in a low window
        if (stops.Length == 0) return;
        _keys = [.. stops.Select(s => s.Key)];
        _spot.Steps.Clear();
        foreach (var (key, target) in stops)
        {
            var step = new SpotlightOverlayStep(target, Loc.T($"Tour_{key}Title"), Loc.T($"Tour_{key}Text"));
            // The line lies on the part itself. A menu entry fills the menu from edge to edge, with its margin inside, so there it goes inwards.
            if (key == "Menu") (step.Padding, step.CornerRadius) = (new Thickness(-3, -1, -3, -1), 11);
            else if (key == "Header") (step.Padding, step.CornerRadius) = (new Thickness(3), 14);
            _spot.Steps.Add(step);
        }
        var line = new SolidColorBrush(Accent.Upload(ActualTheme == ElementTheme.Light));
        _spot.OutlineBrush = line;
        // It breathes in place; it does not grow over what is around it.
        _breath?.Stop();
        if (new Windows.UI.ViewManagement.UISettings().AnimationsEnabled)
        {
            var fade = new DoubleAnimation { From = 1, To = 0.35, Duration = TimeSpan.FromMilliseconds(1100), AutoReverse = true, RepeatBehavior = RepeatBehavior.Forever, EnableDependentAnimation = true, EasingFunction = new SineEase { EasingMode = EasingMode.EaseInOut } };
            Storyboard.SetTarget(fade, line);
            Storyboard.SetTargetProperty(fade, "Opacity");
            _breath = new Storyboard { Children = { fade } };
            _breath.Begin();
        }
        _over = false;
        Visibility = Visibility.Visible;
        UpdateLayout();
        _spot.Start(0);
        Describe();
        _next.Focus(FocusState.Programmatic);
    }

    private void Describe()
    {
        int i = Math.Clamp(_spot.StepIndex, 0, _keys.Length - 1);
        _title.Text = Loc.T($"Tour_{_keys[i]}Title");
        _text.Text = Loc.T($"Tour_{_keys[i]}Text");
        _count.Text = $"{i + 1} / {_keys.Length}";
        _back.Visibility = i == 0 ? Visibility.Collapsed : Visibility.Visible;
        _next.Content = Loc.T(i == _keys.Length - 1 ? "Tour_Done" : "Tour_Next");
    }

    public void Stop() { if (Visibility == Visibility.Visible) End(); }

    private void End()
    {
        if (_over) return;
        _over = true;
        _breath?.Stop();
        Visibility = Visibility.Collapsed;
        if (!App.Current.Settings.TourSeen)
        {
            App.Current.Settings.TourSeen = true;
            App.Current.SettingsChanged();
        }
        App.Current.GreetingOver();
    }
}
