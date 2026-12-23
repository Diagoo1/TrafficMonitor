using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Automation;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Media.Animation;
using TrafficMonitor.Core;

namespace TrafficMonitor.Controls;

/// <summary>The author's signature line: "Made with ♥ by ..." with a beating heart.</summary>
public sealed partial class MadeWithLove : UserControl
{
    public MadeWithLove()
    {
        InitializeComponent();
        Size = 13;
        AutomationProperties.SetName(this, Loc.T("Made_Spoken", Loc.T("About_DeveloperName")));
        var beat = (Storyboard)Resources["Beat"];
        // Respects the "Animation effects" switch in Windows.
        Loaded += (_, _) => { if (new Windows.UI.ViewManagement.UISettings().AnimationsEnabled) beat.Begin(); };
        Unloaded += (_, _) => beat.Stop();
    }

    public double Size
    {
        get => Author.FontSize;
        set
        {
            Before.FontSize = After.FontSize = Author.FontSize = value;
            HeartBox.Width = HeartBox.Height = value * 1.35;
        }
    }
}
