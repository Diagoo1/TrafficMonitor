using DevWinUI;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Automation;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Media;
using TrafficMonitor.Controls;
using TrafficMonitor.Core;
using TrafficMonitor.Models;
using TrafficMonitor.Services;

namespace TrafficMonitor.Views;

/// <summary>Changes on all tabs are collected in a draft. "Apply" saves them together; until then each can be taken back.</summary>
public sealed partial class SettingsPage : Page
{
    /// <summary>What the controls show and change, and how the settings were before.</summary>
    private readonly SettingsData _draft = new(), _before = new();
    private static string T(string key) => Loc.T(key);

    private Action? _updateEnabled, _sync;

    public SettingsPage()
    {
        InitializeComponent();
        NavigationCacheMode = Microsoft.UI.Xaml.Navigation.NavigationCacheMode.Required; // one page per window, not one per visit
        RegistrySettingsService.Copy(App.Current.Settings, _draft);
        RegistrySettingsService.Copy(App.Current.Settings, _before);

        Tab("Settings_General", "\uE713");
        Section("Options_Appearance");
        Choice("Options_Theme", "\uE708", [T("Options_ThemeLight"), T("Options_ThemeDark"), T("Options_ThemeAuto")], s => s.ThemeMode, (s, v) => s.ThemeMode = v);
        var accent = new AccentPicker(_draft, Edited);
        _sync += accent.Show;
        Card("Settings_Accent", "\uE790", accent, hint: "Settings_AccentHint");
        Track(s => (s.AccentColor, s.AccentColor2), (s, v) => (s.AccentColor, s.AccentColor2) = v, v => Swatch(v.Item1, v.Item2));
        var arrows = new ArrowPicker(_draft, Edited);
        _sync += arrows.Show;
        Card("Settings_Arrows", "\uE74A", arrows, hint: "Settings_ArrowsHint");
        Track(s => s.ArrowStyle, (s, v) => s.ArrowStyle = v, v => ArrowPicker.Pair(v, 18));
        Choice("Options_Language", "\uF2B7", [.. Loc.Languages.Select(l => l.Name)], s => Math.Max(0, Array.FindIndex(Loc.Languages, l => l.Code == s.Language)), (s, v) => s.Language = Loc.Languages[v].Code);
        FontCard("Settings_AppFont", "Sidra Pro", s => s.AppFont, (s, v) => s.AppFont = v, "Settings_FontHint");

        var ground = new BackgroundPicker(_draft, Edited);
        _sync += ground.Show;
        Card("Window_Color", "\uE771", ground, hint: "Window_ColorHint");
        Track(s => s.WindowColor, (s, v) => s.WindowColor = v, v => v.Length == 0 ? Words(T("Window_ColorDefault")) : Swatch(v, v));
        Choice("Window_Material", "\uE7B3", ["Mica", "Mica Alt", "Acrylic", T("Window_Plain")], s => s.WindowMaterial, (s, v) => s.WindowMaterial = v);

        Section("Options_Startup");
        Toggle("Options_StartWithWindows", "\uE7E8", s => s.StartWithWindows, (s, v) => s.StartWithWindows = v);
        if (!StartupService.IsInstalled) Toggle("Settings_Rights", "\uE7EF", s => s.AskRights, (s, v) => s.AskRights = v, "Settings_RightsHint"); // setup took care of it
        Toggle("Settings_StartHidden", "\uE73F", s => s.StartMinimized, (s, v) => s.StartMinimized = v, "Settings_StartHiddenHint");
        Toggle("Options_ShowTrayIcon", "\uE7F4", s => s.ShowTrayIcon, (s, v) => s.ShowTrayIcon = v, "Settings_TrayHint");

        Toggle("Settings_Welcome", "\uE76E", s => s.ShowWelcome, (s, v) => s.ShowWelcome = v, "Settings_WelcomeHint");
        var tour = new Button { Content = T("Settings_TourButton"), MinWidth = 120 };
        tour.Click += (_, _) => App.Current.StartTour();
        Card("Settings_Tour", "\uE897", tour, hint: "Settings_TourHint");

        Section("Update_Title");
        _group.Children.Add(new UpdateCard { Margin = new Thickness(0, 0, 0, 12) });
        Toggle("Update_Auto", "\uE896", s => s.AutoUpdate, (s, v) => s.AutoUpdate = v, "Update_AutoHint");

        Section("Settings_Restore");
        Card("Settings_Restore", "\uE777", RestoreButton(), hint: "Settings_RestoreHint");

        Tab("Options_Monitoring", "\uE9D9");
        Section("Options_Monitoring");
        Choice("Options_UpdateInterval", "\uE916", [Seconds(0.5), Seconds(1), Seconds(2), Seconds(5)],
            s => s.UpdateInterval switch { < 750 => 0, < 1500 => 1, < 3500 => 2, _ => 3 },
            (s, v) => s.UpdateInterval = ((int[])[500, 1000, 2000, 5000])[v]);
        Card("Options_NotifyTrafficReached", "\uE7BA", LimitEditor());
        Track(s => (s.TrafficTipEnable, s.TrafficTipValue, s.TrafficTipUnit), (s, v) => (s.TrafficTipEnable, s.TrafficTipValue, s.TrafficTipUnit) = v,
            v => Words(v.Item1 ? $"{v.Item2} {(v.Item3 == 1 ? "GB" : "MB")}" : T("Settings_Off")));

        Section("Options_NetSpeedUnit");
        Choice("Options_UnitKind", "\uE9D9", [T("Options_UnitByte"), T("Options_UnitBit")], s => s.UnitByte ? 0 : 1, (s, v) => s.UnitByte = v == 0);
        Choice("Options_UnitSelection", "\uE8EF", [T("Options_AutoUnit"), "KB/s · Kbps", "MB/s · Mbps"], s => s.SpeedUnit, (s, v) => s.SpeedUnit = v);
        Toggle("Options_SpeedShortMode", "\uE8E9", s => s.SpeedShortMode, (s, v) => s.SpeedShortMode = v);
        Toggle("Options_SeparateValueUnit", "\uE75D", s => s.SeparateValueUnit, (s, v) => s.SeparateValueUnit = v);

        Tab("Settings_TabWidget", "\uE7C4");
        Section("Settings_Behavior");
        Toggle("Settings_ShowWidget", "\uE7C4", s => !s.HideMainWindow, (s, v) => s.HideMainWindow = !v);
        Toggle("Options_AlwaysOnTop", "\uE840", s => s.AlwaysOnTop, (s, v) => s.AlwaysOnTop = v);
        Toggle("Options_LockWindowPos", "\uE72E", s => s.LockWindowPos, (s, v) => s.LockWindowPos = v);
        Toggle("Options_HideMainWindowFullscreen", "\uE740", s => s.HideMainWindowFullscreen, (s, v) => s.HideMainWindowFullscreen = v);
        Toggle("Options_MousePenetrate", "\uE8B0", s => s.MousePenetrate, (s, v) => s.MousePenetrate = v, "Settings_ClickThroughHint");
        Toggle("Options_SwapUpDown", "\uE8CB", s => s.SwapUpDown, (s, v) => s.SwapUpDown = v);
        Toggle("Options_ShowToolTip", "\uE946", s => s.ShowToolTip, (s, v) => s.ShowToolTip = v);
        Choice("Options_DoubleClickAction", "\uE8B0", [T("Options_OpenConnectionDetails"), T("Options_OpenHistoricalTraffic"), T("Options_OpenOptions"), T("Options_OpenTaskManager"), T("Options_DoNothing")],
            s => s.DoubleClickAction, (s, v) => s.DoubleClickAction = v);
        Section("Options_Appearance");
        Card("Options_Opacity", "\uE706", OpacitySlider());
        Track(s => s.WindowOpacity, (s, v) => s.WindowOpacity = v, v => Words($"{v * 100:0}%"));
        Toggle("Options_BackgroundTransparent", "\uE7B3", s => s.WindowBgTransparent, (s, v) => s.WindowBgTransparent = v);
        Toggle("Settings_CustomColors", "\uE790", s => s.UseCustomColors, (s, v) => s.UseCustomColors = v);
        ColorCard("Options_TextColor", "\uE8D3", s => s.TextColorHex, (s, v) => s.TextColorHex = v, () => _draft.UseCustomColors);
        ColorCard("Options_BackgroundColor", "\uE771", s => s.BackColorHex, (s, v) => s.BackColorHex = v, () => _draft.UseCustomColors && !_draft.WindowBgTransparent);
        FontCard("Options_Font", T("Settings_DefaultFont"), s => s.UseCustomFont ? s.FontName : "", (s, v) => { s.UseCustomFont = v.Length > 0; if (v.Length > 0) s.FontName = v; });
        Number("Settings_FontSize", "\uE8E9", 8, 16, s => s.FontSize, (s, v) => s.FontSize = v);

        Tab("Settings_TabTaskbar", "\uE90E");
        Section("Settings_Position");
        Toggle("Options_ShowTaskbarWindow", "\uE90E", s => s.ShowTaskbarWindow, (s, v) => s.ShowTaskbarWindow = v);
        Toggle("Options_TaskbarWindowOnLeft", "\uE90C", s => s.TaskbarOnLeft, (s, v) => s.TaskbarOnLeft = v, "Settings_OnLeftHint");
        Number("Options_HorizontalOffset", "\uE8AB", -2000, 2000, s => s.TaskbarOffsetX, (s, v) => s.TaskbarOffsetX = v);
        Number("Options_VerticalOffset", "\uE8CB", -50, 50, s => s.TaskbarOffsetY, (s, v) => s.TaskbarOffsetY = v);
        Section("Options_Appearance");
        Toggle("Options_SwapUpDown", "\uE8CB", s => s.TaskbarSwapUpDown, (s, v) => s.TaskbarSwapUpDown = v);
        Toggle("Options_ShowArrows", "\uE74A", s => s.TaskbarShowArrows, (s, v) => s.TaskbarShowArrows = v);
        Toggle("Options_SpeedShortMode", "\uE8E9", s => s.TaskbarShortMode, (s, v) => s.TaskbarShortMode = v);
        Toggle("Options_SeparateValueUnit", "\uE75D", s => s.TaskbarSeparateValueUnit, (s, v) => s.TaskbarSeparateValueUnit = v);
        Choice("Options_DigitsNumber", "\uE8EF", ["3", "4", "5"], s => s.DigitsNumber - 3, (s, v) => s.DigitsNumber = v + 3);
        Toggle("Options_ShowToolTip", "\uE946", s => s.TaskbarShowToolTip, (s, v) => s.TaskbarShowToolTip = v);
        Choice("Options_DoubleClickAction", "\uE8B0", [T("Options_OpenConnectionDetails"), T("Options_OpenHistoricalTraffic"), T("Options_OpenOptions"), T("Options_DoNothing")],
            s => s.TaskbarDoubleClickAction, (s, v) => s.TaskbarDoubleClickAction = v);

        Search.Find = Find;
        Search.Chosen += Reveal;
        Tabs.SelectedIndex = 0;
        Refresh();
        // The tray menu can change some of these while another page is open.
        Loaded += (_, _) => { App.Current.SettingsApplied += TakeOver; TakeOver(); Prepare(); };
        Unloaded += (_, _) => App.Current.SettingsApplied -= TakeOver;
    }

