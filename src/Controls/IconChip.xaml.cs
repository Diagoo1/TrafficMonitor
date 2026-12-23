using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;

namespace TrafficMonitor.Controls;

/// <summary>An icon on a soft square in the accent colour, for the corner of a card.</summary>
public sealed partial class IconChip : UserControl
{
    public IconChip()
    {
        InitializeComponent();
        SizeChanged += (_, e) =>
        {
            Icon.FontSize = Math.Round(e.NewSize.Height * 0.48);
            Ground.CornerRadius = new CornerRadius(Math.Round(e.NewSize.Height * 0.31));
        };
    }

    public string Glyph { get => Icon.Glyph; set => Icon.Glyph = value; }
}
