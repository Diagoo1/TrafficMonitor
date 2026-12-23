using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;
using TrafficMonitor.Controls;
using TrafficMonitor.Core;

namespace TrafficMonitor.Views;

public sealed partial class AboutPage : Page
{
    public AboutPage()
    {
        InitializeComponent();
        if (Loc.IsRtl) foreach (var part in CodeMark.Children.OfType<FrameworkElement>()) part.HorizontalAlignment = HorizontalAlignment.Left; // the outer side of the card
        NavigationCacheMode = Microsoft.UI.Xaml.Navigation.NavigationCacheMode.Required; // one page per window, not one per visit
        VersionText.Text = Loc.T("About_Version", typeof(App).Assembly.GetName().Version!.ToString(3));
    }

    private async void Update_Click(object sender, RoutedEventArgs e) => await UpdateDialog.ShowForAsync(this);

    /// <summary>The page of the app itself; its own website goes here once it is online.</summary>
    private const string Website = "https://github.com/Diagoo1/TrafficMonitor";

    private void Website_Click(object sender, RoutedEventArgs e) => App.Current.Launch(Website);
    private void Donate_Click(object sender, RoutedEventArgs e) => App.Current.Launch("https://paypal.me/Diagoo1");
    private void Email_Click(object sender, RoutedEventArgs e) => App.Current.Launch("mailto:tarek.sadek44@gmail.com");
    private void Data_Click(object sender, RoutedEventArgs e) => App.Current.Launch(AppPaths.DataFolder);
}