    private bool _prepared;

    /// <summary>The other tabs get ready bit by bit while nothing else is going on, so they are there at once when chosen.</summary>
    private async void Prepare()
    {
        if (_prepared) return;
        _prepared = true;
        await Task.Delay(250);
        foreach (var panel in Root.Children.OfType<StackPanel>().ToList())
            foreach (var card in panel.Children.OfType<StackPanel>().SelectMany(g => g.Children).ToList())
            {
                var turn = new TaskCompletionSource();
                if (!DispatcherQueue.TryEnqueue(Microsoft.UI.Dispatching.DispatcherQueuePriority.Low, turn.SetResult)) return;
                await turn.Task;
                if (!IsLoaded) { _prepared = false; return; }
                if (panel.Visibility == Visibility.Collapsed) card.Measure(new Windows.Foundation.Size(Math.Max(300, Root.ActualWidth), double.PositiveInfinity));
            }
    }

    private static string Seconds(double s) => Loc.T("Settings_Seconds", s);

    private StackPanel _panel = null!;
    private StackPanel _group = null!;

    private void Tab(string key, string glyph)
    {
        var panel = _panel = new StackPanel { Visibility = Tabs.Items.Count == 0 ? Visibility.Visible : Visibility.Collapsed };
        Root.Children.Add(panel);
        Tabs.Add(key, glyph);
    }

