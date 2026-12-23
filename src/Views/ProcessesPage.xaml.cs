using System.Collections.ObjectModel;
using System.ComponentModel;
using DevWinUI;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Controls.Primitives;
using Microsoft.UI.Xaml.Input;
using Microsoft.UI.Xaml.Media;
using Microsoft.UI.Xaml.Media.Imaging;
using TrafficMonitor.Controls;
using TrafficMonitor.Core;
using TrafficMonitor.Services;
using TrafficMonitor.Shell;

namespace TrafficMonitor.Views;

/// <summary>One program: all processes started from the same file.</summary>
public sealed record ProgramTraffic(string Key, string Name, string Description, string? Path, int[] Pids, int Connections, double Upload, double Download, long Total)
{
    /// <summary>All its files; more than one only for a package.</summary>
    public string[] Paths { get; init; } = Path is null ? [] : [Path];

    public bool IsUnnamed => Key == ProgramHistory.Unidentified;

    /// <summary>What has to be said about its number, if anything. The services of Windows share one file, which the record does not name.</summary>
    public string? Info => IsUnnamed ? "Unnamed" : Path?.EndsWith(@"\svchost.exe", StringComparison.OrdinalIgnoreCase) == true ? "Service" : null;

    public static IEnumerable<ProgramTraffic> From(IEnumerable<ProcessTraffic> processes) =>
        processes.GroupBy(p => WindowsUsage.KeyOf(p.Path ?? p.Name), StringComparer.OrdinalIgnoreCase).Select(g =>
        {
            var first = g.OrderBy(p => p.Path, StringComparer.OrdinalIgnoreCase).First(); // the same one each time
            return new ProgramTraffic(g.Key, first.Name, first.Description, first.Path, [.. g.Select(p => p.Pid).Order()],
                g.Sum(p => p.Connections), g.Sum(p => p.Upload), g.Sum(p => p.Download), g.Sum(p => p.Total))
                { Paths = [.. g.Select(p => p.Path).OfType<string>().Distinct(StringComparer.OrdinalIgnoreCase)] };
        });
}

/// <summary>One line of the table. When the order changes the lines stay and show other programs, so nothing flickers.</summary>
public sealed partial class ProcessRow : INotifyPropertyChanged
{
    public event PropertyChangedEventHandler? PropertyChanged;
    public ProgramTraffic? Program { get; private set; }
    public string Description => Program?.Description ?? "";
    public string BlockText { get; private set; } = "";
    public Visibility BlockVisibility => BlockText.Length > 0 ? Visibility.Visible : Visibility.Collapsed;
    public ProgramKind Kind { get; private set; }
    public Visibility WarnVisibility => ProgramControl.IsSystem(Program?.Path) && BlockText.Length == 0 ? Visibility.Visible : Visibility.Collapsed;
    public string InfoTopic => Program?.Info ?? "Usage";
    public Visibility InfoVisibility => Program?.Info is null ? Visibility.Collapsed : Visibility.Visible;
    public Visibility NamedVisibility => Program?.IsUnnamed == true ? Visibility.Collapsed : Visibility.Visible;
    public bool Chosen { get; private set; }
    public Visibility ChosenVisibility => Chosen ? Visibility.Visible : Visibility.Collapsed;
    public void Choose(bool chosen) { if (Chosen == chosen) return; Chosen = chosen; Raise(nameof(ChosenVisibility)); Raise(nameof(HoverOpacity)); }
    private bool _hover;
    public double HoverOpacity => _hover && !Chosen ? 1 : 0;
    public void Hover(bool on) { if (_hover == on) return; _hover = on; Raise(nameof(HoverOpacity)); }
    public double IconOpacity => BlockText.Length > 0 ? 0.45 : 1;
    public string Connections { get; private set; } = "";
    public string Download { get; private set; } = "";
    public string Upload { get; private set; } = "";
    public string Usage { get; private set; } = "";
    public double Share { get; private set; }
    public double DownOpacity { get; private set; } = 1;
    public double UpOpacity { get; private set; } = 1;
    public ImageSource? Icon { get; private set; }

    public void SetIcon(ImageSource? icon) { Icon = icon; Raise(nameof(Icon)); }

