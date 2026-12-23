using System.Numerics;
using Microsoft.UI.Composition;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Hosting;
using TrafficMonitor.Core;

namespace TrafficMonitor.Controls;

/// <summary>A round frame in the colours of the app with a light that runs along it: around the photo in About.
/// The circle itself stands still and only its colours turn, so its edge stays smooth.</summary>
public sealed partial class TurningRing : Grid
{
    private const float Side = 116, Thickness = 5;

    public TurningRing()
    {
        Width = Height = Side;
        IsHitTestVisible = false;
        Loaded += (_, _) => Draw();
        Unloaded += (_, _) => ElementCompositionPreview.SetElementChildVisual(this, null);
        ActualThemeChanged += (_, _) => { if (IsLoaded) Draw(); };
    }

    private void Draw()
    {
        bool light = ActualTheme == ElementTheme.Light;
        var c = ElementCompositionPreview.GetElementVisual(this).Compositor;
        var colours = c.CreateLinearGradientBrush();
        (colours.StartPoint, colours.EndPoint, colours.CenterPoint) = (new Vector2(0, 0.5f), new Vector2(1, 0.5f), new Vector2(0.5f));
        foreach (var (offset, colour) in ((float, Windows.UI.Color)[])
        [
            (0, Accent.Between(light, 1)), (0.6f, Accent.Between(light, 0)), (0.86f, Accent.Between(light, 0)),
            (1, light ? Accent.Between(false, 0.5) : Microsoft.UI.Colors.White),
        ]) colours.ColorStops.Add(c.CreateColorGradientStop(offset, colour));

        var circle = c.CreateEllipseGeometry();
        circle.Center = new Vector2(Side / 2);
        circle.Radius = new Vector2((Side - Thickness) / 2);
        var ring = c.CreateSpriteShape(circle);
        (ring.StrokeBrush, ring.StrokeThickness) = (colours, Thickness);
        var visual = c.CreateShapeVisual();
        visual.Size = new Vector2(Side);
        visual.Shapes.Add(ring);
        ElementCompositionPreview.SetElementChildVisual(this, visual);

        if (!new Windows.UI.ViewManagement.UISettings().AnimationsEnabled) return; // Windows can be set to show no motion
        var turn = c.CreateScalarKeyFrameAnimation();
        turn.InsertKeyFrame(0, 0);
        turn.InsertKeyFrame(1, 360, c.CreateLinearEasingFunction());
        turn.Duration = TimeSpan.FromSeconds(5);
        turn.IterationBehavior = AnimationIterationBehavior.Forever;
        colours.StartAnimation(nameof(colours.RotationAngleInDegrees), turn);
    }
}
