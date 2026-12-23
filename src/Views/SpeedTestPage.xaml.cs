using System.Globalization;
using DevWinUI;
using Microsoft.UI.Text;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Media;
using Microsoft.UI.Xaml.Media.Animation;
using TrafficMonitor.Core;
using TrafficMonitor.Services.SpeedTest;

namespace TrafficMonitor.Views;

public sealed partial class SpeedTestPage : Page
{
    // Leaving the page and coming back keeps the last result.
    private static SpeedTestResult? _last;
    private static readonly List<double> DownloadSpeeds = [], UploadSpeeds = [];

    private static SpeedServer? _chosen; // null: automatic
    private static List<SpeedServer>? _servers;

    private CancellationTokenSource? _running;

    public SpeedTestPage()
    {
        InitializeComponent();
        NavigationCacheMode = Microsoft.UI.Xaml.Navigation.NavigationCacheMode.Required; // one page per window, not one per visit
        Loaded += (_, _) =>
        {
            FillServers();
            SetRunning(false);
            if (_last is not null) Show(_last);
        };
        Unloaded += (_, _) => { _running?.Cancel(); ((Storyboard)Resources["Pulse"]).Stop(); };
    }

    private void SetRunning(bool running)
    {
        static Visibility When(bool visible) => visible ? Visibility.Visible : Visibility.Collapsed;
        StartPanel.Visibility = NoteText.Visibility = ServerBox.Visibility = When(!running);
        Gauge.Visibility = Progress.Visibility = CancelButton.Visibility = ServerText.Visibility = When(running);
        StartButton.Content = Loc.T(_last is null ? "SpeedTest_Go" : "SpeedTest_Again");
        // With a result on screen the button steps back, so the ratings below fit in the window.
        StartButton.FontSize = _last is null ? 46 : 20;
        StartButton.Width = StartButton.Height = PulseRing.Width = PulseRing.Height = _last is null ? 208 : 140;
        StageRow.Height = new GridLength(running || _last is null ? 350 : 210);
        PingTile.Opacity = DownloadTile.Opacity = UploadTile.Opacity = running ? 0.45 : 1;
        var pulse = (Storyboard)Resources["Pulse"];
        // Respects the "Animation effects" switch in Windows.
        if (!running && new Windows.UI.ViewManagement.UISettings().AnimationsEnabled) pulse.Begin(); else pulse.Stop();
    }

    private void FillServers()
    {
        ServerBox.Items.Clear();
        ServerBox.Items.Add(new ComboBoxItem { Content = Loc.T("SpeedTest_ServerAuto") });
        foreach (var server in new[] { SpeedServers.Cloudflare }.Concat(_servers ?? []))
            ServerBox.Items.Add(new ComboBoxItem { Content = Label(server), Tag = server });
        ServerBox.SelectedIndex = Math.Max(0, ServerBox.Items.Cast<ComboBoxItem>().ToList().FindIndex(i => (i.Tag as SpeedServer)?.Download == _chosen?.Download));
        static string Label(SpeedServer s) => s == SpeedServers.Cloudflare ? s.Name : s.LatencyMs is { } ms ? $"{s} · {ms:F0} ms" : s.ToString();
    }

    private void Server_Changed(object sender, SelectionChangedEventArgs e)
    {
        if (ServerBox.SelectedItem is ComboBoxItem item) _chosen = item.Tag as SpeedServer;
    }

    /// <summary>The list is looked up only when someone opens it, not on every visit to the page.</summary>
    private async void Server_Opened(object? sender, object e)
    {
        if (_servers is not null || ServerBusy.IsActive) return;
        ServerBusy.IsActive = true;
        try
        {
            using var service = new SpeedTestService();
            var found = await service.GetServersAsync(CancellationToken.None);
            if (found.Count == 0) return; // no connection: try again next time
            _servers = found;
            foreach (var s in found) ServerBox.Items.Add(new ComboBoxItem { Content = $"{s} · {s.LatencyMs:F0} ms", Tag = s });
        }
        catch (Exception ex) { Log.Error("Speed test servers", ex); }
        finally { ServerBusy.IsActive = false; }
    }

