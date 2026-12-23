using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;
using TrafficMonitor.Core;
using TrafficMonitor.Services;

namespace TrafficMonitor.Controls;

/// <summary>The version in use, what is going on with updates, and the button for the next step.</summary>
public sealed partial class UpdateCard : UserControl
{
    private readonly AppCard _card = new() { HeaderIcon = AppCard.AccentIcon("\uE895") };
    private readonly ProgressBar _bar = new() { Width = 120, Maximum = 100, VerticalAlignment = VerticalAlignment.Center };
    private readonly Button _button = new() { MinWidth = 120 };

    public UpdateCard()
    {
        _card.Title = Loc.T("Update_Title");
        _card.Inner = new StackPanel { Orientation = Orientation.Horizontal, Spacing = 12, Children = { _bar, _button } };
        Content = _card;
        _button.Click += async (_, _) =>
        {
            var updates = App.Current.Updates;
            if (updates.State == UpdateState.Ready) updates.Install(quiet: false);
            else if (updates.State == UpdateState.OnlyOnPage) UpdateService.OpenPage();
            else await updates.CheckAsync(automatic: false);
        };
        Loaded += (_, _) => { App.Current.Updates.Changed += Show; Show(); };
        Unloaded += (_, _) => App.Current.Updates.Changed -= Show;
    }

    private void Show()
    {
        var updates = App.Current.Updates;
        var state = updates.State;
        _card.Description = state switch
        {
            UpdateState.Checking => Loc.T("Update_Checking"),
            UpdateState.UpToDate => Loc.T("Update_Latest", UpdateService.Current.ToString(3)),
            UpdateState.Downloading => $"{Loc.T("Update_Downloading", updates.NewVersion)} {updates.Progress:0}%",
            UpdateState.Ready => Loc.T("Update_Ready", updates.NewVersion),
            UpdateState.OnlyOnPage => Loc.T("Update_Page", updates.NewVersion),
            UpdateState.Failed => Loc.T("Update_Failed"),
            _ => Loc.T("About_Version", UpdateService.Current.ToString(3)),
        };
        bool busy = state is UpdateState.Checking or UpdateState.Downloading;
        _bar.Visibility = busy ? Visibility.Visible : Visibility.Collapsed;
        _bar.IsIndeterminate = state == UpdateState.Checking;
        _bar.Value = updates.Progress;
        _button.IsEnabled = !busy;
        _button.Content = Loc.T(state switch { UpdateState.Ready => "Update_Install", UpdateState.OnlyOnPage => "Update_OpenPage", _ => "Update_Check" });
    }
}