    public void Update(ProgramTraffic now, bool hasSpeeds, double top, ProgramControl.Block? block)
    {
        var settings = App.Current.Settings;
        Program = now;
        Kind = ProgramKinds.Of(now.Path, now.Key);
        BlockText = TextOf(block);
        Connections = now.IsUnnamed ? "–" : now.Connections.ToString();
        hasSpeeds &= !now.IsUnnamed;
        // Without rights the columns stay where they are, and the bar above tells how to fill them.
        Download = hasSpeeds ? Format.Speed(now.Download, settings) : "–";
        Upload = hasSpeeds ? Format.Speed(now.Upload, settings) : "–";
        Usage = hasSpeeds || now.Total > 0 ? Format.Size(now.Total) : "–"; // from Windows' record, also without rights
        Share = top > 0 ? 100 * now.Total / top : 0;
        DownOpacity = now.Download > 0 ? 1 : 0.45; // quiet programs step back
        UpOpacity = now.Upload > 0 ? 1 : 0.45;
        Raise(null);
    }

    public static string TextOf(ProgramControl.Block? block) => block is null ? "" : block.Restart ? Loc.T("Processes_BlockedRestart")
        : block.Until is { } until ? Loc.T("Processes_BlockedUntil", When(until.ToLocalTime())) : Loc.T("Processes_Blocked");

    public static string When(DateTime time) => (time.Date == DateTime.Today ? "" : time.ToString(time.Date <= DateTime.Today.AddDays(6) ? "dddd " : "d MMMM ", Loc.Culture)) + time.ToString("t", Loc.Culture);

    private void Raise(string? name) => PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(name));
}

public sealed partial class ProcessesPage : Page
{
    private static readonly TimeSpan ReorderEvery = TimeSpan.FromSeconds(4), KeepFor = TimeSpan.FromSeconds(20);
    private static readonly Dictionary<string, ImageSource?> Icons = new(StringComparer.OrdinalIgnoreCase);

    private readonly ObservableCollection<ProcessRow> _rows = [];
    private readonly Dictionary<string, DateTime> _seen = new(StringComparer.OrdinalIgnoreCase);
    private ProcessNetworkService? _service;
    private List<ProgramTraffic> _latest = [];
    private Dictionary<string, ProgramControl.Block> _blocked = [];
    private readonly System.Collections.Concurrent.ConcurrentDictionary<string, ProgramTraffic> _offline = new(StringComparer.OrdinalIgnoreCase);
    private string _sort = "";
    private bool _descending = true, _pointerOver;
    private DateTime _ordered, _blocksRead;

    public ProcessesPage()
    {
        InitializeComponent();
        NavigationCacheMode = Microsoft.UI.Xaml.Navigation.NavigationCacheMode.Required; // one page per window, not one per visit
        List.ItemsSource = _rows;
        AdminBar.IsOpen = !Environment.IsPrivilegedProcess; // before it is shown, or it would push the table down
        Loaded += (_, _) =>
        {
            _blocked = ProgramControl.BlockedPrograms();
            _service = App.Current.Programs;
            _service.Updated += OnUpdated;
            // What is known already is there in the first picture; the measuring goes on from it.
            if (_service.Latest is { } known) Take(known);
            App.Current.Record.Updated += OnRecord;
            _ = Task.Run(OnRecord);
            if (_sort.Length == 0) SortBy("Usage"); else Render(reorder: true);
            _service.Watching = true;
        };
        Unloaded += (_, _) => { if (_service is null) return; _service.Watching = false; _service.Updated -= OnUpdated; _service = null; App.Current.Record.Updated -= OnRecord; };
    }

    private const long WorthALine = 10_000_000;
    private List<ProgramTraffic> _closed = []; // used the internet today and do not now

    /// <summary>On a thread of its own: reading the names of many files takes a moment.</summary>
    private void OnRecord()
    {
        var closed = new List<ProgramTraffic>();
        foreach (var (key, day) in App.Current.Programs.History.Today())
        {
            if (day.TotalBytes < WorthALine) continue;
            if (key == ProgramHistory.Unidentified) { closed.Add(new ProgramTraffic(key, Loc.T("Processes_Unnamed"), Loc.T("Processes_Unnamed"), null, [], 0, 0, 0, day.TotalBytes)); continue; }
            var program = day.Program;
            closed.Add((program.Contains('\\') ? Offline(program) : new ProgramTraffic(key, PackageName(program), PackageName(program), null, [], 0, 0, 0, 0)) with { Total = day.TotalBytes });
        }
        DispatcherQueue.TryEnqueue(() => _closed = closed);
    }