    private void Tabs_Changed(object sender, SelectionChangedEventArgs e)
    {
        for (int i = 0; i < Root.Children.Count; i++)
            Root.Children[i].Visibility = i == Math.Max(0, Tabs.SelectedIndex) ? Visibility.Visible : Visibility.Collapsed;
        Scroller.ChangeView(null, 0, null, disableAnimation: true);
    }

    private void Section(string key) => _panel.Children.Add(_group = new StackPanel { Margin = new Thickness(0, 14, 0, 0), Children = { new TextBlock { Text = T(key), Style = (Style)Application.Current.Resources["BodyStrongTextBlockStyle"] } } });

    private void Card(string key, string glyph, FrameworkElement content, Func<bool>? enabled = null, string? hint = null)
    {
        var card = new AppCard { Title = T(key).TrimEnd(':'), HeaderIcon = AppCard.AccentIcon(glyph), Inner = content, Margin = new Thickness(0, 0, 0, 12) };
        if (hint is not null) card.Description = T(hint);
        if (enabled is not null) _updateEnabled += () => card.IsEnabled = enabled();
        Microsoft.UI.Xaml.Automation.AutomationProperties.SetName(content, T(key).TrimEnd(':'));
        _group.Children.Add(card);
        if (content is ComboBox or DropDownButton) Look.StillArrow(content);
        _found.Add((T(key).TrimEnd(':'), glyph, _panel, card));
    }

