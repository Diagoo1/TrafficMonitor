using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;

namespace TrafficMonitor.Controls;

/// <summary>The large pictures of the shortcuts on Home, drawn in the accent colour without a ground.</summary>
public sealed partial class DuoIcon : UserControl
{
    public DuoIcon() => InitializeComponent();

    /// <summary>Speed, Programs, Usage or Network.</summary>
    public string Kind
    {
        get => (string)(Tag ?? "");
        set
        {
            Tag = value;
            foreach (var picture in (Canvas[])[Speed, Programs, Usage, Network]) picture.Visibility = picture.Name == value ? Visibility.Visible : Visibility.Collapsed;
        }
    }
}
