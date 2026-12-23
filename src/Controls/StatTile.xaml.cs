using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;

namespace TrafficMonitor.Controls;

/// <summary>One number with its icon, name and an optional note.</summary>
public sealed partial class StatTile : UserControl
{
    public StatTile() => InitializeComponent();

    public string Glyph { get => Chip.Glyph; set => Chip.Glyph = value; }
    public string Label { get => LabelText.Text; set => LabelText.Text = value; }
    public string Value { get => ValueText.Text; set => ValueText.Text = value; }
    public bool HasInfo { get => Mark.Visibility == Visibility.Visible; set => Mark.Visibility = value ? Visibility.Visible : Visibility.Collapsed; }
    public string Note
    {
        get => NoteText.Text;
        set { NoteText.Text = value; NoteText.Visibility = value.Length > 0 ? Visibility.Visible : Visibility.Collapsed; }
    }
}
