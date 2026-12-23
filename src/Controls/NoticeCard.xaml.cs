using DevWinUI;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Media;
using Microsoft.UI.Xaml.Media.Animation;
using TrafficMonitor.Core;

namespace TrafficMonitor.Controls;

/// <summary>One notification. It goes by itself after a while, but not while the mouse is on it.</summary>
public sealed partial class NoticeCard : UserControl
{
    private static readonly TimeSpan Stay = TimeSpan.FromSeconds(8);
    private readonly DispatcherTimer _timer = new() { Interval = Stay };
    private readonly Action? _action;

    public event Action<NoticeCard>? Gone;
    public bool IsClosed { get; private set; }

    /// <param name="stays">It follows some work, shown by <see cref="Progress"/>, and only goes when that is over.</param>
    public NoticeCard(string title, string message, GrowlCardSeverity severity, string? button, Action? action, bool stays)
    {
        InitializeComponent();
        FontFamily = new FontFamily(Loc.FontFamily);
        TitleText.Text = title;
        MessageText.Text = message;
        _action = action;
        if (button is not null) { ActionButton.Content = button; ActionButton.Visibility = Visibility.Visible; }
        if (stays) Bar.Visibility = Visibility.Visible;

        (Icon.Glyph, var brush) = severity switch
        {
            GrowlCardSeverity.Warning => ("\uE7BA", "SystemFillColorCautionBrush"),
            GrowlCardSeverity.Error => ("\uEA39", "SystemFillColorCriticalBrush"),
            GrowlCardSeverity.Success => ("\uE73E", "SystemFillColorSuccessBrush"),
            _ => ("\uE946", "IconBrush"),
        };
        // Set as a style, so that the colour follows a change of theme.
        Ground.Style = (Style)Microsoft.UI.Xaml.Markup.XamlReader.Load($"<Style xmlns='http://schemas.microsoft.com/winfx/2006/xaml/presentation' TargetType='Border'><Setter Property='Background' Value='{{ThemeResource {brush}}}' /></Style>");
        Icon.Style = (Style)Microsoft.UI.Xaml.Markup.XamlReader.Load($"<Style xmlns='http://schemas.microsoft.com/winfx/2006/xaml/presentation' TargetType='FontIcon'><Setter Property='Foreground' Value='{{ThemeResource {brush}}}' /></Style>");

        _timer.Tick += (_, _) => Close();
        if (!stays)
        {
            PointerEntered += (_, _) => _timer.Stop();
            PointerExited += (_, _) => { if (!IsClosed) _timer.Start(); };
        }
        Loaded += (_, _) => { Move(1, 24, 0); if (!stays) _timer.Start(); };
    }

    public double Progress { set => Bar.Value = value; }

    public void Close()
    {
        if (IsClosed) return;
        IsClosed = true;
        _timer.Stop();
        Move(0, 0, 24, () => Gone?.Invoke(this));
    }

    private void Move(double opacity, double from, double to, Action? then = null)
    {
        var time = TimeSpan.FromMilliseconds(new Windows.UI.ViewManagement.UISettings().AnimationsEnabled ? 240 : 0);
        var ease = new CubicEase { EasingMode = opacity > 0 ? EasingMode.EaseOut : EasingMode.EaseIn };
        var fade = new DoubleAnimation { To = opacity, Duration = time, EasingFunction = ease };
        var slide = new DoubleAnimation { From = from, To = to, Duration = time, EasingFunction = ease };
        Storyboard.SetTarget(fade, Root); Storyboard.SetTargetProperty(fade, "Opacity");
        Storyboard.SetTarget(slide, Slide); Storyboard.SetTargetProperty(slide, "Y");
        var board = new Storyboard { Children = { fade, slide } };
        if (then is not null) board.Completed += (_, _) => then();
        board.Begin();
    }

    private void Close_Click(object sender, RoutedEventArgs e) => Close();
    private void Action_Click(object sender, RoutedEventArgs e) { Close(); _action?.Invoke(); }
}
