using System.Globalization;
using Microsoft.UI.Text;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Media;
using Windows.Foundation;

namespace TrafficMonitor.Controls;

/// <summary>Speed gauge with a needle, 0–1000 Mbps on a stretched scale so slow lines also use the arc.</summary>
public sealed partial class SpeedGauge : UserControl
{
    private const double Center = 170, TickRadius = 124;
    private static readonly int[] Marks = [0, 5, 10, 50, 100, 250, 500, 750, 1000];

    private readonly List<(int Speed, TextBlock Text)> _ticks = [];
    private double _shown, _target;
    private bool _animating, _isUpload;

    public SpeedGauge()
    {
        InitializeComponent();
        foreach (int speed in Marks)
        {
            var text = new TextBlock { Text = speed.ToString(CultureInfo.InvariantCulture), FontSize = 14, FontWeight = FontWeights.SemiBold };
            Ticks.Children.Add(text);
            _ticks.Add((speed, text));
        }
        Loaded += (_, _) => { PlaceTicks(); ApplyColors(); Draw(); };
        ActualThemeChanged += (_, _) => ApplyColors();
        Unloaded += (_, _) => Stop();
    }

    private void PlaceTicks()
    {
        foreach (var (speed, text) in _ticks)
        {
            text.Measure(new Size(double.PositiveInfinity, double.PositiveInfinity));
            double angle = (Fraction(speed) * 270 - 135) * Math.PI / 180;
            Canvas.SetLeft(text, Center + TickRadius * Math.Sin(angle) - text.DesiredSize.Width / 2);
            Canvas.SetTop(text, Center - TickRadius * Math.Cos(angle) - text.DesiredSize.Height / 2);
        }
    }

    public void Show(bool isUpload, double value)
    {
        _target = Math.Max(0, value);
        if (isUpload != _isUpload)
        {
            _isUpload = Icon.IsUpload = isUpload;
            if (IsLoaded) ApplyColors();
        }
        if (_animating || !IsLoaded) return;
        _animating = true;
        CompositionTarget.Rendering += OnFrame;
    }

    private void ApplyColors()
    {
        var theme = Core.Accent.Brushes(ActualTheme == ElementTheme.Light);
        Ring.Foreground = (Brush)theme[_isUpload ? "UploadGaugeBrush" : "DownloadGaugeBrush"];
        Needle.Fill = (Brush)theme[_isUpload ? "UploadBrush" : "DownloadBrush"];
    }

    private void OnFrame(object? sender, object e)
    {
        _shown += (_target - _shown) * 0.12;
        if (Math.Abs(_target - _shown) < 0.02) { _shown = _target; Stop(); }
        Draw();
    }

    private void Draw()
    {
        ValueText.Text = _shown.ToString(_shown < 100 ? "F1" : "F0", CultureInfo.InvariantCulture);
        double fraction = Fraction(_shown);
        Ring.Value = fraction;
        NeedleTurn.Angle = fraction * 270 - 135;
        foreach (var (speed, text) in _ticks) text.Opacity = _shown > 0 && speed <= _shown ? 1 : 0.55;
    }

    private void Stop()
    {
        CompositionTarget.Rendering -= OnFrame;
        _animating = false;
    }

    /// <summary>The printed numbers are evenly spaced; values between them are linear.</summary>
    private static double Fraction(double value)
    {
        for (int i = 1; i < Marks.Length; i++)
            if (value < Marks[i]) return (i - 1 + (value - Marks[i - 1]) / (Marks[i] - Marks[i - 1])) / (Marks.Length - 1);
        return 1;
    }
}
