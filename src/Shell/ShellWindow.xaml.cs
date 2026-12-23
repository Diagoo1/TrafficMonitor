using DevWinUI;
using Microsoft.UI.Composition.SystemBackdrops;
using Microsoft.UI.Windowing;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Media;
using Microsoft.UI.Xaml.Media.Animation;
using TrafficMonitor.Core;
using TrafficMonitor.Views;
using Windows.Graphics;

namespace TrafficMonitor.Shell;

/// <summary>The main window: navigation on the side, one page at a time.</summary>
public sealed partial class ShellWindow : Window
{
    public const string Dashboard = "dashboard", Processes = "processes", SpeedTest = "speedtest",
        History = "history", Connections = "connections", Settings = "settings", About = "about";

    private static readonly (string Group, (string Tag, string TextKey, string Glyph, Type Page)[] Pages)[] Groups =
    [
        ("Nav_GroupWatch",
        [
            (Dashboard, "Nav_Dashboard", "\uE80F", typeof(DashboardPage)),
            (Processes, "Nav_Processes", "\uE9F5", typeof(ProcessesPage)),
            (Connections, "Nav_Connections", "\uE839", typeof(ConnectionsPage)),
        ]),
        ("Nav_GroupUsage",
        [
            (SpeedTest, "Menu_SpeedTest", "\uEC4A", typeof(SpeedTestPage)),
            (History, "Nav_History", "\uE9D9", typeof(HistoryPage)),
        ]),
        ("Nav_GroupApp",
        [
            (Settings, "Nav_Settings", "\uE713", typeof(SettingsPage)),
            (About, "Nav_About", "\uE946", typeof(AboutPage)),
        ]),
    ];

    private const double PaneWidth = 212, CompactWidth = 48, ItemHeight = 36, CardMinHeight = 640; // the sizes Windows uses

    private NavigationView _nav = null!;
    private Frame _frame = null!;
    private TitleHeader _header = null!;
    private LiveCard _card = null!;
    private Tour? _tour;

    public ShellWindow()
    {
        InitializeComponent();
        ExtendsContentIntoTitleBar = true;
        AppWindow.TitleBar.PreferredHeightOption = TitleBarHeightOption.Collapsed; // the header has its own buttons
        Cloak(true); // until there is something to see
        AppWindow.SetIcon(Path.Combine(AppContext.BaseDirectory, "Assets", "Icons", "icon.ico"));
        Build();
        Navigate(Dashboard);
        ApplyBackdrop();
        Root.ActualThemeChanged += (_, _) => ApplyBackdrop();
        Accent.Changed += ApplyBackdrop;

        double scale = Native.GetDpiForWindow(WinRT.Interop.WindowNative.GetWindowHandle(this)) / 96.0;
        var area = DisplayArea.GetFromWindowId(AppWindow.Id, DisplayAreaFallback.Primary).WorkArea;
        int width = Math.Min((int)(1120 * scale), area.Width), height = Math.Min((int)(800 * scale), area.Height);
        AppWindow.MoveAndResize(new RectInt32(area.X + (area.Width - width) / 2, area.Y + (area.Height - height) / 2, width, height));
        if (AppWindow.Presenter is OverlappedPresenter p)
        {
            p.PreferredMinimumWidth = (int)(780 * scale);
            p.PreferredMinimumHeight = (int)(480 * scale);
        }
        AppWindow.Closing += (_, e) => { e.Cancel = true; PutAway(); };
        // Lets the page unload, so its timers and subscriptions stop with the window.
        Closed += (_, _) => { Accent.Changed -= ApplyBackdrop; Root.Children.Clear(); };
    }