    /// <summary>"Maker.SomeApp_8wekyb3d8bbwe" is all that is known of a Store app that is closed.</summary>
    private static string PackageName(string family) => family.Split('_')[0].Split('.')[^1];

    private void OnUpdated(List<ProcessTraffic> data)
    {
        // A block can end by itself, through Windows.
        var blocked = DateTime.UtcNow - _blocksRead > TimeSpan.FromSeconds(4) ? ProgramControl.BlockedPrograms() : null;
        if (blocked is not null) _blocksRead = DateTime.UtcNow;
        DispatcherQueue.TryEnqueue(() => { if (blocked is not null) _blocked = blocked; OnUpdatedHere(data); });
    }

    private void OnUpdatedHere(List<ProcessTraffic> data)
    {
        if (_service is null) return;
        Take(data);
        Render(reorder: _rows.Count == 0 || !_pointerOver && DateTime.UtcNow - _ordered >= ReorderEvery);
    }

    private void Take(List<ProcessTraffic> data)
    {
        var now = DateTime.UtcNow;
        var used = App.Current.Programs.History.Today();
        var programs = ProgramTraffic.From(data).Select(p => p with { Total = used.TryGetValue(p.Key, out var day) ? day.TotalBytes : 0 }).ToList();
        foreach (var p in programs) _seen[p.Key] = now;
        // A program whose connection closed usually opens another one: it stays for a while instead of jumping out and back in.
        var gone = _latest.Where(p => _seen.TryGetValue(p.Key, out var last) && last != now && now - last < KeepFor)
            .Select(p => p with { Upload = 0, Download = 0, Connections = 0 }).ToList();
        var open = programs.Concat(gone).Select(p => p.Key).ToHashSet(StringComparer.OrdinalIgnoreCase);
        _latest = [.. programs, .. gone, .. _closed.Where(p => !open.Contains(p.Key))];
    }

    /// <summary>A blocked program has no connections any more, but it must stay in reach to be allowed again.</summary>
    private ProgramTraffic Offline(string path)
    {
        if (_offline.TryGetValue(path, out var known)) return known;
        path = RealName(path);
        var name = Path.GetFileNameWithoutExtension(path);
        return _offline[path] = new ProgramTraffic(WindowsUsage.KeyOf(path), name, ProcessNetworkService.Describe(path, name), path, [], 0, 0, 0, 0);
    }

    /// <summary>The record of Windows has small letters only; this is how the folders and the file are really written.</summary>
    private static string RealName(string path)
    {
        try
        {
            if (!File.Exists(path)) return path;
            var parts = path.Split('\\');
            var real = parts[0].ToUpperInvariant() + "\\";
            foreach (var part in parts.Skip(1)) real = Directory.EnumerateFileSystemEntries(real, part).FirstOrDefault() ?? Path.Combine(real, part);
            return real;
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException or ArgumentException) { return path; }
    }

    private ProgramControl.Block? BlockOf(ProgramTraffic program) => program.Paths.Select(p => _blocked.GetValueOrDefault(p)).FirstOrDefault(b => b is not null);

    /// <summary>A package can have several programs; all of them are meant.</summary>
    private static async Task<bool> ForAll(ProgramTraffic program, Func<string, Task<bool>> action)
    {
        foreach (var path in program.Paths) if (!await action(path)) return false;
        return program.Paths.Length > 0;
    }

    private void Search_Changed() => Render(reorder: true);
    private void List_PointerEntered(object sender, PointerRoutedEventArgs e) => _pointerOver = true; // the order holds still under the mouse
    private void List_PointerExited(object sender, PointerRoutedEventArgs e) => _pointerOver = false;

    private void Header_Click(object sender, RoutedEventArgs e) => SortBy((string)((Button)sender).Tag);

