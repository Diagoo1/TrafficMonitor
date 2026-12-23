using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;
using TrafficMonitor.Services;

namespace TrafficMonitor.Controls;

/// <summary>The label that says what sort of program it is.</summary>
public sealed partial class KindTag : UserControl
{
    private ProgramKind _kind;

    public KindTag() => InitializeComponent();

    public ProgramKind Kind
    {
        get => _kind;
        set
        {
            if (_kind == value) return;
            _kind = value;
            foreach (var (tag, kind) in new[] { (UserTag, ProgramKind.User), (SystemTag, ProgramKind.System), (BrowserTag, ProgramKind.Browser), (PackageTag, ProgramKind.Package), (DeveloperTag, ProgramKind.Developer) })
                tag.Visibility = kind == value ? Visibility.Visible : Visibility.Collapsed;
        }
    }
}
