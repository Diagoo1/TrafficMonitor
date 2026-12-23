using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Media;
using Windows.Foundation;
using Path = Microsoft.UI.Xaml.Shapes.Path;

namespace TrafficMonitor.Controls;

/// <summary>A bundle of fine curves, redrawn to fit its size so the lines keep their thickness.</summary>
public sealed partial class NetworkWaves : Canvas
{
    private const int Lines = 10;

    public static readonly DependencyProperty StrokeProperty = DependencyProperty.Register(nameof(Stroke), typeof(Brush), typeof(NetworkWaves),
        new PropertyMetadata(null, (d, _) => ((NetworkWaves)d).Draw()));

    public Brush? Stroke { get => (Brush?)GetValue(StrokeProperty); set => SetValue(StrokeProperty, value); }

    public NetworkWaves() => SizeChanged += (_, _) => Draw();

    private readonly List<(Path Path, PathFigure Figure, BezierSegment First, BezierSegment Second)> _lines = [];

    /// <summary>The same ten lines get new places. Making new ones for every step of a resize piled up thousands of them.</summary>
    private void Draw()
    {
        double x = ActualWidth / 600, y = ActualHeight / 120;
        if (x == 0 || y == 0) return;
        if (_lines.Count == 0)
            for (int k = 0; k < Lines; k++)
            {
                var (first, second) = (new BezierSegment(), new BezierSegment());
                var figure = new PathFigure { Segments = { first, second } };
                var path = new Path { Data = new PathGeometry { Figures = { figure } }, StrokeThickness = 1.3, Opacity = 0.85 - k * 0.075 };
                _lines.Add((path, figure, first, second));
                Children.Add(path);
            }
        Point P(double px, double py) => new(px * x, py * y);
        for (int k = 0; k < Lines; k++)
        {
            var (path, figure, first, second) = _lines[k];
            if (path.Stroke != Stroke) path.Stroke = Stroke;
            figure.StartPoint = P(0, 60 + k * 5);
            (first.Point1, first.Point2, first.Point3) = (P(120, 10 + k * 9), P(220, 120 - k * 7), P(330, 56 + k * 4));
            (second.Point1, second.Point2, second.Point3) = (P(440, -8 + k * 15), P(520, 8 + k * 11), P(600, 62 + k * 3));
        }
    }
}
