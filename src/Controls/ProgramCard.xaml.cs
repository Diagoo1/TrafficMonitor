using System.Diagnostics;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Media;
using TrafficMonitor.Core;
using TrafficMonitor.Services;
using TrafficMonitor.Views;

namespace TrafficMonitor.Controls;

/// <summary>Everything about one program: what it moves now, what it used, where it is connected to and where it lies.</summary>
public sealed partial class ProgramCard : ContentDialog
{
    private const int ConnectionsShown = 6;
    private readonly string _key;
    private readonly Func<FrameworkElement, bool, Task> _block;
    private readonly List<(Border Up, Border Down, FrameworkElement Column)> _bars = [];
    private readonly bool _system;
    private bool _blocked, _showAll;
    private ProgramTraffic? _program;
    private string _connections = "";

    /// <param name="block">Opens the choice of times at the button, or allows the program again.</param>
    public ProgramCard(FrameworkElement owner, ProgramTraffic program, ImageSource? picture, Func<FrameworkElement, bool, Task> block)
    {
        InitializeComponent();
        Look.MovesWindow(this);
        XamlRoot = owner.XamlRoot;
        RequestedTheme = owner.ActualTheme;
        FlowDirection = Loc.FlowDirection;
        FontFamily = new FontFamily(Loc.FontFamily);
        Scroller.MaxHeight = Math.Max(160, owner.XamlRoot.Size.Height - 250);
        _key = program.Key;
        _block = block;
        Picture.Source = picture;
        NameText.Text = program.Description;
        KindLabel.Kind = ProgramKinds.Of(program.Path, _key);
        if (program.IsUnnamed) KindLabel.Visibility = Visibility.Collapsed;
        if (program.Info is { } info) Mark.Topic = info;
        _system = ProgramControl.IsSystem(program.Path);
        BlockButton.IsEnabled = program.Path is not null && !ProgramControl.IsThisApp(program.Path);
        BuildWeek();
        BuildFacts(program);
    }

    public void Show(ProgramTraffic program, string blockText, bool hasSpeeds)
    {
        _blocked = blockText.Length > 0;
        static Visibility If(bool yes) => yes ? Visibility.Visible : Visibility.Collapsed;
        BlockTag.Text = blockText;
        BlockTag.Visibility = If(_blocked);
        OnlineTag.Visibility = If(!_blocked && program.Connections > 0);
        QuietTag.Visibility = If(!_blocked && program.Connections == 0 && !program.IsUnnamed);
        WarnTag.Visibility = If(!_blocked && _system);
        BlockButton.Content = Loc.T(_blocked ? "Processes_Allow" : "Processes_Block");

        // Only the speeds need rights; what was used comes from Windows' record as well.
        Speeds.Visibility = If(hasSpeeds && !program.IsUnnamed);
        NoSpeeds.Visibility = If(!hasSpeeds && !program.IsUnnamed);
        NoSpeedsText.Text = Loc.T(App.Current.Programs.Stuck ? "Processes_StuckMessage" : "Program_NoSpeeds");
        Past.Visibility = If(hasSpeeds || App.Current.Record.Available != false);
        if (Past.Visibility == Visibility.Visible)
        {
            var settings = App.Current.Settings;
            UpText.Text = Format.Speed(program.Upload, settings);
            DownText.Text = Format.Speed(program.Download, settings);
            var days = App.Current.Programs.History.Of(_key, 31);
            TodayText.Text = Format.Size(days[^1].UploadBytes + days[^1].DownloadBytes);
            MonthText.Text = Format.Size(days.Where(d => d.Date.Month == DateTime.Today.Month && d.Date.Year == DateTime.Today.Year).Sum(d => d.UploadBytes + d.DownloadBytes));
            var week = days[^7..];
            double top = Math.Max(1, week.Max(d => d.UploadBytes + d.DownloadBytes));
            for (int i = 0; i < 7; i++)
            {
                const double full = 66;
                (_bars[i].Up.Height, _bars[i].Down.Height) = (Bar(week[i].UploadBytes), Bar(week[i].DownloadBytes));
                double Bar(long bytes) => bytes == 0 ? 0 : Math.Max(2, full * bytes / top);
                ToolTipService.SetToolTip(_bars[i].Column, $"{week[i].Date.ToString("d MMMM", Loc.Culture)}\n↑ {Format.Size(week[i].UploadBytes)}\n↓ {Format.Size(week[i].DownloadBytes)}");
            }
        }
        ShowConnections(program);
    }