    private void SortBy(string column)
    {
        _descending = column == _sort ? !_descending : column != "Name";
        _sort = column;
        foreach (var header in new[] { NameHeader, ConnectionsHeader, DownloadHeader, UploadHeader, UsageHeader })
        {
            var parts = ((StackPanel)header.Content).Children;
            bool used = (string)header.Tag == column;
            ((FontIcon)parts[1]).Glyph = !used ? "" : _descending ? "\uE70D" : "\uE70E";
            ((TextBlock)parts[0]).FontWeight = used ? Microsoft.UI.Text.FontWeights.Bold : Microsoft.UI.Text.FontWeights.SemiBold;
            Microsoft.UI.Xaml.Automation.AutomationProperties.SetName(header, ((TextBlock)parts[0]).Text);
        }
        Render(reorder: true);
    }

    /// <summary>Checked each time: after a start straight onto this page the speeds are there only a moment later.</summary>
    private void ShowColumns()
    {
        bool speeds = _service?.HasSpeeds == true;
        DownloadHeader.IsEnabled = UploadHeader.IsEnabled = speeds;
        bool stuck = _service?.Stuck == true;
        if (stuck != _stuck)
        {
            _stuck = stuck;
            AdminBar.Title = Loc.T(stuck ? "Processes_StuckTitle" : "Processes_AdminTitle");
            AdminBar.Message = Loc.T(stuck ? "Processes_StuckMessage" : "Processes_AdminMessage");
            AdminButton.Visibility = stuck ? Visibility.Collapsed : Visibility.Visible;
            AdminBar.IsOpen = stuck || !Environment.IsPrivilegedProcess;
        }
        bool waiting = _latest.Count == 0 && _service?.Latest is null;
        WaitingRing.IsActive = waiting;
        Waiting.Visibility = waiting ? Visibility.Visible : Visibility.Collapsed;
        CountText.Opacity = waiting ? 0 : 1;
    }

    private bool _stuck;

    private void Row_PointerEntered(object sender, PointerRoutedEventArgs e) => ((sender as FrameworkElement)?.DataContext as ProcessRow)?.Hover(true);
    private void Row_PointerExited(object sender, PointerRoutedEventArgs e) => ((sender as FrameworkElement)?.DataContext as ProcessRow)?.Hover(false);

    private void Render(bool reorder)
    {
        if (_service is null) return;
        ShowColumns();
        bool speeds = _service.HasSpeeds;
        var search = Search.Text.Trim();
        var shown = _latest.SelectMany(p => p.Paths).ToHashSet(StringComparer.OrdinalIgnoreCase);
        var all = _latest.Concat(_blocked.Keys.Where(path => !shown.Contains(path)).Select(Offline)).DistinctBy(p => p.Key, StringComparer.OrdinalIgnoreCase).ToList();
        var found = all.Where(p => search.Length == 0 || p.Description.Contains(search, StringComparison.CurrentCultureIgnoreCase)
            || p.Name.Contains(search, StringComparison.OrdinalIgnoreCase));
        IOrderedEnumerable<ProgramTraffic> By<T>(Func<ProgramTraffic, T> key, IComparer<T>? comparer = null) =>
            _descending ? found.OrderByDescending(key, comparer) : found.OrderBy(key, comparer);
        IEnumerable<ProgramTraffic> order;
        if (reorder)
        {
            _ordered = DateTime.UtcNow;
            order = (_sort switch
            {
                "Name" => By(p => p.Description, StringComparer.CurrentCultureIgnoreCase),
                "Download" => By(p => p.Download),
                "Upload" => By(p => p.Upload),
                "Usage" => By(p => p.Total),
                _ => By(p => p.Connections),
            }).ThenByDescending(p => p.Total).ThenBy(p => p.Description).ThenBy(p => p.Key)
                .OrderByDescending(p => BlockOf(p) is not null); // these first: they are what the user may want to undo
        }
        else
        {
            var place = _rows.Select((row, i) => (row.Program!.Key, i)).ToDictionary(x => x.Key, x => x.i, StringComparer.OrdinalIgnoreCase);
            order = found.OrderBy(p => place.GetValueOrDefault(p.Key, int.MaxValue));
        }
        var sorted = order.ToList();
        double top = _latest.Count == 0 ? 0 : _latest.Max(p => p.Total);

        for (int i = 0; i < sorted.Count; i++)
        {
            var row = i < _rows.Count ? _rows[i] : new ProcessRow();
            bool other = row.Program?.Key != sorted[i].Key;
            row.Update(sorted[i], speeds, top, BlockOf(sorted[i]));
            if (other) LoadIcon(row, sorted[i]);
            row.Choose(sorted[i].Key == _chosen);
            if (i == _rows.Count) _rows.Add(row);
        }
        while (_rows.Count > sorted.Count) _rows.RemoveAt(_rows.Count - 1);

        if (_card is not null && _carded is not null)
        {
            // It may have ended while its card is open.
            _carded = all.FirstOrDefault(p => p.Key == _carded.Key) ?? _carded with { Pids = [], Connections = 0, Upload = 0, Download = 0 };
            _card.Show(_carded, ProcessRow.TextOf(BlockOf(_carded)), speeds);
        }
        EmptyText.Visibility = sorted.Count == 0 && search.Length > 0 ? Visibility.Visible : Visibility.Collapsed;
        CountText.Text = speeds
            ? Loc.T("ProcessNetwork_StatusFormat", _latest.Count(p => p.Pids.Length > 0), _latest.Count(p => p.Upload + p.Download > 0))
            : Loc.T("Processes_Count", _latest.Count(p => p.Pids.Length > 0));
        if (_blocked.Count > 0) CountText.Text += " · " + Loc.T("Processes_BlockedCount", _blocked.Count);
    }

