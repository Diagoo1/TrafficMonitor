using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Automation;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Media;
using Microsoft.UI.Xaml.Media.Animation;
using Windows.Foundation;

namespace TrafficMonitor.Controls;

/// <summary>A part of a card that slides open under its title when the arrow is pressed. What lies below it glides along.</summary>
public sealed partial class Fold : UserControl
{
    private static readonly Duration Time = new(TimeSpan.FromMilliseconds(240));
    private Storyboard? _move;

    public Fold() => InitializeComponent();

    /// <summary>The user opened it.</summary>
    public event Action<Fold>? Opened;

    public string Heading { get => HeadingText.Text; set { HeadingText.Text = value; AutomationProperties.SetName(Header, value); } }
    public string Summary { get => SummaryText.Text; set => SummaryText.Text = value; }
    public UIElement? Body { get => Inside.Content as UIElement; set => Inside.Content = value; }
    public bool IsOpen { get; private set; }

    /// <summary>Without anything inside there is no arrow either.</summary>
    public bool HasBody
    {
        get => Header.IsHitTestVisible;
        set
        {
            Header.IsHitTestVisible = Header.IsTabStop = value;
            Arrow.Visibility = value ? Visibility.Visible : Visibility.Collapsed;
            if (!value) Open(false);
        }
    }

    private void Header_Click(object sender, RoutedEventArgs e)
    {
        Open(!IsOpen);
        if (IsOpen) Opened?.Invoke(this);
    }

    public void Open(bool open)
    {
        if (IsOpen == open) return;
        IsOpen = open;
        double from = Window.Visibility == Visibility.Visible ? Window.ActualHeight : 0;
        _move?.Stop();
        Window.Visibility = Visibility.Visible;
        double to = 0;
        if (open)
        {
            Inside.Measure(new Size(Math.Max(0, Header.ActualWidth), double.PositiveInfinity));
            to = Inside.DesiredSize.Height;
        }
        Window.Height = from;

        var move = _move = new Storyboard();
        void Part(DependencyObject target, string property, double? start, double end)
        {
            var part = new DoubleAnimation { From = start, To = end, Duration = Time, EnableDependentAnimation = true, EasingFunction = new CubicEase { EasingMode = EasingMode.EaseInOut } };
            Storyboard.SetTarget(part, target);
            Storyboard.SetTargetProperty(part, property);
            move.Children.Add(part);
        }
        Part(Window, "Height", from, to);
        Part(Window, "Opacity", open ? 0 : 1, open ? 1 : 0);
        Part(Turn, "Angle", open ? 0 : 180, open ? 180 : 0);
        move.Completed += (_, _) =>
        {
            if (_move != move) return;
            _move = null;
            move.Stop();
            Turn.Angle = open ? 180 : 0;
            Window.Height = double.NaN; // from now on as high as what is inside, which can change
            Window.Visibility = open ? Visibility.Visible : Visibility.Collapsed;
            if (open) StartBringIntoView(new BringIntoViewOptions { AnimationDesired = true });
        };
        move.Begin();
    }

    private void Window_SizeChanged(object sender, SizeChangedEventArgs e) => Window.Clip = new RectangleGeometry { Rect = new Rect(0, 0, e.NewSize.Width, e.NewSize.Height) };
}