    private void BuildWeek()
    {
        for (int i = 0; i < 7; i++)
        {
            var day = DateTime.Today.AddDays(i - 6);
            Border Part(string style) => new() { Width = 14, CornerRadius = new CornerRadius(3), Style = (Style)Application.Current.Resources[style] };
            var (up, down) = (Part("UploadBar"), Part("DownloadBar"));
            var bars = new StackPanel { Spacing = 2, VerticalAlignment = VerticalAlignment.Bottom, HorizontalAlignment = HorizontalAlignment.Center, Children = { up, down } };
            var ground = new Border { Width = 14, Height = 70, CornerRadius = new CornerRadius(4), VerticalAlignment = VerticalAlignment.Bottom, HorizontalAlignment = HorizontalAlignment.Center, Style = (Style)Application.Current.Resources["QuietPill"] };
            var text = new TextBlock { Text = day.ToString("ddd", Loc.Culture), FontSize = 11, HorizontalAlignment = HorizontalAlignment.Center, TextWrapping = TextWrapping.NoWrap, Opacity = i == 6 ? 1 : 0.65, FontWeight = i == 6 ? Microsoft.UI.Text.FontWeights.SemiBold : Microsoft.UI.Text.FontWeights.Normal };
            Grid.SetRow(text, 1);
            var column = new Grid { Background = new SolidColorBrush(Microsoft.UI.Colors.Transparent), RowSpacing = 6, Children = { ground, bars, text } };
            column.RowDefinitions.Add(new RowDefinition());
            column.RowDefinitions.Add(new RowDefinition { Height = GridLength.Auto });
            Grid.SetColumn(column, i);
            Week.ColumnDefinitions.Add(new ColumnDefinition());
            Week.Children.Add(column);
            _bars.Add((up, down, column));
        }
    }

    private void Fold_Opened(Fold opened)
    {
        foreach (var fold in (Fold[])[ConnectionsFold, FactsFold]) if (fold != opened) fold.Open(false);
    }

    private void ShowConnections(ProgramTraffic program)
    {
        _program = program;
        var all = program.Pids.Length == 0 || program.Connections == 0 ? [] : ProcessNetworkService.ConnectionsOf(program.Pids);
        // The same place once, however many connections go there; connected ones first.
        var places = all.GroupBy(c => (c.Tcp, Address: c.Address.ToString(), c.Port, c.State)).Select(g => (g.Key, Count: g.Count()))
            .OrderBy(p => p.Key.State == 5 ? 0 : p.Key.Tcp ? 1 : 2).ThenByDescending(p => p.Count).ThenBy(p => p.Key.Address).ToList();
        ConnectionsFold.Summary = all.Count.ToString();
        ConnectionsFold.HasBody = all.Count > 0;
        var shown = places.Take(_showAll ? int.MaxValue : ConnectionsShown).ToList();
        var now = string.Join('|', shown) + places.Count;
        if (now == _connections) return;
        _connections = now;
        ConnectionList.Children.Clear();
        foreach (var ((tcp, address, port, state), count) in shown)
        {
            bool waits = !tcp || state == 2;
            var place = waits ? Loc.T("Program_Port", port) : address.Contains(':') ? $"[{address}]:{port}" : $"{address}:{port}";
            var kind = Loc.T(!tcp ? "Program_Udp" : state switch { 5 => "Program_Connected", 2 => "Program_Waits", 3 or 4 => "Program_Connecting", _ => "Program_Closing" });
            ConnectionList.Children.Add(Row(place, (count > 1 ? $"{count} × " : "") + kind + (tcp ? " · TCP" : " · UDP"), ltr: !waits));
        }
        if (places.Count > shown.Count)
        {
            var more = new HyperlinkButton { Content = Loc.T("Program_More", places.Count - shown.Count), FontSize = 12, Padding = new Thickness(8, 3, 8, 4), Margin = new Thickness(-8, 0, 0, 0) };
            more.Click += (_, _) => { _showAll = true; if (_program is not null) ShowConnections(_program); };
            ConnectionList.Children.Add(more);
        }
    }

