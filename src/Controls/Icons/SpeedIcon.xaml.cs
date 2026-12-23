using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;

namespace TrafficMonitor.Controls;

/// <summary>The upload or download arrow in its colour.</summary>
public sealed partial class SpeedIcon : UserControl
{
    private readonly int? _style;

    public SpeedIcon() : this(null) { }

    /// <summary>With a style of its own, for the list to choose from; otherwise it follows the setting.</summary>
    public SpeedIcon(int? style)
    {
        InitializeComponent();
        _style = style;
        Draw();
        Loaded += (_, _) => { Arrows.Changed += Draw; Draw(); };
        Unloaded += (_, _) => Arrows.Changed -= Draw;
    }

    private int _drawn = -1;

    private void Draw()
    {
        int style = _style ?? App.Current.Settings.ArrowStyle;
        if (style == _drawn) return;
        _drawn = style;
        foreach (var (line, solid, up, soft) in ((Microsoft.UI.Xaml.Shapes.Path, Microsoft.UI.Xaml.Shapes.Path, bool, bool)[])
            [(UpLine, UpSolid, true, false), (UpSoftLine, UpSoftSolid, true, true), (DownLine, DownSolid, false, false), (DownSoftLine, DownSoftSolid, false, true)])
            (line.Data, solid.Data) = (Arrows.Geometry(style, up, false, soft), Arrows.Geometry(style, up, true, soft));
    }

    public bool IsUpload
    {
        get => Up.Visibility == Visibility.Visible;
        set
        {
            Up.Visibility = value ? Visibility.Visible : Visibility.Collapsed;
            Down.Visibility = value ? Visibility.Collapsed : Visibility.Visible;
        }
    }
}
