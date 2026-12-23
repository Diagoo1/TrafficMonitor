using DevWinUI;
using Microsoft.UI.Composition;
using Microsoft.UI.Text;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Automation;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Hosting;
using Microsoft.UI.Xaml.Media;
using TrafficMonitor.Core;

namespace TrafficMonitor.Shell;

/// <summary>DevWinUI's welcome scene with the app's own icons. The first time it waits; later it leaves by itself.</summary>
public sealed partial class WelcomeView : UserControl
{
    private readonly DispatcherTimer _timer = new() { Interval = TimeSpan.FromSeconds(5) };
    private bool _done;

    /// <summary>The page to open, if one of the icons was chosen, and whether to start the tour.</summary>
    public event Action<string?, bool>? Finished;

    public WelcomeView(bool first)
    {
        OpacityTransition = new ScalarTransition { Duration = TimeSpan.FromMilliseconds(260) };
        var hero = new WelcomeHero
        {
            LogoAsset = "ms-appx:///Assets/Icons/Logo.png", Playback = WelcomeHeroPlayback.Intro, HorizontalAlignment = HorizontalAlignment.Stretch, VerticalAlignment = VerticalAlignment.Top,
            Modules =
            [
                new WelcomeHeroModule("ms-appx:///Assets/Welcome/home.png", ShellWindow.Dashboard, Loc.T("Nav_Dashboard")),
                new WelcomeHeroModule("ms-appx:///Assets/Welcome/programs.png", ShellWindow.Processes, Loc.T("Nav_Processes")),
                new WelcomeHeroModule("ms-appx:///Assets/Welcome/speed.png", ShellWindow.SpeedTest, Loc.T("Menu_SpeedTest")),
                new WelcomeHeroModule("ms-appx:///Assets/Welcome/history.png", ShellWindow.History, Loc.T("Nav_History")),
                new WelcomeHeroModule("ms-appx:///Assets/Welcome/links.png", ShellWindow.Connections, Loc.T("Nav_Connections")),
                new WelcomeHeroModule("ms-appx:///Assets/Welcome/colours.png", ShellWindow.Settings, Loc.T("Nav_Settings")),
            ],
        };
        // The scene has its own four colours; it gets ours, also for what it adds while it plays.
        var paint = new DispatcherTimer { Interval = TimeSpan.FromMilliseconds(80) };
        int painted = 0;
        paint.Tick += (_, _) => { Paint(hero); if (++painted > 40) paint.Stop(); };
        hero.Loaded += (_, _) => { Paint(hero); paint.Start(); };
        Unloaded += (_, _) => paint.Stop();
        hero.ModuleInvoked += (_, tag) => Leave(tag, tour: false);

        var title = new TextBlock { Text = Loc.T("Welcome_Title"), FontSize = 38, FontWeight = FontWeights.Bold, HorizontalAlignment = HorizontalAlignment.Center, TextAlignment = TextAlignment.Center, TextWrapping = TextWrapping.Wrap };
        var text = new TextBlock { Text = Loc.T("Welcome_Text"), FontSize = 15, Opacity = 0.75, HorizontalAlignment = HorizontalAlignment.Center, TextAlignment = TextAlignment.Center, TextWrapping = TextWrapping.Wrap };
        var start = Round(Loc.T("Welcome_Start"), () => Leave(null, tour: false));
        var buttons = new StackPanel { Orientation = Orientation.Horizontal, Spacing = 12, HorizontalAlignment = HorizontalAlignment.Center, Margin = new Thickness(0, 14, 0, 0) };
        if (first)
        {
            var tour = Round(Loc.T("Welcome_Tour"), () => Leave(null, tour: true));
            tour.Style = (Style)Application.Current.Resources["AccentButtonStyle"];
            buttons.Children.Add(tour);
        }
        else start.Style = (Style)Application.Current.Resources["AccentButtonStyle"];
        buttons.Children.Add(start);

        var texts = new StackPanel { Spacing = 8, Margin = new Thickness(32, 8, 32, 24), VerticalAlignment = VerticalAlignment.Center, Children = { title, text, buttons } };
        if (!first)
        {
            var hide = new CheckBox { Content = Loc.T("Welcome_Hide"), HorizontalAlignment = HorizontalAlignment.Center, Margin = new Thickness(0, 6, 0, 0) };
            hide.Click += (_, _) => { _timer.Stop(); App.Current.Settings.ShowWelcome = hide.IsChecked != true; App.Current.SettingsChanged(); };
            texts.Children.Add(hide);
            _timer.Tick += (_, _) => Leave(null, tour: false);
            PointerMoved += (_, _) => { if (_timer.IsEnabled) { _timer.Stop(); _timer.Start(); } };
            Loaded += (_, _) => _timer.Start();
        }
        // The scene brings these in once the icons have landed.
        var made = new Controls.MadeWithLove { Size = 14, HorizontalAlignment = HorizontalAlignment.Center, Margin = new Thickness(0, 0, 0, 26) };
        foreach (var part in (UIElement[])[title, text, buttons, made]) hero.RevealTargets.Add(part);

        var root = new Grid { Children = { hero, texts, made } };
        root.RowDefinitions.Add(new RowDefinition { Height = GridLength.Auto });
        root.RowDefinitions.Add(new RowDefinition());
        root.RowDefinitions.Add(new RowDefinition { Height = GridLength.Auto });
        Grid.SetRow(made, 2);
        Grid.SetRow(texts, 1);
        Content = new Border { Child = root, Style = Ground() };
        AutomationProperties.SetName(this, title.Text);
        Unloaded += (_, _) => _timer.Stop();
    }

    private static void Paint(WelcomeHero hero)
    {
        bool light = hero.ActualTheme == ElementTheme.Light;
        if (Look.All<Grid>(hero).FirstOrDefault(g => g.Name == "PART_SceneHost") is { } host && ElementCompositionPreview.GetElementChildVisual(host) is { } scene) Walk(scene);

        void Walk(Visual visual)
        {
            if (visual is SpriteVisual { Brush: CompositionGradientBrush brush })
                foreach (var stop in brush.ColorStops)
                {
                    var c = stop.Color;
                    double spread = Math.Max(c.R, Math.Max(c.G, c.B)) - Math.Min(c.R, Math.Min(c.G, c.B));
                    if (spread < 90) continue; // greys, and the dark sky
                    double share = c.R > c.B && c.R > c.G ? 0 : c.R > c.B ? 0.35 : c.G > c.B ? 0.7 : 1;
                    var ours = Accent.Between(light, share);
                    if (Enumerable.Range(0, 4).Any(i => Accent.Between(light, new[] { 0, 0.35, 0.7, 1 }[i]) is var o && (o.R, o.G, o.B) == (c.R, c.G, c.B))) continue;
                    stop.Color = Windows.UI.Color.FromArgb(c.A, ours.R, ours.G, ours.B);
                }
            if (visual is ContainerVisual container) foreach (var child in container.Children) Walk(child);
        }
    }

    private static Style Ground() => (Style)Application.Current.Resources["WelcomeGround"];

    private static Button Round(string text, Action action)
    {
        var button = new Button { Content = text, MinWidth = 150, Height = 40, CornerRadius = new CornerRadius(20) };
        button.Click += (_, _) => action();
        return button;
    }

    private async void Leave(string? page, bool tour)
    {
        if (_done) return;
        _done = true;
        _timer.Stop();
        IsHitTestVisible = false;
        Opacity = 0;
        await Task.Delay(260);
        Finished?.Invoke(page, tour);
    }
}
