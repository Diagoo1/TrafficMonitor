using Microsoft.UI.Windowing;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Automation;
using Microsoft.UI.Xaml.Controls;
using TrafficMonitor.Core;

namespace TrafficMonitor.Shell;

/// <summary>The top of the window: logo and name, and the window buttons in the app's own look.</summary>
public sealed partial class TitleHeader : UserControl
{
    private readonly ShellWindow _window;
    private readonly OverlappedPresenter? _presenter;

    public TitleHeader(ShellWindow window)
    {
        InitializeComponent();
        _window = window;
        _presenter = window.AppWindow.Presenter as OverlappedPresenter;
        var appWindow = window.AppWindow; // the window no longer has it when the header unloads on closing
        Loaded += (_, _) => appWindow.Changed += OnWindowChanged;
        Unloaded += (_, _) => appWindow.Changed -= OnWindowChanged;
        ActualThemeChanged += (_, _) => ShowTheme();
        Loaded += (_, _) => ShowTheme();
        ShowState();
    }

    public UIElement DragPart => DragArea;
    public FrameworkElement Tools => ThemeButton;

    private bool IsLight => ActualTheme == ElementTheme.Light;
    private void ShowTheme() => ThemeIcon.Glyph = IsLight ? "\uE708" : "\uE706"; // what a click brings: moon or sun

    private void Theme_Click(object sender, RoutedEventArgs e)
    {
        App.Current.Settings.ThemeMode = IsLight ? 1 : 0;
        App.Current.SettingsChanged();
    }

    private bool Maximized => _presenter?.State == OverlappedPresenterState.Maximized;

    private void OnWindowChanged(AppWindow sender, AppWindowChangedEventArgs e) { if (e.DidSizeChange || e.DidPresenterChange) ShowState(); }

    private void ShowState()
    {
        GrowIcon.Visibility = Maximized ? Visibility.Collapsed : Visibility.Visible;
        ShrinkIcon.Visibility = Maximized ? Visibility.Visible : Visibility.Collapsed;
        var name = Loc.T(Maximized ? "Window_Restore" : "Window_Maximize");
        AutomationProperties.SetName(MaximizeButton, name);
        ToolTipService.SetToolTip(MaximizeButton, name);
    }

    private void Minimize_Click(object sender, RoutedEventArgs e) => _presenter?.Minimize();
    private void Maximize_Click(object sender, RoutedEventArgs e) { if (Maximized) _presenter?.Restore(); else _presenter?.Maximize(); }
    private void Close_Click(object sender, RoutedEventArgs e) => _window.PutAway();
}