    private void Cancel_Click(object sender, RoutedEventArgs e) => _running?.Cancel();

    private async void Start_Click(object sender, RoutedEventArgs e)
    {
        if (_running is not null) return;
        using var cancel = _running = new CancellationTokenSource();
        _last = null;
        Clear();
        SetRunning(true);
        StatusText.Text = Loc.T("SpeedTest_TestingLatency");
        Gauge.Show(isUpload: false, 0);

        using var service = new SpeedTestService();
        try
        {
            _last = await service.RunAsync(new Progress<SpeedTestProgress>(p => { if (_running == cancel && !cancel.IsCancellationRequested) OnProgress(p); }), _chosen, cancel.Token);
            _running = null; // progress still queued must not overwrite the result
            SetRunning(false);
            Show(_last);
        }
        catch (Exception ex)
        {
            bool cancelled = cancel.IsCancellationRequested;
            _running = null;
            if (!cancelled) Log.Error("Speed test", ex);
            Clear();
            SetRunning(false);
            StatusText.Text = cancelled ? Loc.T("SpeedTest_Cancelled") : ex is SpeedTestException ? ex.Message : Loc.T("SpeedTest_Failed", ex.Message);
        }
    }

    private void Clear()
    {
        DownloadSpeeds.Clear();
        UploadSpeeds.Clear();
        DownloadChart.Values = UploadChart.Values = null;
        PingText.Text = DownloadText.Text = UploadText.Text = "—";
        Progress.Value = 0;
        Ratings.Children.Clear();
        Details.Children.Clear();
    }

    private void OnProgress(SpeedTestProgress p)
    {
        ServerText.Text = p.Server.ToString();
        switch (p.Phase)
        {
            case SpeedTestPhase.Latency:
                PingTile.Opacity = 1;
                PingText.Text = p.Value > 0 ? N(p.Value, "F0") : "—";
                Progress.Value = p.Fraction * 0.1;
                break;
            case SpeedTestPhase.Download:
                DownloadTile.Opacity = 1;
                StatusText.Text = Loc.T("SpeedTest_TestingDownload");
                DownloadSpeeds.Add(p.Value);
                DownloadChart.Values = DownloadSpeeds.ToArray();
                DownloadText.Text = N(p.Value, "F1");
                Gauge.Show(isUpload: false, p.Value);
                Progress.Value = 0.1 + p.Fraction * 0.45;
                break;
            default:
                UploadTile.Opacity = 1;
                StatusText.Text = Loc.T("SpeedTest_TestingUpload");
                UploadSpeeds.Add(p.Value);
                UploadChart.Values = UploadSpeeds.ToArray();
                UploadText.Text = N(p.Value, "F1");
                Gauge.Show(isUpload: true, p.Value);
                Progress.Value = 0.55 + p.Fraction * 0.45;
                break;
        }
    }