    // ---------- search ----------

    private readonly List<(string Name, string Glyph, StackPanel Tab, AppCard Card)> _found = [];

    /// <summary>Every setting at first, fewer while typing. Names that start with the text come first; some names are on two tabs, so the tab is shown with them.</summary>
    private IEnumerable<QuickSearch.Entry> Find(string[] words) => _found
        .Where(f => words.All(w => f.Name.Contains(w, StringComparison.CurrentCultureIgnoreCase)))
        .OrderByDescending(f => words.Length > 0 && f.Name.StartsWith(words[0], StringComparison.CurrentCultureIgnoreCase))
        .Select(f => new QuickSearch.Entry(f.Name, (string)((SegmentedToggleItem)Tabs.Items[Root.Children.IndexOf(f.Tab)]).Content, f.Glyph, f.Card));

    private void Reveal(object key)
    {
        var (_, _, tab, card) = _found.First(f => ReferenceEquals(f.Card, key));
        Tabs.SelectedIndex = Root.Children.IndexOf(tab);
        (Microsoft.UI.Xaml.Input.FocusManager.FindFirstFocusableElement(card) as Control)?.Focus(FocusState.Programmatic);
        // After the tab has been shown and gone to its top.
        DispatcherQueue.TryEnqueue(Microsoft.UI.Dispatching.DispatcherQueuePriority.Low, () =>
        {
            Scroller.UpdateLayout();
            double y = card.TransformToVisual(Root).TransformPoint(default).Y;
            Scroller.ChangeView(null, Math.Max(0, y - Scroller.ViewportHeight * 0.3), null);
            Flash(card);
        });
    }

    /// <summary>The card that was looked for glows for a moment.</summary>
    private static async void Flash(AppCard card)
    {
        for (int i = 0; i < 3; i++)
        {
            card.Glow(true);
            await Task.Delay(350);
            card.Glow(false);
            await Task.Delay(180);
        }
    }

    // ---------- changes that wait ----------

    private sealed record Setting(string Name, string Glyph, StackPanel Tab, Func<bool> Changed, Func<FrameworkElement> Was, Func<FrameworkElement> Becomes, Action Undo);

    private readonly List<Setting> _settings = [];
    private bool _syncing;

    /// <summary>For the card made last: when it counts as changed, how its values are shown in the list, and how it goes back.</summary>
    private void Track<T>(Func<SettingsData, T> get, Action<SettingsData, T> set, Func<T, FrameworkElement> show)
    {
        var (name, glyph, tab, _) = _found[^1];
        _settings.Add(new Setting(name, glyph, tab, () => !Equals(get(_draft), get(_before)), () => show(get(_before)), () => show(get(_draft)), () => set(_draft, get(_before))));
    }

