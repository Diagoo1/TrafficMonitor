using DevWinUI;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;
using TrafficMonitor.Controls;
using TrafficMonitor.Core;
using TrafficMonitor.Models;

namespace TrafficMonitor.Views;

public sealed partial class ConnectionsPage : Page
{
    private string _monitored = "";
    private DateTime _drawn;

    public ConnectionsPage()
    {
        InitializeComponent();
        NavigationCacheMode = Microsoft.UI.Xaml.Navigation.NavigationCacheMode.Required; // one page per window, not one per visit
        Loaded += (_, _) =>
        {
            AutoSwitch.IsOn = App.Current.Settings.AutoSelect;
            // Back after a moment: still right, unless the connection changed meanwhile.
            if (DateTime.Now - _drawn > TimeSpan.FromSeconds(20)) Refresh();
            App.Current.SampleReceived += OnSample;
        };
        Unloaded += (_, _) => App.Current.SampleReceived -= OnSample;
    }

    // Redraw when the monitored connection really changes, not every second.
    private void OnSample(NetworkSample s) { if (s.Adapter + s.IsConnected != _monitored) Refresh(); }

    private async void Refresh()
    {
        _drawn = DateTime.Now;
        _monitored = App.Current.LastSample is { } s ? s.Adapter + s.IsConnected : "";
        var connections = await Task.Run(App.Current.Network.GetConnections);
        // The cards that were open stay open.
        var open = List.Children.OfType<FoldCard>().Where(c => c.IsOpen).Select(c => (string)c.Tag).ToHashSet();
        bool first = List.Children.Count == 0;
        List.Children.Clear();
        foreach (var c in connections) List.Children.Add(Build(c, first ? c.IsMonitored : open.Contains(c.Name)));
        if (connections.Count == 0) List.Children.Add(new TextBlock { Text = Loc.T("NoActiveConnections") });
    }

    private static FoldCard Build(ConnectionInfo c, bool open)
    {
        FrameworkElement state;
        if (c.IsActive && !c.IsMonitored)
        {
            var button = new Button { Content = Loc.T("Connections_Monitor"), CornerRadius = new CornerRadius(16) };
            button.Click += (_, _) => App.Current.Monitor(c.Name);
            state = button;
        }
        else state = new Border
        {
            CornerRadius = new CornerRadius(14), Padding = new Thickness(14, 5, 14, 6),
            Style = (Style)Application.Current.Resources[c.IsMonitored ? "SoftPill" : "QuietPill"],
            Child = new TextBlock { Text = Loc.T(c.IsMonitored ? "Connections_Monitored" : "StatusInactive"), FontSize = 12, FontWeight = Microsoft.UI.Text.FontWeights.SemiBold, Opacity = c.IsMonitored ? 1 : 0.65 },
        };

        // As many facts side by side as fit.
        var facts = new FlexPanel { FlexDirection = FlexDirection.Row, FlexWrap = FlexWrap.Wrap, AlignItems = FlexItemsAlignment.Stretch, Margin = new Thickness(14, 2, 14, 14) };
        void Fact(string key, string glyph, string value)
        {
            var texts = new StackPanel { Spacing = 1, VerticalAlignment = VerticalAlignment.Center };
            texts.Children.Add(new TextBlock { Text = Loc.T(key), Style = (Style)Application.Current.Resources["Muted"] });
            texts.Children.Add(new TextBlock { Text = value, FontWeight = Microsoft.UI.Text.FontWeights.SemiBold, IsTextSelectionEnabled = true, TextWrapping = TextWrapping.Wrap, FlowDirection = FlowDirection.LeftToRight, HorizontalAlignment = HorizontalAlignment.Left });
            var row = new Grid { ColumnSpacing = 12, Margin = new Thickness(4), Style = (Style)Application.Current.Resources["Inset"] };
            row.ColumnDefinitions.Add(new ColumnDefinition { Width = GridLength.Auto });
            row.ColumnDefinitions.Add(new ColumnDefinition());
            row.Children.Add(new IconChip { Glyph = glyph, Width = 34, Height = 34 });
            Grid.SetColumn(texts, 1);
            row.Children.Add(texts);
            FlexPanel.SetFlexBasis(row, 236);
            FlexPanel.SetFlexGrow(row, 1);
            facts.Children.Add(row);
        }
        Fact("ConnectionDetails_ConnectionType", c.Kind.Glyph(), c.Kind.DisplayName());
        Fact("ConnectionDetails_IPAddress", "\uE774", c.IpAddress);
        Fact("ConnectionDetails_SubnetMask", "\uE8A1", c.SubnetMask);
        Fact("ConnectionDetails_DefaultGateway", "\uE80F", c.Gateway);
        Fact("ConnectionDetails_DNSServers", "\uE968", c.Dns);
        Fact("ConnectionDetails_MACAddress", "\uE928", c.Mac);
        Fact("ConnectionDetails_LinkSpeed", "\uEC4A", Format.LinkSpeed(c.LinkSpeed));
        Fact("ConnectionDetails_BytesReceived", "\uE896", Format.Size(c.BytesReceived));
        Fact("ConnectionDetails_BytesSent", "\uE898", Format.Size(c.BytesSent));
        return new FoldCard(c.Kind.Glyph(), c.Name, c.Description, state, facts, open) { Tag = c.Name };
    }

    private void Refresh_Click(object sender, RoutedEventArgs e) => Refresh();

    private void Auto_Toggled(object sender, RoutedEventArgs e)
    {
        if (!IsLoaded || AutoSwitch.IsOn == App.Current.Settings.AutoSelect) return;
        App.Current.Monitor(AutoSwitch.IsOn ? null : App.Current.LastSample?.Adapter ?? "");
    }
}