    private void Show(SpeedTestResult r)
    {
        StatusText.Text = Loc.T("SpeedTest_Complete");
        PingText.Text = N(r.PingMs, "F0");
        DownloadText.Text = N(r.DownloadMbps, "F1");
        UploadText.Text = r.UploadMbps is { } up ? N(up, "F1") : "—";
        DownloadChart.Values = DownloadSpeeds.ToArray();
        UploadChart.Values = UploadSpeeds.ToArray();

        // Only as good as the weakest of the numbers each activity depends on.
        Ratings.Children.Clear();
        Ratings.ColumnDefinitions.Clear();
        Rate("SpeedTest_Gaming", "\uE7FC", Math.Min(Low(r.PingMs, 30, 60, 100), Math.Min(Low(r.JitterMs, 5, 15, 30), Low(r.PacketLossPercent ?? 0, 0, 1, 3))));
        Rate("SpeedTest_Streaming", "\uE7F4", High(r.DownloadMbps, 25, 10, 5));
        Rate("SpeedTest_VideoCall", "\uE714", Math.Min(Math.Min(High(r.DownloadMbps, 8, 4, 2), High(r.UploadMbps ?? double.MaxValue, 5, 3, 1)), Low(r.PingMs, 80, 150, 250)));
        Rate("SpeedTest_Browsing", "\uE774", Math.Min(High(r.DownloadMbps, 20, 8, 2), Low(r.PingMs, 60, 120, 250)));

        Details.Children.Clear();
        Details.ColumnDefinitions.Clear();
        Details.RowDefinitions.Clear();
        for (int i = 0; i < 4; i++) Details.ColumnDefinitions.Add(new ColumnDefinition());
        Details.RowDefinitions.Add(new RowDefinition());
        Details.RowDefinitions.Add(new RowDefinition());
        Detail("SpeedTest_Jitter", N(r.JitterMs, "F1") + " ms");
        Detail("SpeedTest_PacketLoss", r.PacketLossPercent is { } loss ? N(loss, "F0") + " %" : Loc.T("Common_NA"));
        Detail("SpeedTest_DataUsed", Format.Size(r.BytesUsed));
        Detail("SpeedTest_TestedOn", r.Time.ToString("yyyy-MM-dd HH:mm", CultureInfo.InvariantCulture));
        Detail("SpeedTest_ISP", r.Isp);
        Detail("SpeedTest_PublicIP", r.PublicIp);
        Detail("SpeedTest_Location", r.Location);
        Detail("SpeedTest_Server", r.Server);
    }

    private static string N(double value, string format) => value.ToString(format, CultureInfo.InvariantCulture);
    private static int Low(double v, double best, double good, double fair) => v <= best ? 4 : v <= good ? 3 : v <= fair ? 2 : 1;
    private static int High(double v, double best, double good, double fair) => v >= best ? 4 : v >= good ? 3 : v >= fair ? 2 : 1;

    private void Rate(string key, string glyph, int level)
    {
        var signal = new SignalStrength { BarCount = 4, Level = level, ColorByLevel = true, Width = 24, Height = 16, FlowDirection = FlowDirection.LeftToRight, VerticalAlignment = VerticalAlignment.Center };
        var rating = new TextBlock { Text = Loc.T(((string[])["Rating_Poor", "Rating_Fair", "Rating_Good", "Rating_Excellent"])[level - 1]), Style = Res("Muted"), VerticalAlignment = VerticalAlignment.Center };
        var card = new Grid
        {
            Style = Res("Card"), Padding = new Thickness(16, 12, 16, 12), ColumnSpacing = 12,
            ColumnDefinitions = { new ColumnDefinition { Width = GridLength.Auto }, new ColumnDefinition() },
            Children = { new FontIcon { Glyph = glyph, FontSize = 22 } },
        };
        var text = new StackPanel
        {
            Spacing = 2,
            Children =
            {
                new TextBlock { Text = Loc.T(key), FontWeight = FontWeights.SemiBold, TextTrimming = TextTrimming.CharacterEllipsis },
                new StackPanel { Orientation = Orientation.Horizontal, Spacing = 8, Children = { signal, rating } },
            },
        };
        Grid.SetColumn(text, 1);
        card.Children.Add(text);
        Grid.SetColumn(card, Ratings.ColumnDefinitions.Count);
        Ratings.ColumnDefinitions.Add(new ColumnDefinition());
        Ratings.Children.Add(card);
    }

    private void Detail(string key, string? value)
    {
        int index = Details.Children.Count;
        var card = new Grid
        {
            Style = Res("Card"), Padding = new Thickness(16, 10, 16, 10),
            Children =
            {
                new StackPanel
                {
                    Spacing = 2,
                    Children =
                    {
                        new TextBlock { Text = Loc.T(key), Style = Res("Muted") },
                        new TextBlock { Text = value ?? Loc.T("Common_Unknown"), FontSize = 15, FontWeight = FontWeights.SemiBold, IsTextSelectionEnabled = true, TextWrapping = TextWrapping.Wrap },
                    },
                },
            },
        };
        Grid.SetColumn(card, index % 4);
        Grid.SetRow(card, index / 4);
        Details.Children.Add(card);
    }

    private static Style Res(string key) => (Style)Application.Current.Resources[key];
}
