using Microsoft.UI.Xaml.Media;
using Windows.Foundation;

namespace TrafficMonitor.Controls;

/// <summary>The arrow shapes to choose from, on a 30 x 30 grid. The windows and the taskbar widget draw the same ones.</summary>
public static class Arrows
{
    /// <summary>A soft part is drawn paler, behind the one that shows the direction.</summary>
    public readonly record struct Line(bool Solid, params (float X, float Y)[] Points) { public bool Soft { get; init; } }

    // Pointing up; "down" is the mirror image unless it has its own drawing.
    private static readonly (Line[] Up, Line[]? Down)[] Shapes =
    [
        ([new(false, (15, 21.5f), (15, 9)), new(false, (9.8f, 14), (15, 8.8f), (20.2f, 14))], null),
        ([new(false, (8.5f, 18), (15, 11.5f), (21.5f, 18))], null),
        ([new(false, (9, 15), (15, 9), (21, 15)), new(false, (9, 21.5f), (15, 15.5f), (21, 21.5f))], null),
        ([new(true, (15, 9), (21.5f, 20), (8.5f, 20))], null),
        ([new(true, (15, 7.5f), (22.5f, 15), (18, 15), (18, 22), (12, 22), (12, 15), (7.5f, 15))], null),
        ([new(false, (10, 20), (20, 10)), new(false, (12, 10), (20, 10), (20, 18))], null),
        ([new(true, (15, 7.5f), (21.5f, 22), (15, 18.5f), (8.5f, 22))], null),
        ([new(false, (15, 18), (15, 8)), new(false, (10.5f, 12.3f), (15, 7.8f), (19.5f, 12.3f)), new(false, (9, 22), (21, 22))],
         [new(false, (15, 7.5f), (15, 17.5f)), new(false, (10.5f, 13.2f), (15, 17.7f), (19.5f, 13.2f)), new(false, (9, 22), (21, 22))]),
        // out of a tray and into it
        ([new(false, (8.5f, 17), (8.5f, 21.8f), (21.5f, 21.8f), (21.5f, 17)) { Soft = true }, new(false, (15, 17), (15, 7.8f)), new(false, (10.8f, 12), (15, 7.8f), (19.2f, 12))],
         [new(false, (8.5f, 17), (8.5f, 21.8f), (21.5f, 21.8f), (21.5f, 17)) { Soft = true }, new(false, (15, 7.5f), (15, 17)), new(false, (10.8f, 12.8f), (15, 17), (19.2f, 12.8f))]),
        // slim and long
        ([new(false, (15, 22.5f), (15, 7.5f)), new(false, (11.4f, 11.1f), (15, 7.5f), (18.6f, 11.1f))], null),
        // two chevrons, the second one fading
        ([new(false, (9, 21), (15, 15), (21, 21)) { Soft = true }, new(false, (9, 14.5f), (15, 8.5f), (21, 14.5f))], null),
        // a broad solid chevron
        ([new(true, (15, 9), (22, 16), (19.2f, 18.8f), (15, 14.6f), (10.8f, 18.8f), (8, 16))], null),
        // a head with the trail of speed behind it
        ([new(true, (15, 7.5f), (21.5f, 14.5f), (8.5f, 14.5f)), new(true, (12.6f, 17.6f), (17.4f, 17.6f), (17.4f, 18.4f), (12.6f, 18.4f)) { Soft = true }, new(true, (13.6f, 21.6f), (16.4f, 21.6f), (16.4f, 22.2f), (13.6f, 22.2f)) { Soft = true }], null),
        // half a head, as on a compass
        ([new(false, (13, 22), (13, 8), (19, 14))], null),
        // two halves of a dart, one in the light and one in the shade
        ([new(true, (15, 7.5f), (15, 18.8f), (8.8f, 22)), new(true, (15, 7.5f), (21.2f, 22), (15, 18.8f)) { Soft = true }], null),
        // a sweep that bends upwards
        ([new(false, Curve((8.5f, 21.5f), (18.5f, 21), (18.5f, 9))), new(false, (14, 12.8f), (18.5f, 8.3f), (22.6f, 12.8f))], null),
    ];

    private static (float X, float Y)[] Curve((float X, float Y) from, (float X, float Y) bend, (float X, float Y) to) =>
        [.. Enumerable.Range(0, 13).Select(i => { float t = i / 12f, r = 1 - t; return (r * r * from.X + 2 * r * t * bend.X + t * t * to.X, r * r * from.Y + 2 * r * t * bend.Y + t * t * to.Y); })];

    public static int Count => Shapes.Length;

    /// <summary>Raised on the UI thread after another shape was chosen.</summary>
    public static event Action? Changed;
    public static void RaiseChanged() => Changed?.Invoke();

    public static IEnumerable<Line> Get(int style, bool up)
    {
        var (upLines, downLines) = Shapes[Math.Clamp(style, 0, Shapes.Length - 1)];
        if (up) return upLines;
        return downLines ?? upLines.Select(l => new Line(l.Solid, [.. l.Points.Select(p => (p.X, 30 - p.Y))]) { Soft = l.Soft });
    }

    public static PathGeometry Geometry(int style, bool up, bool solid, bool soft)
    {
        var geometry = new PathGeometry();
        foreach (var line in Get(style, up).Where(l => l.Solid == solid && l.Soft == soft))
        {
            var figure = new PathFigure { StartPoint = new Point(line.Points[0].X, line.Points[0].Y), IsClosed = solid, IsFilled = solid };
            foreach (var (x, y) in line.Points.Skip(1)) figure.Segments.Add(new LineSegment { Point = new Point(x, y) });
            geometry.Figures.Add(figure);
        }
        return geometry;
    }
}