    private static TextBlock Words(string text) => new() { Text = text, FontSize = 12, TextTrimming = TextTrimming.CharacterEllipsis, VerticalAlignment = VerticalAlignment.Center };
    private static Border Swatch(string start, string end) => new() { Width = 34, Height = 14, CornerRadius = new CornerRadius(7), Background = AccentPicker.Fill(start, end), VerticalAlignment = VerticalAlignment.Center };

    private void Edited() { if (!_syncing) Refresh(); }

    private void Refresh()
    {
        _updateEnabled?.Invoke();
        int count = _settings.Count(s => s.Changed());
        ApplyButton.IsEnabled = count > 0;
        ApplyText.Text = T("Settings_Apply");
        ApplyIcon.Visibility = Visibility.Collapsed;
        CountBubble.Visibility = ChangesButton.Visibility = count > 0 ? Visibility.Visible : Visibility.Collapsed;
        CountText.Text = count.ToString();
        var spoken = Loc.T("Settings_Changes", count);
        AutomationProperties.SetName(ApplyButton, count > 0 ? $"{T("Settings_Apply")}, {spoken}" : T("Settings_Apply"));
        AutomationProperties.SetName(ChangesButton, spoken);
        ToolTipService.SetToolTip(ChangesButton, spoken);
    }

    /// <summary>Every control shows what the draft says.</summary>
    private void Sync()
    {
        _syncing = true;
        _sync?.Invoke();
        _syncing = false;
        Refresh();
    }

    /// <summary>The tray menu, the dashboard and the title bar can change some of these too.</summary>
    private void TakeOver()
    {
        if (_applying) return;
        RegistrySettingsService.Rebase(_draft, _before, App.Current.Settings);
        Sync();
    }

    private bool _applying;

    private void Apply_Click(object sender, RoutedEventArgs e)
    {
        ChangesFlyout.Hide();
        if (_draft.StartWithWindows != _before.StartWithWindows && !StartupService.Apply(_draft.StartWithWindows))
        {
            App.Current.Notify(T("Common_Error"), T("Settings_StartupDenied"), GrowlCardSeverity.Error);
            _draft.StartWithWindows = _before.StartWithWindows;
        }
        bool rebuild = _draft.Language != _before.Language || _draft.AppFont != _before.AppFont, arrows = _draft.ArrowStyle != _before.ArrowStyle;
        var live = App.Current.Settings;
        RegistrySettingsService.Commit(_draft, _before, live);
        // Deferred: this makes a new page, which must not happen inside an event of the old one.
        if (rebuild) { DispatcherQueue.TryEnqueue(() => { App.Current.ChangeLanguage(live.Language); if (arrows) Arrows.RaiseChanged(); }); return; }

        _applying = true;
        if (arrows) Arrows.RaiseChanged();
        App.Current.SettingsChanged();
        _applying = false;
        App.Current.SweepFonts();
        RegistrySettingsService.Copy(live, _before);
        RegistrySettingsService.Copy(live, _draft);
        Sync();
        ShowApplied();
    }

    private int _applied;

    private async void ShowApplied()
    {
        int mine = ++_applied;
        ApplyText.Text = T("Settings_Applied");
        ApplyIcon.Visibility = Visibility.Visible;
        await Task.Delay(1800);
        if (mine == _applied) Refresh();
    }