    // ---------- the chosen program and its card ----------

    private string? _chosen;
    private ProgramCard? _card;
    private ProgramTraffic? _carded;
    private Task _cardClosed = Task.CompletedTask;

    /// <summary>The mark belongs to the program, not to the line: it goes along when the order changes.</summary>
    private void Choose(string? key)
    {
        _chosen = key;
        foreach (var row in _rows) row.Choose(row.Program?.Key == key);
    }

    private void List_ItemClick(object sender, ItemClickEventArgs e) => Choose((e.ClickedItem as ProcessRow)?.Program?.Key);

    private void Row_DoubleTapped(object sender, DoubleTappedRoutedEventArgs e)
    {
        if ((sender as FrameworkElement)?.DataContext is ProcessRow { Program: { } program }) ShowCard(program);
    }

    private async void ShowCard(ProgramTraffic program)
    {
        if (_card is not null) return;
        Choose(program.Key);
        _carded = program;
        var picture = _rows.FirstOrDefault(r => r.Program?.Key == program.Key)?.Icon;
        _card = new ProgramCard(this, program, picture, async (button, blocked) =>
        {
            if (blocked) { if (!await Change(ForAll(program, ProgramControl.AllowAsync))) Refused(program); return; }
            var menu = new MenuFlyout();
            AddTimes(menu.Items, program, blocked);
            menu.ShowAt(button);
        });
        _card.Show(program, ProcessRow.TextOf(BlockOf(program)), _service?.HasSpeeds == true);
        var closed = new TaskCompletionSource();
        _cardClosed = closed.Task;
        try { await _card.ShowAsync(); }
        catch (System.Runtime.InteropServices.COMException ex) { Log.Error("Program card", ex); } // another pop-up is open
        finally { _card = null; closed.SetResult(); }
    }

    /// <summary>Windows shows one pop-up at a time, so a question takes the place of the card.</summary>
    private Task CloseCard() { _card?.Hide(); return _cardClosed; }

    private static void Refused(ProgramTraffic program) => App.Current.Notify(program.Description, Loc.T("Processes_Refused"), GrowlCardSeverity.Warning);

    private async Task<bool> Change(Task<bool> change)
    {
        bool done = await change;
        _blocked = await Task.Run(ProgramControl.BlockedPrograms);
        Render(reorder: true);
        return done;
    }

    // ---------- the menu of one program ----------

    private void More_Click(object sender, RoutedEventArgs e)
    {
        var button = (Button)sender;
        if ((button.DataContext as ProcessRow)?.Program is { IsUnnamed: false } program) Menu(program).ShowAt(button);
    }

    private void List_ContextRequested(UIElement sender, ContextRequestedEventArgs e)
    {
        var source = e.OriginalSource as FrameworkElement;
        var row = (source as ListViewItem)?.Content as ProcessRow ?? source?.DataContext as ProcessRow;
        if (row?.Program is not { IsUnnamed: false } program || source is null) return;
        e.Handled = true;
        if (e.TryGetPosition(source, out var at)) Menu(program).ShowAt(source, new FlyoutShowOptions { Position = at });
        else Menu(program).ShowAt(source); // from the keyboard
    }