    private void Build()
    {
        Title = Loc.T("AppName");
        var font = new FontFamily(Loc.FontFamily);
        var header = _header = new TitleHeader(this) { FontFamily = font };
        _card = new LiveCard();
        _frame = new Frame();
        _nav = new NavigationView
        {
            Content = _frame,
            PaneDisplayMode = NavigationViewPaneDisplayMode.Left, // always "open" for Windows; the menu gets narrower through its width, see SetPane
            IsBackButtonVisible = NavigationViewBackButtonVisible.Collapsed,
            IsSettingsVisible = false,
            PaneToggleButtonStyle = (Style)Root.Resources["HiddenToggle"], // keeps its place; MenuButton is on it
            OpenPaneLength = _paneOpen ? PaneWidth : CompactWidth,
            CompactPaneLength = CompactWidth,
            PaneFooter = _card,
            FontFamily = font,
        };
        Accent.Share(_nav, "NavigationView");
        // Every entry has the same size and place whether the menu is open or closed; only the texts go.
        _nav.Resources["NavigationViewCompactPaneLength"] = CompactWidth;
        _nav.Resources["NavigationViewItemOnLeftMinHeight"] = ItemHeight;
        _nav.Resources["NavigationViewItemOnLeftIconBoxHeight"] = 16.0;
        var paneMoves = new List<Action<bool>>();
        foreach (var (group, pages) in Groups)
        {
            // Closed, the title gives way to a fine line: the entries stay where they are.
            var text = new TextBlock { Text = Loc.T(group), FontFamily = font, FontSize = 12, Opacity = 0.7, Margin = new Thickness(16, 0, 0, 6), VerticalAlignment = VerticalAlignment.Bottom, TextWrapping = TextWrapping.NoWrap };
            var line = new Microsoft.UI.Xaml.Shapes.Rectangle { Width = 16, Height = 1, Margin = new Thickness(16, 0, 0, 0), HorizontalAlignment = HorizontalAlignment.Left, VerticalAlignment = VerticalAlignment.Center, Style = (Style)Root.Resources["Divider"] };
            text.OpacityTransition = new ScalarTransition { Duration = TimeSpan.FromMilliseconds(160) };
            line.OpacityTransition = new ScalarTransition { Duration = TimeSpan.FromMilliseconds(160) };
            void Title(bool open) => (text.Opacity, line.Opacity) = open ? (0.7, 0.0) : (0.0, 0.16);
            Title(_paneOpen);
            paneMoves.Add(Title);
            _nav.MenuItems.Add(new NavigationViewItemHeader { Content = new Grid { Children = { text, line } } });
            foreach (var page in pages)
            {
                var item = new NavigationViewItem { Content = Loc.T(page.TextKey), Tag = page.Tag, Icon = new FontIcon { Glyph = page.Glyph } };
                // Windows keeps 14 pixels free at the end of an entry. In the closed menu they come out of the icon and cut its side off.
                item.Loaded += (_, _) => { if (Look.All<Grid>(item).FirstOrDefault(g => g.Name == "ContentGrid") is { } row) row.Margin = new Thickness(0); };
                _nav.MenuItems.Add(item);
            }
        }
        // The window opens with the focus on the chosen entry, without the frame meant for the keyboard; Tab still brings it.
        _nav.Loaded += (_, _) => _nav.DispatcherQueue.TryEnqueue(() => (_nav.SelectedItem as NavigationViewItem)?.Focus(FocusState.Pointer));
        // The card needs an open menu and room under the entries.
        void ShowCard() => _card.Visibility = _paneOpen && _nav.ActualHeight >= CardMinHeight ? Visibility.Visible : Visibility.Collapsed;
        _card.Width = PaneWidth - _card.Margin.Left - _card.Margin.Right; // keeps its shape while the menu grows over it
        _card.HorizontalAlignment = HorizontalAlignment.Left;
        paneMoves.Add(_ => ShowCard());
        _nav.SizeChanged += (_, e) =>
        {
            // A narrow window has no room for the open menu.
            bool wasWide = e.PreviousSize.Width is 0 or >= WideEnough;
            if (wasWide != e.NewSize.Width >= WideEnough) SetPane(e.NewSize.Width >= WideEnough, glide: false);
            ShowCard();
        };
        _nav.SelectionChanged += (_, e) =>
        {
            if (e.SelectedItem is NavigationViewItem { Tag: string tag } item) 
            {
                PlacePill(glide: true);
                OpenSoon(tag);
            }
        };
        _nav.LayoutUpdated += (_, _) => PlacePill(glide: false);

        _pillY = double.NaN;
        Root.Children.Clear();
        Root.RowDefinitions.Clear();
        Root.RowDefinitions.Add(new RowDefinition { Height = GridLength.Auto });
        Root.RowDefinitions.Add(new RowDefinition());
        Grid.SetRow(_nav, 1);
        Root.Children.Add(header);
        Root.Children.Add(_nav);
        Grid.SetRow(Pill, 1);
        Root.Children.Add(Pill);
        Grid.SetRow(MenuButton, 1);
        Root.Children.Add(MenuButton);
        Look.MovesWindow(Root);
        MenuText.Text = Loc.T("MainWindow_Menu");
        MenuButton.FontFamily = font;
        paneMoves.Add(open => FitMenuButton(open, glide: true));
        paneMoves.Add(open =>
        {
            foreach (var item in _nav.MenuItems.OfType<NavigationViewItem>()) ToolTipService.SetToolTip(item, open ? null : item.Content);
        });
        _paneMoves = [.. paneMoves];
        _nav.Loaded += (_, _) => FitMenuButton(_paneOpen, glide: false);
        Microsoft.UI.Xaml.Automation.AutomationProperties.SetName(MenuButton, Loc.T("MainWindow_Menu"));
        ToolTipService.SetToolTip(MenuButton, Loc.T("MainWindow_Menu"));
        // Notifications of the app appear here while its window is open.
        _tour = null;
        Root.FlowDirection = Loc.FlowDirection;
        SetTitleBar(header.DragPart);
    }

