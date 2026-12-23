using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Media;
using Microsoft.UI.Xaml.Media.Animation;
using Microsoft.UI.Xaml.Shapes;
using Windows.Foundation;
using Path = Microsoft.UI.Xaml.Shapes.Path;

namespace TrafficMonitor.Controls;

/// <summary>A ring that fills up in the colours of the app. The Windows one takes a single colour only.</summary>
public sealed partial class AccentRing : Grid
{
    private const double Thickness = 9;

    public static readonly DependencyProperty ShownProperty = DependencyProperty.Register(nameof(Shown), typeof(double), typeof(AccentRing),
        new PropertyMetadata(0.0, (d, _) => ((AccentRing)d).Draw()));

    public static readonly DependencyProperty StrokeProperty = DependencyProperty.Register(nameof(Stroke), typeof(Brush), typeof(AccentRing),
        new PropertyMetadata(null, (d, e) => ((AccentRing)d)._arc.Stroke = (Brush)e.NewValue));

    public static readonly DependencyProperty TrackProperty = DependencyProperty.Register(nameof(Track), typeof(Brush), typeof(AccentRing),
        new PropertyMetadata(null, (d, e) => ((AccentRing)d)._track.Stroke = (Brush)e.NewValue));

    private readonly Ellipse _track = new() { StrokeThickness = Thickness };
    private readonly Path _arc = new() { StrokeThickness = Thickness, StrokeStartLineCap = PenLineCap.Round, StrokeEndLineCap = PenLineCap.Round };
    private readonly Storyboard _move = new();
    private double _value;

    public Brush? Stroke { get => (Brush?)GetValue(StrokeProperty); set => SetValue(StrokeProperty, value); }
    public Brush? Track { get => (Brush?)GetValue(TrackProperty); set => SetValue(TrackProperty, value); }

    /// <summary>What is drawn right now, on the way to the value.</summary>
    public double Shown { get => (double)GetValue(ShownProperty); set => SetValue(ShownProperty, value); }

    /// <summary>0 to 100.</summary>
    public double Value
    {
        get => _value;
        set
        {
            if (_value == value) return;
            _value = value;
            double from = Shown;
            _move.Stop();
            _move.Children.Clear();
            Shown = value;
            if (!IsLoaded || !new Windows.UI.ViewManagement.UISettings().AnimationsEnabled) return;
            var run = new DoubleAnimation
            {
                From = from, To = value, Duration = TimeSpan.FromMilliseconds(450), EnableDependentAnimation = true,
                EasingFunction = new CubicEase { EasingMode = EasingMode.EaseOut },
            };
            Storyboard.SetTarget(run, this);
            Storyboard.SetTargetProperty(run, nameof(Shown));
            _move.Children.Add(run);
            _move.Begin();
        }
    }

    public AccentRing()
    {
        FlowDirection = FlowDirection.LeftToRight;
        Children.Add(_track);
        Children.Add(_arc);
        SizeChanged += (_, _) => Draw();
    }

    private void Draw()
    {
        double share = Math.Clamp(Shown / 100, 0, 1), side = Math.Min(ActualWidth, ActualHeight), radius = (side - Thickness) / 2;
        if (radius <= 0 || share < 0.005) { _arc.Data = null; return; }
        var center = new Point(ActualWidth / 2, ActualHeight / 2);
        if (share > 0.995) { _arc.Data = new EllipseGeometry { Center = center, RadiusX = radius, RadiusY = radius }; return; }
        double angle = 2 * Math.PI * share;
        var figure = new PathFigure { StartPoint = new Point(center.X, center.Y - radius) };
        figure.Segments.Add(new ArcSegment
        {
            Point = new Point(center.X + radius * Math.Sin(angle), center.Y - radius * Math.Cos(angle)),
            Size = new Size(radius, radius), IsLargeArc = share > 0.5, SweepDirection = SweepDirection.Clockwise,
        });
        var geometry = new PathGeometry();
        geometry.Figures.Add(figure);
        _arc.Data = geometry;
    }
}