    private static void Add(IList<MenuFlyoutItemBase> list, ProgramTraffic program, string key, string glyph, bool enabled, Func<Task<bool>> action)
    {
        var item = new MenuFlyoutItem { Text = Loc.T(key), Icon = new FontIcon { Glyph = glyph }, IsEnabled = enabled, FontFamily = new FontFamily(Loc.FontFamily) };
        item.Click += async (_, _) =>
        {
            bool done;
            try { done = await action(); }
            catch (Exception ex) when (ex is IOException or UnauthorizedAccessException or System.Security.SecurityException) { Log.Error(key, ex); done = false; }
            if (!done) Refused(program);
        };
        list.Add(item);
    }

    private MenuFlyout Menu(ProgramTraffic program)
    {
        Choose(program.Key); // so that it is plain which one the menu is for
        var menu = new MenuFlyout();
        var path = program.Path;
        bool system = ProgramControl.IsSystem(path), free = path is not null && !ProgramControl.IsThisApp(path), blocked = BlockOf(program) is not null;

        Add(menu.Items, program, "Program_Info", "\uE946", true, () => { ShowCard(program); return Task.FromResult(true); });
        menu.Items.Add(new MenuFlyoutSeparator());
        if (blocked) Add(menu.Items, program, "Processes_Allow", "\uE774", true, () => Change(ForAll(program, ProgramControl.AllowAsync)));
        var times = new MenuFlyoutSubItem { Text = Loc.T(blocked ? "Processes_BlockChange" : "Processes_Block"), Icon = new FontIcon { Glyph = blocked ? "\uE823" : "\uE733" }, IsEnabled = free, FontFamily = new FontFamily(Loc.FontFamily) };
        AddTimes(times.Items, program, blocked);
        menu.Items.Add(times);
        bool own = free && !system;
        bool starts = own && ProgramControl.FindStartup(path!).Any(entry => entry.Enabled);
        Add(menu.Items, program, starts ? "Processes_StartupOff" : "Processes_StartupOn", "\uE7E8", own, () => ProgramControl.SetStartupAsync(path!, !starts));
        menu.Items.Add(new MenuFlyoutSeparator());
        Add(menu.Items, program, "Processes_OpenLocation", "\uE838", path is not null, () => { App.Current.ShowInFolder(path!); return Task.FromResult(true); });
        Add(menu.Items, program, "Processes_CopyPath", "\uE8C8", path is not null, () =>
        {
            var package = new Windows.ApplicationModel.DataTransfer.DataPackage();
            package.SetText(path);
            Windows.ApplicationModel.DataTransfer.Clipboard.SetContent(package);
            return Task.FromResult(true);
        });
        return menu;
    }

    /// <summary>How long a program stays off the internet.</summary>
    private void AddTimes(IList<MenuFlyoutItemBase> list, ProgramTraffic program, bool blocked)
    {
        bool system = ProgramControl.IsSystem(program.Path);
        async Task<bool> Block(TimeSpan time, bool restart)
        {
            if (system && !blocked)
            {
                await CloseCard();
                if (!await AskAsync(Loc.T("Processes_SystemAsk", program.Description), new TextBlock { Text = Loc.T("Processes_SystemHint"), TextWrapping = TextWrapping.Wrap }, Loc.T("Processes_SystemYes"), careful: true)) return true;
            }
            bool done = await Change(ForAll(program, p => ProgramControl.BlockAsync(p, time, restart)));
            if (done && ProgramControl.FirewallIsOff()) App.Current.Notify(program.Description, Loc.T("Processes_FirewallOff"), GrowlCardSeverity.Warning);
            return done;
        }
        void Offer(string key, string glyph, TimeSpan time = default, bool restart = false) => Add(list, program, key, glyph, true, () => Block(time, restart));

        if (system)
        {
            var red = (Brush)Application.Current.Resources["SystemFillColorCriticalBrush"];
            list.Add(new MenuFlyoutItem { Text = Loc.T("Processes_NotRecommended"), Icon = new FontIcon { Glyph = "\uE7BA", Foreground = red }, Foreground = red, FontFamily = new FontFamily(Loc.FontFamily), IsHitTestVisible = false, IsTabStop = false });
            list.Add(new MenuFlyoutSeparator());
        }
        Offer("Processes_Block15", "\uE823", TimeSpan.FromMinutes(15));
        Offer("Processes_Block60", "\uE823", TimeSpan.FromHours(1));
        Offer("Processes_Block180", "\uE823", TimeSpan.FromHours(3));
        Add(list, program, "Processes_BlockOwn", "\uE70F", true, async () =>
        {
            await CloseCard();
            return await AskMinutesAsync(program) is not { } minutes || await Block(TimeSpan.FromMinutes(minutes), restart: false);
        });
        list.Add(new MenuFlyoutSeparator());
        Offer("Processes_BlockRestart", "\uE777", restart: true);
        Offer("Processes_BlockAlways", "\uE72E");
    }

