using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;
using TrafficMonitor.Core;
using TrafficMonitor.Models;

namespace TrafficMonitor.Shell;

/// <summary>The connection, its speed now and today's total, at the foot of the menu on every page.</summary>
public sealed partial class LiveCard : UserControl
{
    public LiveCard()
    {
        InitializeComponent();
        Loaded += (_, _) => { App.Current.SampleReceived += Show; if (App.Current.LastSample is { } sample) Show(sample); };
        Unloaded += (_, _) => App.Current.SampleReceived -= Show;
    }

    private void Show(NetworkSample sample)
    {
        var settings = App.Current.Settings;
        KindIcon.Glyph = sample.IsConnected ? sample.Kind.Glyph() : "\uF384";
        NameText.Text = sample.IsConnected ? sample.Adapter : Loc.T("Nav_Offline");
        DownText.Text = Format.Speed(sample.Download, settings);
        UpText.Text = Format.Speed(sample.Upload, settings);
        TodayText.Text = Format.Size(sample.TodayTotal);
        bool any = sample.TodayTotal > 0;
        UpPart.Width = new GridLength(any ? sample.TodayUpload : 1, GridUnitType.Star);
        DownPart.Width = new GridLength(any ? sample.TodayDownload : 1, GridUnitType.Star);
    }
}
