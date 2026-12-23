using DevWinUI;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Media;
using TrafficMonitor.Controls;
using TrafficMonitor.Core;
using TrafficMonitor.Models;

namespace TrafficMonitor.Views;

public sealed partial class DashboardPage : Page
{
    private long _monthUp, _monthDown;
    private DateTime _month; // the day these were added up

    public DashboardPage()
    {
        InitializeComponent();
        // The landing banner in the colours of the app: its ground is a gradient and the picture is drawn, so both follow the accent.
        Accent.Share(Header, "BannerBrush", "BackgroundGradient");
        foreach (var tile in Tiles.Children.OfType<HeaderTile>()) Accent.Share(tile, "TileBrush", "AcrylicBackgroundFillColorDefaultBrush"); // the colour of the other cards
        Look.OwnFont(Header);
        Header.Loaded += (_, _) =>
        {
            if (Look.All<Grid>(Header).FirstOrDefault(g => g.Name == "ImageGrid") is not { } picture || picture.Children.OfType<NetworkWaves>().Any()) return;
            foreach (var tile in Tiles.Children.OfType<HeaderTile>())
            {
                var page = (string)tile.Tag;
                foreach (var link in Look.All<HyperlinkButton>(tile))
                {
                    link.BorderThickness = new Thickness(0);
                    link.Click += (_, _) => App.Current.ShowShell(page); // the event of the tile itself does not say which tile it was
                }
            }
            foreach (var icon in Look.All<FontIcon>(Tiles).Where(i => i.Glyph == "\uE8A7")) (icon.Glyph, icon.FontSize, icon.MirroredWhenRightToLeft) = ("\uE76C", 12, true); // these open a page, not a website
            picture.Children.Add(new NetworkWaves { Style = (Style)Application.Current.Resources["BannerWaves"], VerticalAlignment = VerticalAlignment.Bottom, Height = 270 });
        };
        // The shortcuts share the width; only in a narrow window does their row scroll.
        Header.SizeChanged += (_, e) =>
        {
            double width = Math.Floor(Math.Clamp((e.NewSize.Width - 72 - 3 * Tiles.Spacing) / 4, 144, 300));
            foreach (var tile in Tiles.Children.OfType<HeaderTile>()) tile.Width = width;
            // The row looks for its scroll arrows before the new widths count.
            DispatcherQueue.TryEnqueue(() =>
            {
                foreach (var button in Look.All<Button>(Header).Where(b => b.Name is "PART_ScrollForwardBtn" or "PART_ScrollBackBtn")) button.Opacity = width > 144 ? 0 : 1;
            });
        };
        NavigationCacheMode = Microsoft.UI.Xaml.Navigation.NavigationCacheMode.Required; // one page per window, not one per visit
        Loaded += (_, _) =>
        {
            AddUp();
            App.Current.Record.Updated += OnRecord;
            App.Current.SampleReceived += OnSample;
            if (App.Current.LastSample is { } s) OnSample(s);
        };
        Unloaded += (_, _) => { App.Current.SampleReceived -= OnSample; App.Current.Record.Updated -= OnRecord; };
    }

    private void OnRecord() => DispatcherQueue.TryEnqueue(AddUp);

    /// <summary>Earlier days of this month; today is added live.</summary>
    private void AddUp()
    {
        var today = _month = DateTime.Today;
        var earlier = App.Current.History.GetHistory().Where(d => d.Date.Year == today.Year && d.Date.Month == today.Month && d.Date < today).ToList();
        (_monthUp, _monthDown) = (earlier.Sum(d => d.UploadBytes), earlier.Sum(d => d.DownloadBytes));
    }

    private void OnSample(NetworkSample s)
    {
        if (_month != DateTime.Today) AddUp(); // past midnight yesterday belongs to them
        var settings = App.Current.Settings;
        var recent = App.Current.Recent;
        DownloadText.Text = Format.Speed(s.Download, settings);
        UploadText.Text = Format.Speed(s.Upload, settings);
        DownloadChart.Values = recent.Select(r => r.Download).ToArray();
        UploadChart.Values = recent.Select(r => r.Upload).ToArray();
        DownloadPeak.Text = Loc.T("Dashboard_Peak", Format.Speed(recent.Max(r => r.Download), settings));
        UploadPeak.Text = Loc.T("Dashboard_Peak", Format.Speed(recent.Max(r => r.Upload), settings));

        TodayTile.Value = Format.Size(s.TodayTotal);
        TodayTile.Note = Split(s.TodayDownload, s.TodayUpload);
        MonthText.Text = Format.Size(_monthUp + _monthDown + s.TodayTotal);
        MonthShare.Show(_monthDown + s.TodayDownload, _monthUp + s.TodayUpload);

        LimitCard.Visibility = settings.TrafficTipEnable ? Visibility.Visible : Visibility.Collapsed;
        if (settings.TrafficTipEnable)
        {
            LimitBar.Value = Math.Min(100, 100.0 * s.TodayTotal / settings.LimitBytes);
            LimitText.Text = Loc.T("Dashboard_LimitOf", Format.Size(settings.LimitBytes));
            LimitUsed.Text = $"{100.0 * s.TodayTotal / settings.LimitBytes:F0}%";
        }

        AdapterTile.Glyph = s.IsConnected ? s.Kind.Glyph() : "\uF384";
        AdapterTile.Value = s.IsConnected ? s.Adapter : Loc.T("Status_Disconnected");
        AdapterTile.Note = s.IsConnected ? s.Kind.DisplayName() : s.Adapter;

        // The tray menu can change these too. Setting the current value raises no event.
        WidgetSwitch.IsOn = !settings.HideMainWindow;
        TaskbarSwitch.IsOn = settings.ShowTaskbarWindow;
    }

    /// <summary>What the tour points at on this page.</summary>
    public (string, FrameworkElement)[] TourStops => [("Tiles", Tiles), ("Speed", Speeds), ("Usage", Usage), ("Widgets", Widgets)];

    private static string Split(long down, long up) => $"↓ {Format.Size(down)}   ↑ {Format.Size(up)}";

    private void Widget_Toggled(object sender, RoutedEventArgs e)
    {
        if (IsLoaded && WidgetSwitch.IsOn == App.Current.Settings.HideMainWindow) App.Current.ToggleWidget();
    }

    private void Taskbar_Toggled(object sender, RoutedEventArgs e)
    {
        if (IsLoaded && TaskbarSwitch.IsOn != App.Current.Settings.ShowTaskbarWindow) App.Current.ToggleTaskbar();
    }
}