    private void Changes_Opening(object sender, object e)
    {
        ChangesList.Children.Clear();
        ChangesList.FlowDirection = Loc.FlowDirection;
        foreach (var setting in _settings.Where(s => s.Changed()))
        {
            var place = (string)((SegmentedToggleItem)Tabs.Items[Root.Children.IndexOf(setting.Tab)]).Content;
            var values = new StackPanel { Orientation = Orientation.Horizontal, Spacing = 7, Children = { Words(place + " ·"), setting.Was(), new FontIcon { Glyph = Loc.IsRtl ? "\uE72B" : "\uE72A", FontSize = 10, Opacity = 0.6 }, setting.Becomes() } };
            values.Children[0].Opacity = values.Children[1].Opacity = 0.6;
            var texts = new StackPanel { Spacing = 4, VerticalAlignment = VerticalAlignment.Center, Children = { new TextBlock { Text = setting.Name, FontWeight = Microsoft.UI.Text.FontWeights.SemiBold, FontSize = 13, TextTrimming = TextTrimming.CharacterEllipsis }, values } };
            var undo = new Button { Width = 32, Height = 32, Padding = new Thickness(0), Content = new FontIcon { Glyph = "\uE7A7", FontSize = 13 }, VerticalAlignment = VerticalAlignment.Center };
            AutomationProperties.SetName(undo, $"{T("Settings_Undo")}: {setting.Name}");
            ToolTipService.SetToolTip(undo, T("Settings_Undo"));
            undo.Click += (_, _) =>
            {
                setting.Undo();
                Sync();
                if (_settings.Any(s => s.Changed())) Changes_Opening(sender, e); else ChangesFlyout.Hide();
            };
            var line = new Grid { ColumnSpacing = 12, Padding = new Thickness(0, 7, 0, 7) };
            foreach (var width in (GridLength[])[new GridLength(20), new GridLength(1, GridUnitType.Star), GridLength.Auto]) line.ColumnDefinitions.Add(new ColumnDefinition { Width = width });
            FrameworkElement[] parts = [new FontIcon { Glyph = setting.Glyph, FontSize = 16 }, texts, undo];
            for (int i = 0; i < parts.Length; i++) { Grid.SetColumn(parts[i], i); line.Children.Add(parts[i]); }
            ChangesList.Children.Add(line);
        }
        foreach (var text in Texts(ChangesList)) text.FontFamily = new FontFamily(Loc.FontFamily);
    }

    private static IEnumerable<TextBlock> Texts(Panel panel) => panel.Children.SelectMany(c => c switch { TextBlock t => [t], Panel p => Texts(p), _ => Enumerable.Empty<TextBlock>() });

    private void UndoAll_Click(object sender, RoutedEventArgs e)
    {
        ChangesFlyout.Hide();
        RegistrySettingsService.Copy(_before, _draft);
        Sync();
    }

    // ---------- the kinds of settings ----------

    private void Toggle(string key, string glyph, Func<SettingsData, bool> get, Action<SettingsData, bool> set, string? hint = null)
    {
        var toggle = new ToggleSwitch { IsOn = get(_draft) };
        toggle.Toggled += (_, _) => { if (_syncing) return; set(_draft, toggle.IsOn); Edited(); };
        _sync += () => toggle.IsOn = get(_draft);
        Card(key, glyph, toggle, hint: hint);
        Track(get, set, v => Words(T(v ? "Settings_On" : "Settings_Off")));
    }

    private void Choice(string key, string glyph, string[] items, Func<SettingsData, int> get, Action<SettingsData, int> set)
    {
        var box = new ComboBox { MinWidth = 200, ItemsSource = items, SelectedIndex = get(_draft) };
        box.SelectionChanged += (_, _) => { if (_syncing || box.SelectedIndex < 0) return; set(_draft, box.SelectedIndex); Edited(); };
        _sync += () => box.SelectedIndex = get(_draft);
        Card(key, glyph, box);
        Track(get, set, v => Words(items[v]));
    }

    private void Number(string key, string glyph, int min, int max, Func<SettingsData, int> get, Action<SettingsData, int> set)
    {
        Card(key, glyph, NumberEditor(min, max, get, set));
        Track(get, set, v => Words(v.ToString()));
    }

    private NumberBox NumberEditor(int min, int max, Func<SettingsData, int> get, Action<SettingsData, int> set)
    {
        var box = new NumberBox { Minimum = min, Maximum = max, Value = get(_draft), SpinButtonPlacementMode = NumberBoxSpinButtonPlacementMode.Inline, MinWidth = 150, CornerRadius = new CornerRadius(8) };
        box.ValueChanged += (_, e) =>
        {
            if (_syncing) return;
            if (double.IsNaN(e.NewValue)) { box.Value = get(_draft); return; } // cleared: put the old number back
            set(_draft, (int)e.NewValue);
            Edited();
        };
        _sync += () => box.Value = get(_draft);
        return box;
    }

    private void FontCard(string key, string usual, Func<SettingsData, string> get, Action<SettingsData, string> set, string? hint = null)
    {
        var picker = new FontChooser(usual, () => get(_draft), v => { set(_draft, v); Edited(); });
        _sync += picker.Sync;
        Card(key, "\uE8D2", picker, hint: hint);
        Track(get, set, v => Words(v.Length == 0 ? usual : v));
    }

