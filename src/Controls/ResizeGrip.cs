using Microsoft.UI.Input;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Media;

namespace TrafficMonitor.Controls;

/// <summary>An unseen corner that shows the sizing cursor.</summary>
public sealed partial class ResizeGrip : Grid
{
    public ResizeGrip() => Background = new SolidColorBrush(Microsoft.UI.Colors.Transparent);

    public bool Mirrored { set => ProtectedCursor = InputSystemCursor.Create(value ? InputSystemCursorShape.SizeNortheastSouthwest : InputSystemCursorShape.SizeNorthwestSoutheast); }
}
