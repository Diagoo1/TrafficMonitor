using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Automation;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Controls.Primitives;
using Microsoft.UI.Xaml.Media;
using TrafficMonitor.Core;

namespace TrafficMonitor.Controls;

/// <summary>A small round question mark beside a number that has its limits. A press tells them in a few words.</summary>
public sealed partial class InfoMark : Button
{
    /// <summary>What to explain: "Usage", "Unnamed" or "Service".</summary>
    public string Topic { get; set; } = "Usage";

    public InfoMark()
    {
        Style = (Style)Application.Current.Resources["InfoMark"];
        Content = new TextBlock { Text = "?", FontSize = 11, FontWeight = Microsoft.UI.Text.FontWeights.SemiBold, FontFamily = new FontFamily(Loc.FontFamily), Margin = new Thickness(0, -1, 0, 0) };
        VerticalAlignment = VerticalAlignment.Center;
        AutomationProperties.SetName(this, Loc.T("Info_Title"));
        Click += (_, _) =>
        {
            var text = new StackPanel
            {
                Spacing = 6, MaxWidth = 290, FlowDirection = Loc.FlowDirection,
                Children =
                {
                    new TextBlock { Text = Loc.T("Info_Title"), FontWeight = Microsoft.UI.Text.FontWeights.SemiBold, TextWrapping = TextWrapping.Wrap },
                    new TextBlock { Text = Explain(), FontSize = 13, Opacity = 0.85, TextWrapping = TextWrapping.Wrap, LineHeight = 20 },
                },
            };
            new Flyout { Content = text, Placement = FlyoutPlacementMode.Bottom }.ShowAt(this);
        };
    }

    private string Explain()
    {
        if (Topic is "Unnamed" or "Service") return Loc.T("Info_" + Topic);
        var record = App.Current.Record;
        if (record.Available == false) return Loc.T("Info_NoRecord");
        return Loc.T("Info_Usage") + (record.Since is { } since ? "\n" + Loc.T("Info_Since", since.ToString("d MMMM yyyy", Loc.Culture)) : "");
    }
}