    /// <summary>The button is a row of the menu like the others: with its text while the menu is open, the icon alone while it is closed.</summary>
    private void FitMenuButton(bool open, bool glide)
    {
        MenuButton.Width = (open ? PaneWidth : CompactWidth) - 8;
        MenuText.Opacity = open ? 1 : 0;
        glide &= new Windows.UI.ViewManagement.UISettings().AnimationsEnabled;
        // Three lines while it is closed, two and a half while it is open.
        var shorten = new DoubleAnimation { To = open ? 0.55 : 1, Duration = TimeSpan.FromMilliseconds(glide ? 220 : 0), EasingFunction = new CubicEase { EasingMode = EasingMode.EaseInOut } };
        Storyboard.SetTarget(shorten, LineBottom);
        Storyboard.SetTargetProperty(shorten, "ScaleX");
        new Storyboard { Children = { shorten } }.Begin();
    }

    private void Menu_Click(object sender, RoutedEventArgs e) => SetPane(!_paneOpen, glide: true);

    private const double WideEnough = 1008;
    private bool _paneOpen = true;
    private Action<bool>[] _paneMoves = [];
    private EventHandler<object>? _paneStep;

    /// <summary>Opens or closes the menu. The page gets its new width step by step, in the same picture as the menu:
    /// Windows' own way gives it the new width at once and pushes it into place afterwards, which leaves the far side empty for a moment.</summary>
    private void SetPane(bool open, bool glide)
    {
        if (open == _paneOpen) return;
        _paneOpen = open;
        foreach (var move in _paneMoves) move(open);
        double from = _nav.OpenPaneLength, to = open ? PaneWidth : CompactWidth, scale = Root.XamlRoot?.RasterizationScale ?? 1;
        if (_paneStep is not null) CompositionTarget.Rendering -= _paneStep;
        _paneStep = null;
        if (!glide || !new Windows.UI.ViewManagement.UISettings().AnimationsEnabled) { _nav.OpenPaneLength = to; return; }
        long start = System.Diagnostics.Stopwatch.GetTimestamp();
        _paneStep = (_, _) =>
        {
            double t = Math.Min(1, System.Diagnostics.Stopwatch.GetElapsedTime(start).TotalMilliseconds / 200);
            double eased = 1 - Math.Pow(1 - t, 3);
            _nav.OpenPaneLength = t >= 1 ? to : Math.Round((from + (to - from) * eased) * scale) / scale; // whole pixels keep the texts sharp
            if (t < 1) return;
            CompositionTarget.Rendering -= _paneStep;
            _paneStep = null;
        };
        CompositionTarget.Rendering += _paneStep;
    }

    // ---------- the first picture ----------

    private bool _cloaked;

    /// <summary>A cloaked window is there for Windows and gets drawn, but is not on the screen yet. Without this its empty black ground shows first.</summary>
    private unsafe void Cloak(bool on)
    {
        int value = on ? 1 : 0;
        Native.DwmSetWindowAttribute(WinRT.Interop.WindowNative.GetWindowHandle(this), 13, &value, sizeof(int));
        _cloaked = on;
    }

    /// <summary>The window is closed for the user, and kept, so that it is back at once. It waits on the first page, which stops the work of the others.</summary>
    public void PutAway()
    {
        AppWindow.Hide();
        foreach (var popup in VisualTreeHelper.GetOpenPopupsForXamlRoot(Root.XamlRoot).ToList())
            if (popup.Child is ContentDialog dialog) dialog.Hide(); else popup.IsOpen = false;
        CloseWelcome();
        Navigate(Dashboard);
        Open();
        App.Current.GreetingOver();
    }

