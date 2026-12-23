using DevWinUI;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Automation;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Media;
using Microsoft.Windows.Storage.Pickers;
using TrafficMonitor.Core;

namespace TrafficMonitor.Controls;

/// <summary>The fonts of Windows and those brought in from a file. The name of the chosen one is written in that font.</summary>
public sealed partial class FontChooser : UserControl
{
    private readonly ComboBox _box = new() { Width = 200 };
    private readonly Button _remove = new() { Width = 34, Height = 32, Padding = new Thickness(0), Content = new FontIcon { Glyph = "\uE74D", FontSize = 13 }, Visibility = Visibility.Collapsed };
    private readonly string _usual;
    private readonly Func<string> _get;
    private readonly Action<string> _set;
    private string[] _windows = [];
    private List<string> _names = []; // "" is the usual one
    private bool _filled, _filling;

    public FontChooser(string usual, Func<string> get, Action<string> set)
    {
        (_usual, _get, _set) = (usual, get, set);
        var import = new Button { Content = Loc.T("Settings_FontImport") };
        import.Click += async (_, _) => await ImportAsync();
        ToolTipService.SetToolTip(import, Loc.T("Settings_FontKinds"));
        AutomationProperties.SetName(_remove, Loc.T("Settings_FontRemove"));
        ToolTipService.SetToolTip(_remove, Loc.T("Settings_FontRemove"));
        _remove.Click += (_, _) =>
        {
            var name = _get();
            _set("");
            Fonts.Remove(name);
            App.Current.SweepFonts();
        };
        foreach (var part in (FrameworkElement[])[_box, _remove, import]) part.VerticalAlignment = VerticalAlignment.Center;
        Content = new StackPanel { Orientation = Orientation.Horizontal, Spacing = 8, Children = { _remove, _box, import } };
        Look.StillArrow(_box);

        // The whole list only when it is wanted: reading every font takes a while.
        _box.DropDownOpened += (_, _) => Fill();
        _box.GotFocus += (_, _) => Fill(); // the arrow keys change it without opening
        _box.SelectionChanged += (_, _) =>
        {
            if (_filling || _box.SelectedIndex < 0) return;
            _set(_names[_box.SelectedIndex]);
            ShowChosen();
        };
        Loaded += (_, _) => { Fonts.Changed += Sync; Sync(); };
        Unloaded += (_, _) => Fonts.Changed -= Sync;
        Sync();
    }

    private void Fill()
    {
        if (_filled) return;
        _filled = true;
        using var installed = new System.Drawing.Text.InstalledFontCollection();
        _windows = [.. installed.Families.Select(f => f.Name)];
        Sync();
    }

    public void Sync()
    {
        _filling = true;
        var now = _get();
        Fonts.Keep(now);
        List<string> names = ["", .. Fonts.Imported, .. _windows.Where(w => !Fonts.IsImported(w))];
        if (!names.Contains(now, StringComparer.OrdinalIgnoreCase)) names.Insert(1, now);
        if (!names.SequenceEqual(_names))
        {
            _names = names;
            _box.ItemsSource = names.Select(n => n.Length == 0 ? _usual : n).ToArray();
        }
        _box.SelectedIndex = _names.FindIndex(n => n.Equals(now, StringComparison.OrdinalIgnoreCase));
        _filling = false;
        ShowChosen();
    }

    private void ShowChosen()
    {
        var now = _get();
        _box.FontFamily = new FontFamily(now.Length == 0 ? Loc.FontFamily : Fonts.Source(now));
        _remove.Visibility = Fonts.IsImported(now) ? Visibility.Visible : Visibility.Collapsed;
    }

    private async Task ImportAsync()
    {
        try
        {
            var picker = new FileOpenPicker(XamlRoot.ContentIslandEnvironment.AppWindowId) { SuggestedStartLocation = PickerLocationId.Downloads };
            foreach (var kind in (string[])[".ttf", ".otf", ".ttc"]) picker.FileTypeFilter.Add(kind);
            var files = await picker.PickMultipleFilesAsync(); // more than one, for the bold of the same font
            if (files.Count == 0) return;
            var paths = files.Select(f => f.Path).ToList();
            _set(Fonts.Import(paths)[0]);
            Sync();
        }
        catch (InvalidDataException ex) { App.Current.Notify(Loc.T("Common_Error"), Loc.T("Settings_FontBad", ex.Message), GrowlCardSeverity.Error); }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException or System.Runtime.InteropServices.COMException)
        {
            Log.Error("Font import", ex);
            App.Current.Notify(Loc.T("Common_Error"), ex.Message, GrowlCardSeverity.Error);
        }
    }
}