    private static Grid Row(string left, string right, bool ltr)
    {
        var a = new TextBlock { Text = left, FontSize = 13, TextTrimming = TextTrimming.CharacterEllipsis, HorizontalAlignment = HorizontalAlignment.Left, FlowDirection = ltr ? FlowDirection.LeftToRight : Loc.FlowDirection };
        var b = new TextBlock { Text = right, Style = (Style)Application.Current.Resources["Muted"], VerticalAlignment = VerticalAlignment.Center };
        Grid.SetColumn(b, 1);
        return new Grid { ColumnSpacing = 12, ColumnDefinitions = { new ColumnDefinition(), new ColumnDefinition { Width = GridLength.Auto } }, Children = { a, b } };
    }

    private void BuildFacts(ProgramTraffic program)
    {
        void Fact(string key, string? value, bool ltr = false, Button? button = null)
        {
            if (string.IsNullOrWhiteSpace(value)) return;
            var name = new TextBlock { Text = Loc.T(key), Style = (Style)Application.Current.Resources["Muted"], Width = 116, TextWrapping = TextWrapping.Wrap, Margin = new Thickness(0, 1, 0, 0) };
            var text = new TextBlock { Text = value.Trim(), FontSize = 13, TextWrapping = TextWrapping.Wrap, IsTextSelectionEnabled = true, HorizontalAlignment = HorizontalAlignment.Left, FlowDirection = ltr ? FlowDirection.LeftToRight : Loc.FlowDirection };
            Grid.SetColumn(text, 1);
            var row = new Grid { ColumnSpacing = 12, ColumnDefinitions = { new ColumnDefinition { Width = GridLength.Auto }, new ColumnDefinition(), new ColumnDefinition { Width = GridLength.Auto } }, Children = { name, text } };
            if (button is not null) { Grid.SetColumn(button, 2); row.Children.Add(button); }
            Facts.Children.Add(row);
        }

        FileVersionInfo? version = null;
        try { if (program.Path is not null && File.Exists(program.Path)) version = FileVersionInfo.GetVersionInfo(program.Path); }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException) { }
        Fact("Program_File", program.Path is { } file ? Path.GetFileName(file) : program.IsUnnamed ? null : program.Name, ltr: true);
        FactsFold.Summary = version?.CompanyName?.Trim() is { Length: > 0 } maker ? maker : program.Path is { } own ? Path.GetFileName(own) : program.Name;
        Fact("Program_Publisher", version?.CompanyName);
        Fact("Program_Version", version?.ProductVersion?.Split('+')[0], ltr: true);
        if (program.Pids.Length > 0)
        {
            var ids = string.Join(", ", program.Pids.Take(8)) + (program.Pids.Length > 8 ? " …" : "");
            Fact("Program_Processes", program.Pids.Length == 1 ? ids : $"{program.Pids.Length}  ({ids})", ltr: true);
            var start = program.Pids.Select(ProcessNetworkService.StartOf).Where(t => t is not null).Min();
            Fact("Program_Since", start?.ToString(start.Value.Date == DateTime.Today ? "t" : "g", Loc.Culture));
        }
        FactsFold.HasBody = Facts.Children.Count > 0;
        if (program.Path is not { } path) return;
        if (!ProgramControl.IsSystem(path)) Fact("Program_Startup", Loc.T(ProgramControl.FindStartup(path).Any(e => e.Enabled) ? "Program_Yes" : "Program_No"));
        var open = new Button { Content = new FontIcon { Glyph = "\uE838", FontSize = 14 }, Width = 34, Height = 30, Padding = new Thickness(0), VerticalAlignment = VerticalAlignment.Top };
        ToolTipService.SetToolTip(open, Loc.T("Processes_OpenLocation"));
        Microsoft.UI.Xaml.Automation.AutomationProperties.SetName(open, Loc.T("Processes_OpenLocation"));
        open.Click += (_, _) => App.Current.ShowInFolder(path);
        Fact("Program_Place", Path.GetDirectoryName(path), ltr: true, open);
    }

    private void Close_Click(object sender, RoutedEventArgs e) => Hide();
    private async void Block_Click(object sender, RoutedEventArgs e) => await _block(BlockButton, _blocked);
}