    private static Button RestoreButton()
    {
        var button = new Button { Content = T("Settings_RestoreButton"), MinWidth = 120 };
        button.Click += async (_, _) =>
        {
            var dialog = Look.Capsules(new ContentDialog
            {
                XamlRoot = button.XamlRoot, RequestedTheme = button.ActualTheme,
                FlowDirection = Loc.IsRtl ? FlowDirection.RightToLeft : FlowDirection.LeftToRight,
                Title = T("Settings_RestoreAsk"), Content = new TextBlock { Text = T("Settings_RestoreHint"), TextWrapping = TextWrapping.Wrap },
                PrimaryButtonText = T("Settings_RestoreButton"), CloseButtonText = T("Settings_RestoreCancel"), DefaultButton = ContentDialogButton.Close,
                PrimaryButtonStyle = (Style)Application.Current.Resources["DialogButton"], CloseButtonStyle = (Style)Application.Current.Resources["DialogMainButton"],
            });
            if (await dialog.ShowAsync() == ContentDialogResult.Primary) App.Current.RestoreDefaults();
        };
        return button;
    }

    private StackPanel LimitEditor()
    {
        var amount = NumberEditor(1, 1_000_000, s => s.TrafficTipValue, (s, v) => s.TrafficTipValue = v);
        var unit = new ComboBox { ItemsSource = (string[])["MB", "GB"], SelectedIndex = _draft.TrafficTipUnit };
        unit.SelectionChanged += (_, _) => { if (_syncing || unit.SelectedIndex < 0) return; _draft.TrafficTipUnit = unit.SelectedIndex; Edited(); };
        var toggle = new ToggleSwitch { IsOn = _draft.TrafficTipEnable, OnContent = "", OffContent = "", MinWidth = 0 };
        toggle.Toggled += (_, _) => { if (_syncing) return; _draft.TrafficTipEnable = toggle.IsOn; Edited(); };
        _sync += () => (unit.SelectedIndex, toggle.IsOn) = (_draft.TrafficTipUnit, _draft.TrafficTipEnable);
        _updateEnabled += () => amount.IsEnabled = unit.IsEnabled = _draft.TrafficTipEnable;
        foreach (var part in (FrameworkElement[])[amount, unit, toggle]) part.VerticalAlignment = VerticalAlignment.Center;
        return new StackPanel { Orientation = Orientation.Horizontal, Spacing = 8, Children = { amount, unit, toggle } };
    }

    private Slider OpacitySlider()
    {
        var slider = new Slider { Minimum = 30, Maximum = 100, Width = 200, Value = _draft.WindowOpacity * 100 };
        slider.ValueChanged += (_, e) => { if (_syncing) return; _draft.WindowOpacity = e.NewValue / 100; Edited(); };
        _sync += () => slider.Value = _draft.WindowOpacity * 100;
        return slider;
    }

    private void ColorCard(string key, string glyph, Func<SettingsData, string> get, Action<SettingsData, string> set, Func<bool> enabled)
    {
        var swatch = new Border { Width = 64, Height = 20, CornerRadius = new CornerRadius(5) };
        void Show() => swatch.Background = AccentPicker.Fill(get(_draft), get(_draft));
        Show();
        ColorPicker? picker = null; // heavy, so only when it is wanted
        var flyout = new Flyout();
        flyout.Opening += (_, _) =>
        {
            flyout.Content = picker ??= new ColorPicker { IsAlphaEnabled = true };
            picker.Color = ColorText.Parse(get(_draft), Microsoft.UI.Colors.White);
        };
        // Taken when the picker closes, not on every pixel of a drag.
        flyout.Closed += (_, _) =>
        {
            var color = picker!.Color;
            if (color == ColorText.Parse(get(_draft), Microsoft.UI.Colors.White)) return;
            set(_draft, ColorText.ToHex(color));
            Show();
            Edited();
        };
        _sync += Show;
        Card(key, glyph, new DropDownButton { Content = swatch, Flyout = flyout }, enabled);
        Track(get, set, v => Swatch(v, v));
    }
}