    private bool _drawn;

    private async void ShowWhenDrawn()
    {
        if (_drawn)
        {
            // It kept its picture; only what changed while it was away needs a moment.
            await Task.Delay(40);
            if (_cloaked) Cloak(false);
            return;
        }
        long start = System.Diagnostics.Stopwatch.GetTimestamp();
        int drawn = 0;
        EventHandler<RenderedEventArgs> count = null!;
        count = (_, _) =>
        {
            bool ready = _frame.Content is FrameworkElement { IsLoaded: true, ActualHeight: > 0 };
            if (ready) drawn++;
            if (drawn < 3 && System.Diagnostics.Stopwatch.GetElapsedTime(start).TotalSeconds < 2) return;
            CompositionTarget.Rendered -= count;
            _drawn = true;
            Finish();
        };
        async void Finish()
        {
            if (_welcome is not null) await Task.Delay(130); // its scene starts empty
            if (_cloaked) Cloak(false);
        }
        CompositionTarget.Rendered += count;
    }

    private (Windows.UI.Color Ground, int Material)? _backdrop;

    /// <summary>The material behind the pages, from DevWinUI, in the chosen colour. Mica exists only on Windows 11; Windows 10 gets acrylic, which it does support.</summary>
    public void ApplyBackdrop()
    {
        bool light = Root.ActualTheme == ElementTheme.Light;
        var ground = Accent.Ground(light);
        int material = App.Current.Settings.WindowMaterial;
        if (material < 2 && !MicaController.IsSupported()) material = 2;
        if (_backdrop == (ground, material)) return;
        _backdrop = (ground, material);
        // Windows drops its material when the window is inactive or transparency is off; a chosen colour stays.
        double cover = material == 3 ? 1 : App.Current.Settings.WindowColor.Length == 0 ? 0 : 0.65;
        Root.Background = cover == 0 ? new SolidColorBrush(Microsoft.UI.Colors.Transparent) : new SolidColorBrush(ground) { Opacity = cover }; // never none: the window is moved by its free places
        SystemBackdrop = material switch
        {
            0 => new MicaSystemBackdrop { TintColor = ground, FallbackColor = ground, TintOpacity = light ? 0.5f : 0.8f, LuminosityOpacity = 1 },
            1 => new MicaSystemBackdrop(MicaKind.BaseAlt) { TintColor = ground, FallbackColor = ground, TintOpacity = light ? 0.5f : 0.4f, LuminosityOpacity = light ? 1 : 0.9f },
            2 => new AcrylicSystemBackdrop { TintColor = ground, FallbackColor = ground, TintOpacity = 0.6f, LuminosityOpacity = 0.86f },
            _ => null,
        };
    }

    // ---------- welcome and tour ----------

    /// <summary>Over the page and the menu, once each time the app starts, until it is turned off.</summary>
    public void Welcome()
    {
        var settings = App.Current.Settings;
        bool first = !settings.TourSeen;
        if (!settings.ShowWelcome && !first) return;
        var view = new WelcomeView(first) { FontFamily = new FontFamily(Loc.FontFamily) };
        _welcome = view;
        Grid.SetRow(view, 1); // the window buttons stay in reach
        Root.Children.Add(view);
        view.Finished += (page, tour) =>
        {
            if (_welcome != view) return;
            CloseWelcome();
            if (page is not null) Navigate(page);
            if (tour) { StartTour(); return; }
            if (first) { settings.TourSeen = true; App.Current.SettingsChanged(); }
            App.Current.GreetingOver();
        };
    }

    private WelcomeView? _welcome;

    private void CloseWelcome()
    {
        if (_welcome is not null) Root.Children.Remove(_welcome);
        _welcome = null;
        _tour?.Stop();
    }

    /// <summary>Points at the parts of the window one after the other.</summary>
    public async void StartTour()
    {
        Navigate(Dashboard);
        Open();
        SetPane(open: true, glide: true);
        await Task.Delay(450); // the page and the menu come to rest
        if (_frame.Content is not DashboardPage page) { App.Current.GreetingOver(); return; }
        if (_tour is null)
        {
            _tour = new Tour { FontFamily = new FontFamily(Loc.FontFamily) };
            Grid.SetRowSpan(_tour, 2);
            Root.Children.Add(_tour);
        }
        _tour.Begin([("Menu", _nav.MenuItems.OfType<NavigationViewItem>().First()), ("Live", _card), .. page.TourStops, ("Header", _header.Tools)]);
    }

