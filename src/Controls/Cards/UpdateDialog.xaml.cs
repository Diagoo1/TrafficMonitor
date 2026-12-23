using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Media;
using TrafficMonitor.Core;
using TrafficMonitor.Services;

namespace TrafficMonitor.Controls;

/// <summary>Looks for an update, shows the download, and offers to install it, all in one small window.</summary>
public sealed partial class UpdateDialog : ContentDialog
{
    public static bool IsOpen { get; private set; }

    private static UpdateService Updates => App.Current.Updates;

    private UpdateDialog(FrameworkElement owner)
    {
        InitializeComponent();
        Look.MovesWindow(this);
        InstalledText.Text = UpdateService.Current.ToString(3);
        XamlRoot = owner.XamlRoot;
        RequestedTheme = owner.ActualTheme;
        FlowDirection = Loc.FlowDirection;
        FontFamily = new FontFamily(Loc.FontFamily);
    }

    public static async Task ShowForAsync(FrameworkElement owner)
    {
        if (IsOpen) return;
        IsOpen = true;
        var dialog = new UpdateDialog(owner);
        Updates.Changed += dialog.Show;
        try
        {
            if (Updates.State is not (UpdateState.Ready or UpdateState.Downloading)) Check(); // first, so that the window opens with what it is doing
            dialog.Show();
            await dialog.ShowAsync();
        }
        finally { Updates.Changed -= dialog.Show; IsOpen = false; }
    }

    private static async void Check() => await Updates.CheckAsync(automatic: false);

    private const int LeastChecking = 1100; // an answer can come within a blink, which would look like a flicker
    private long _checkingSince;
    private bool _waits;

    private async void Show()
    {
        if (_waits) return;
        var state = Updates.State;
        if (state == UpdateState.Checking) _checkingSince = Environment.TickCount64;
        else if (_checkingSince > 0)
        {
            int left = (int)(_checkingSince + LeastChecking - Environment.TickCount64);
            _checkingSince = 0;
            if (left > 0)
            {
                _waits = true;
                await Task.Delay(left);
                _waits = false;
                state = Updates.State;
            }
        }
        bool checking = state == UpdateState.Checking;
        Busy.IsActive = checking;
        Ring.Visibility = checking ? Visibility.Collapsed : Visibility.Visible;
        Ring.Value = state == UpdateState.Downloading ? Updates.Progress : 0; // otherwise a quiet circle around the logo
        Badge.Visibility = checking ? Visibility.Collapsed : Visibility.Visible;
        BadgeIcon.Glyph = state switch
        {
            UpdateState.UpToDate => "\uE73E", UpdateState.Downloading => "\uE896", UpdateState.Ready => "\uE7B8",
            UpdateState.OnlyOnPage => "\uE774", UpdateState.Failed => "\uE783", _ => "\uE895",
        };
        TitleText.Text = state switch
        {
            UpdateState.UpToDate => Loc.T("Update_UpToDate"),
            UpdateState.Downloading => Loc.T("Update_Downloading", Updates.NewVersion),
            UpdateState.Ready => Loc.T("Update_Ready", Updates.NewVersion),
            UpdateState.OnlyOnPage => Loc.T("Update_Page", Updates.NewVersion),
            UpdateState.Failed => Loc.T("Update_FailedTitle"),
            _ => Loc.T("Update_Checking"),
        };
        NoteText.Text = state switch
        {
            UpdateState.UpToDate => Loc.T("Update_LatestHint"),
            UpdateState.Failed => Loc.T("Update_FailedHint"),
            UpdateState.Downloading => $"{Updates.Progress:0}% · {Loc.T("Update_Background")}",
            _ => "", // its place stays, so the window keeps its size
        };
        NewestText.Text = state switch
        {
            UpdateState.UpToDate => UpdateService.Current.ToString(3),
            UpdateState.Downloading or UpdateState.Ready or UpdateState.OnlyOnPage => $"{Updates.NewVersion}",
            _ => "–",
        };
        var action = state switch { UpdateState.Ready => "Update_Install", UpdateState.OnlyOnPage => "Update_OpenPage", UpdateState.Failed => "Update_Check", _ => null };
        MainButton.Content = action is null ? null : Loc.T(action);
        MainButton.Visibility = action is null ? Visibility.Collapsed : Visibility.Visible;
        MainColumn.Width = action is null ? new GridLength(0) : new GridLength(1, GridUnitType.Star);
    }

    private void Close_Click(object sender, RoutedEventArgs e) => Hide();

    private void Main_Click(object sender, RoutedEventArgs e)
    {
        if (Updates.State == UpdateState.Failed) { Check(); return; }
        Hide();
        if (Updates.State == UpdateState.Ready) Updates.Install(quiet: false); else UpdateService.OpenPage();
    }
}
