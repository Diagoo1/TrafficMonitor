using DevWinUI;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Media;
using TrafficMonitor.Core;

namespace TrafficMonitor.Controls;

/// <summary>DevWinUI's donut chart: how an amount of traffic divides between upload and download.</summary>
public sealed partial class ShareDonut : UserControl
{
    private long _down, _up;
    private string _drawn = "";

    public ShareDonut()
    {
        InitializeComponent();
        // The chart writes the sum of its values in the middle; the share of the download says more.
        Chart.Loaded += (_, _) =>
        {
            foreach (var text in Look.All<TextBlock>(Chart)) if (text.Name is "PART_Total" or "PART_Caption") text.Visibility = Visibility.Collapsed;
            _drawn = ""; // what was set before the chart had its parts is not on screen
            Draw();
        };
        Loaded += (_, _) => { Accent.Changed += Draw; Draw(); };
        Unloaded += (_, _) => Accent.Changed -= Draw;
        ActualThemeChanged += (_, _) => Draw();
    }

    public void Show(long down, long up) { (_down, _up) = (down, up); Draw(); }

    private void Draw()
    {
        UpText.Text = Format.Size(_up);
        DownText.Text = Format.Size(_down);
        long total = _down + _up;
        double share = total == 0 ? 0 : 100.0 * _down / total;
        CenterText.Text = total == 0 ? "–" : $"{share:F0}%";
        bool light = ActualTheme == ElementTheme.Light;
        var (down, up) = (Accent.Download(light), Accent.Upload(light));
        // Drawn again only when it would look different, so it does not restart every second.
        var look = $"{share:F0} {down} {up} {total == 0}";
        if (look == _drawn) return;
        _drawn = look;
        Chart.Data = total == 0
            ? (List<DonutChartDatum>)[new DonutChartDatum("", 1, light ? Windows.UI.Color.FromArgb(255, 231, 234, 238) : Windows.UI.Color.FromArgb(255, 53, 54, 61))]
            : (List<DonutChartDatum>)[new DonutChartDatum(Loc.T("Common_Download"), Math.Max(1, share), down), new DonutChartDatum(Loc.T("Common_Upload"), Math.Max(1, 100 - share), up)];
    }
}