    private static int _minutes = 30; // the last choice

    private async Task<int?> AskMinutesAsync(ProgramTraffic program)
    {
        const int week = 7 * 24 * 60;
        var box = new NumberBox { Minimum = 1, Maximum = week, Value = _minutes, SmallChange = 5, LargeChange = 30, SpinButtonPlacementMode = NumberBoxSpinButtonPlacementMode.Inline, Header = Loc.T("Processes_Minutes"), CornerRadius = new CornerRadius(16) };
        var end = new TextBlock { Style = (Style)Application.Current.Resources["Muted"], FontSize = 13 };
        void ShowEnd() => end.Text = Loc.T("Processes_BlockedUntil", ProcessRow.When(DateTime.Now.AddMinutes(double.IsNaN(box.Value) ? _minutes : box.Value)));
        box.ValueChanged += (_, _) => { if (double.IsNaN(box.Value)) box.Value = _minutes; ShowEnd(); };
        ShowEnd();
        if (!await AskAsync(Loc.T("Processes_SystemAsk", program.Description), new StackPanel { Spacing = 10, Children = { box, end } }, Loc.T("Processes_BlockNow"), careful: false)) return null;
        return _minutes = (int)Math.Round(box.Value);
    }

    /// <param name="careful">The button that changes nothing is the main one.</param>
    private async Task<bool> AskAsync(string title, UIElement content, string yes, bool careful)
    {
        var (quiet, main) = ((Style)Application.Current.Resources["DialogButton"], (Style)Application.Current.Resources["DialogMainButton"]);
        return await Look.Capsules(new ContentDialog
        {
            XamlRoot = XamlRoot, RequestedTheme = ActualTheme, FlowDirection = Loc.FlowDirection, FontFamily = new FontFamily(Loc.FontFamily),
            Title = title, Content = content,
            PrimaryButtonText = yes, CloseButtonText = Loc.T("Settings_RestoreCancel"), DefaultButton = careful ? ContentDialogButton.Close : ContentDialogButton.Primary,
            PrimaryButtonStyle = careful ? quiet : main, CloseButtonStyle = careful ? main : quiet,
        }).ShowAsync() == ContentDialogResult.Primary;
    }

    private static async void LoadIcon(ProcessRow row, ProgramTraffic program)
    {
        if (Icons.TryGetValue(program.Path ?? "", out var known)) { row.SetIcon(known); return; }
        row.SetIcon(null);
        var image = await IconOf(program.Path);
        if (row.Program?.Key == program.Key) row.SetIcon(image); // the line may show another program by now
    }

    private static async Task<ImageSource?> IconOf(string? path)
    {
        if (Icons.TryGetValue(path ?? "", out var known)) return known;
        BitmapImage? image = null;
        try
        {
            if (await Task.Run(() => ProgramIcons.For(path)) is { } png)
            {
                using var stream = new MemoryStream(png);
                image = new BitmapImage();
                await image.SetSourceAsync(stream.AsRandomAccessStream());
            }
        }
        catch (Exception) { image = null; } // not readable: the row works without it
        return Icons[path ?? ""] = image;
    }

    /// <summary>One after the other after the start, so that the table is complete the first time it is opened.</summary>
    public static async void WarmIcons(List<ProcessTraffic> programs)
    {
        foreach (var path in programs.Select(p => p.Path).Distinct(StringComparer.OrdinalIgnoreCase)) await IconOf(path);
    }

    private void Admin_Click(object sender, RoutedEventArgs e) => App.Current.RestartAsAdministrator(ShellWindow.Processes);
}