    // The stock marker stretches between entries of different groups
    // and gets cut off on the way, so the window has its own, which only slides.
    private double _pillY = double.NaN;
    private readonly Vector3Transition _slide = new() { Duration = TimeSpan.FromMilliseconds(170) };

    private void PlacePill(bool glide)
    {
        if (_nav.SelectedItem is not NavigationViewItem { ActualHeight: > 0, IsLoaded: true } item) return;
        double y = item.TransformToVisual(_nav).TransformPoint(new Windows.Foundation.Point(0, (item.ActualHeight - Pill.Height) / 2)).Y;
        if (Math.Abs(y - _pillY) < 0.5) return;
        // Windows moves it on its own, from wherever it is, so it keeps up with quick changes and does not wait for the page.
        Pill.TranslationTransition = glide && !double.IsNaN(_pillY) && new Windows.UI.ViewManagement.UISettings().AnimationsEnabled ? _slide : null;
        _pillY = y;
        Pill.Translation = new System.Numerics.Vector3(0, (float)y, 0);
        Pill.Opacity = 1;
    }

    public void Navigate(string tag)
    {
        var items = _nav.MenuItems.OfType<NavigationViewItem>().ToList();
        _nav.SelectedItem = items.FirstOrDefault(i => (string)i.Tag == tag) ?? items[0];
    }

    private string? _next;

    /// <summary>The menu answers first and the page follows. Of several quick choices only the last page is opened.</summary>
    private void OpenSoon(string tag)
    {
        bool waiting = _next is not null;
        _next = tag;
        if (_frame.Content is null) { Open(); return; }
        if (!waiting) _nav.DispatcherQueue.TryEnqueue(Microsoft.UI.Dispatching.DispatcherQueuePriority.Low, Open);
    }

    private void Open()
    {
        if (_next is not { } tag) return;
        _next = null;
        var page = Groups.SelectMany(g => g.Pages).First(p => p.Tag == tag).Page;
        if (_frame.Content?.GetType() == page) return;
        _frame.Navigate(page, null, new SuppressNavigationTransitionInfo());
        _frame.BackStack.Clear();
        if (_frame.Content is not UIElement shown || !new Windows.UI.ViewManagement.UISettings().AnimationsEnabled) return;
        // A short rise that Windows draws by itself; the stock one takes three times as long.
        var visual = Microsoft.UI.Xaml.Hosting.ElementCompositionPreview.GetElementVisual(shown);
        Microsoft.UI.Xaml.Hosting.ElementCompositionPreview.SetIsTranslationEnabled(shown, true);
        var ease = visual.Compositor.CreateCubicBezierEasingFunction(new(0.1f, 0.9f), new(0.2f, 1));
        var rise = visual.Compositor.CreateScalarKeyFrameAnimation();
        rise.InsertKeyFrame(0, 14); rise.InsertKeyFrame(1, 0, ease); rise.Duration = TimeSpan.FromMilliseconds(180);
        var show = visual.Compositor.CreateScalarKeyFrameAnimation();
        show.InsertKeyFrame(0, 0.2f); show.InsertKeyFrame(1, 1, ease); show.Duration = TimeSpan.FromMilliseconds(140);
        visual.StartAnimation("Translation.Y", rise);
        visual.StartAnimation("Opacity", show);
    }

    /// <summary>Recreates the content in the current language, staying on the same page.</summary>
    public void Rebuild()
    {
        var tag = (_nav.SelectedItem as NavigationViewItem)?.Tag as string ?? Dashboard;
        Build();
        Navigate(tag);
    }

    public void ApplyTheme(ElementTheme theme)
    {
        Root.RequestedTheme = theme;
        AppWindow.TitleBar.PreferredTheme = theme switch
        {
            ElementTheme.Light => TitleBarTheme.Light, ElementTheme.Dark => TitleBarTheme.Dark, _ => TitleBarTheme.UseDefaultAppMode,
        };
    }

    public void BringToFront()
    {
        if (AppWindow.Presenter is OverlappedPresenter { State: OverlappedPresenterState.Minimized } p) p.Restore();
        if (!AppWindow.IsVisible) Cloak(true);
        Activate();
        if (_cloaked) ShowWhenDrawn();
        Native.SetForegroundWindow(WinRT.Interop.WindowNative.GetWindowHandle(this));
    }
}
