using Microsoft.UI;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Media;
using TrafficMonitor.Models;
using Windows.UI;

namespace TrafficMonitor.Core;

/// <summary>
/// The colour of the app: one colour, or two that make a gradient. It is written into the shared brushes,
/// ours and the ones the Windows controls use, so everything on screen changes at once.
/// </summary>
public static class Accent
{
    public const string Default = "#5CCBEA"; // the blue of the logo

    private static Color _start = ColorText.Parse(Default, Colors.White), _end = _start;
    private static string _window = "";
    private static bool _applied;

    /// <summary>Our own colours of one theme.</summary>
    public static ResourceDictionary Brushes(bool light) => (ResourceDictionary)Application.Current.Resources.MergedDictionaries[^1].ThemeDictionaries[light ? "Light" : "Dark"];

    public static event Action? Changed;

    public static void Apply(SettingsData settings)
    {
        var start = ColorText.Parse(settings.AccentColor, ColorText.Parse(Default, Colors.White));
        var end = ColorText.Parse(settings.AccentColor2, start);
        if (_applied && start == _start && end == _end && settings.WindowColor == _window) return;
        (_start, _end, _window, _applied) = (start, end, settings.WindowColor, true);
        var ours = Application.Current.Resources;
        foreach (bool light in (bool[])[false, true])
        {
            var app = Brushes(light);
            var windows = (ResourceDictionary)ours.MergedDictionaries[0].ThemeDictionaries[light ? "Light" : "Default"];
            Color a = Fit(start, light), b = Fit(end, light), up = Upload(light), down = Download(light);
            var on = Math.Min(Contrast(Colors.White, a), Contrast(Colors.White, b)) >= 3.6 ? Colors.White : Mix(a, Colors.Black, 0.86);

            Solid(app, "BrandBrush", a);
            Solid(app, "OnBrandBrush", on);
            Solid(app, "BarBrush", light ? Mix(a, Rgb(0xE2E5EA), 0.66) : Mix(a, Rgb(0x35363D), 0.62));
            Solid(app, "CoverBrush", light ? Mix(a, Colors.White, 0.86) : Mix(a, Rgb(0x101216), 0.88));
            Gradient(app, "BrandFillBrush", a, b);
            Gradient(app, "BrandSoftBrush", Alpha(a, 0.24), Alpha(b, 0.24));
            Gradient(app, "BrandHoverBrush", Mix(a, light ? Colors.Black : Colors.White, 0.1), Mix(b, light ? Colors.Black : Colors.White, 0.1));
            Solid(app, "IconBrush", light ? Mix(a, Rgb(0x3A4250), 0.55) : Mix(a, Colors.White, 0.62));
            Solid(app, "TileBrush", light ? Mix(Ground(true), Colors.White, 0.75) : Mix(Ground(false), Colors.White, 0.07));
            Gradient(app, "BannerBrush", Mix(a, light ? Colors.White : Rgb(0x0B0D12), light ? 0.62 : 0.68), Mix(b, light ? Colors.White : Rgb(0x0B0D12), light ? 0.78 : 0.82));
            Gradient(app, "SegmentedToggleSelectionIndicatorBrush", Alpha(a, 0.24), Alpha(b, 0.24));
            foreach (var state in (string[])["", "PointerOver", "Pressed"])
            {
                Solid(app, "SegmentedToggleItemForegroundSelected" + state, light ? Rgb(0x1B1B1B) : Colors.White);
                double strength = state == "Pressed" ? 0.18 : 0.24; // the chosen page looks like the chosen tab
                Gradient(app, "NavigationViewItemBackgroundSelected" + state, Alpha(a, strength), Alpha(b, strength));
            }

            Solid(app, "UploadBrush", up);
            Solid(app, "DownloadBrush", down);
            Gradient(app, "UploadGaugeBrush", Fit(Turn(up, 26), light), up);
            Gradient(app, "DownloadGaugeBrush", Fit(Turn(down, -28), light), down);
            Gradient(app, "UploadAreaBrush", up, Alpha(up, 0));
            Gradient(app, "DownloadAreaBrush", down, Alpha(down, 0));

            foreach (var key in (string[])["AccentFillColorDefaultBrush", "AccentFillColorSecondaryBrush", "AccentFillColorTertiaryBrush",
                "AccentTextFillColorPrimaryBrush", "AccentTextFillColorSecondaryBrush", "AccentTextFillColorTertiaryBrush",
                "AccentAAFillColorDefaultBrush", "AccentAAFillColorSecondaryBrush", "AccentAAFillColorTertiaryBrush",
                "SystemControlHighlightAccentBrush", "SystemControlForegroundAccentBrush", "SystemControlBackgroundAccentBrush", "SystemControlHyperlinkTextBrush"])
                Solid(windows, key, a);
            Solid(windows, "AccentFillColorSelectedTextBackgroundBrush", Mix(a, Colors.Black, 0.35)); // white text goes on it
            Solid(windows, "TextOnAccentFillColorPrimaryBrush", on);
            Solid(windows, "TextOnAccentFillColorSecondaryBrush", Alpha(on, 0.7));
            Solid(windows, "TextOnAccentAAFillColorPrimaryBrush", on);

            // Pop-ups, menus, lists and dialogs stand on the colour of the window, a little lighter; the accent has no part in it.
            var popup = Mix(Ground(light), Colors.White, light ? 0.6 : 0.05);
            Glass(windows, "AcrylicInAppFillColorDefaultBrush", popup);
            Glass(windows, "AcrylicBackgroundFillColorDefaultBrush", popup);
            Solid(windows, "DesktopAcrylicTransparentBrush", popup);
            Solid(windows, "SolidBackgroundFillColorQuarternaryBrush", popup);
            foreach (var key in (string[])["SurfaceStrokeColorFlyoutBrush", "SurfaceStrokeColorDefaultBrush", "CardStrokeColorDefaultBrush", "CardStrokeColorDefaultSolidBrush"])
                Solid(windows, key, Colors.Transparent); // no frames
            Solid(windows, "SolidBackgroundFillColorBaseBrush", Ground(light));
            if (light) Solid(windows, "CardBackgroundFillColorDefaultBrush", Colors.White);
            Solid(windows, "SystemFillColorAttentionBrush", a);
            Solid(windows, "SystemFillColorAttentionBackgroundBrush", Alpha(a, light ? 0.1 : 0.12));
            Solid(windows, "SubtleFillColorSecondaryBrush", Alpha(a, 0.12));
            Solid(windows, "SubtleFillColorTertiaryBrush", Alpha(a, 0.07));
        }
        Changed?.Invoke();
    }

    /// <summary>The colour behind everything: the one of Windows 11, or the user's own, made dark or light enough for the theme.</summary>
    public static Color Ground(bool light) => Ground(_window, light);

    public static Color Ground(string window, bool light)
    {
        if (window.Length == 0) return Rgb(light ? 0xF3F3F3u : 0x202020u);
        var c = ColorText.Parse(window, Rgb(0x202020));
        c.A = 255;
        var (h, s, l) = ToHsl(c);
        return light ? FromHsl(h, Math.Min(s, 0.6), Math.Max(l, 0.93)) : FromHsl(h, Math.Min(s, 0.6), Math.Min(l, 0.17));
    }

    /// <summary>A window colour made stronger, for the small squares it is chosen from.</summary>
    public static Color Sample(string window, bool light)
    {
        if (window.Length == 0) return Mix(Ground("", light), light ? Colors.Black : Colors.White, light ? 0.2 : 0.34);
        var (h, s, l) = ToHsl(Ground(window, light));
        return light ? FromHsl(h, s, l - 0.1) : FromHsl(h, s, l < 0.03 ? l : l + 0.1);
    }

    /// <summary>
    /// Library styles look up their colours in the control and in their own files, not in App.xaml, so a control
    /// gets the shared brushes whose names start with the prefix. High contrast keeps the library's own.
    /// </summary>
    public static void Share(FrameworkElement control, string prefix, string? libraryName = null)
    {
        foreach (var theme in (string[])["Light", "Dark"])
        {
            var own = new ResourceDictionary();
            foreach (var (key, brush) in Brushes(theme == "Light"))
                if (key is string name && name.StartsWith(prefix, StringComparison.Ordinal)) own[libraryName ?? name] = brush;
            control.Resources.ThemeDictionaries[theme] = own;
        }
    }

    public static Color Upload(bool light) => Fit(_start, light);

    /// <summary>A colour on the way from the first to the second.</summary>
    public static Color Between(bool light, double share) => Mix(Fit(_start, light), Fit(_end, light), share);

    /// <summary>The second colour when it is different enough, otherwise a neighbour of the first, so the two directions never look alike.</summary>
    public static Color Download(bool light)
    {
        var (h1, s1, _) = ToHsl(_start);
        var (h2, s2, _) = ToHsl(_end);
        double apart = Math.Abs(h1 - h2) % 360;
        if (_start != _end && s2 > 0.12 && Math.Min(apart, 360 - apart) >= 35) return Fit(_end, light);
        return Fit(s1 < 0.12 ? Rgb(0x4ADE80) : Turn(_start, 30), light);
    }

    private static void Solid(ResourceDictionary dictionary, string key, Color color)
    {
        if (dictionary.TryGetValue(key, out var value) && value is SolidColorBrush brush) brush.Color = color;
        else Log.Info("Accent: no brush " + key);
    }

    private static void Glass(ResourceDictionary dictionary, string key, Color color)
    {
        if (dictionary.TryGetValue(key, out var value) && value is AcrylicBrush brush)
            (brush.TintColor, brush.FallbackColor, brush.AlwaysUseFallback) = (color, color, true); // plain: calmer, and a long list scrolls smoothly on it
        else Log.Info("Accent: no acrylic " + key);
    }

    private static void Gradient(ResourceDictionary dictionary, string key, Color first, Color second)
    {
        if (dictionary.TryGetValue(key, out var value) && value is LinearGradientBrush brush) (brush.GradientStops[0].Color, brush.GradientStops[1].Color) = (first, second);
        else Log.Info("Accent: no gradient " + key);
    }

    // ---------- colour arithmetic ----------

    private static Color Rgb(uint v) => Color.FromArgb(255, (byte)(v >> 16), (byte)(v >> 8), (byte)v);
    private static Color Alpha(Color c, double alpha) => Color.FromArgb((byte)(255 * alpha), c.R, c.G, c.B);

    private static Color Mix(Color a, Color b, double share)
    {
        byte Part(byte x, byte y) => (byte)Math.Round(x + (y - x) * share);
        return Color.FromArgb(255, Part(a.R, b.R), Part(a.G, b.G), Part(a.B, b.B));
    }

    private static double Luminance(Color c)
    {
        static double Part(byte v) { double x = v / 255.0; return x <= 0.04045 ? x / 12.92 : Math.Pow((x + 0.055) / 1.055, 2.4); }
        return 0.2126 * Part(c.R) + 0.7152 * Part(c.G) + 0.0722 * Part(c.B);
    }

    private static double Contrast(Color a, Color b)
    {
        double x = Luminance(a), y = Luminance(b);
        return (Math.Max(x, y) + 0.05) / (Math.Min(x, y) + 0.05);
    }

    /// <summary>The same colour, made darker on white or lighter on black until text in it can be read.</summary>
    private static Color Fit(Color c, bool light)
    {
        c.A = 255;
        var (h, s, l) = ToHsl(c);
        var back = light ? Colors.White : Rgb(0x2B2B2B);
        for (int i = 0; i < 100 && Contrast(c, back) < (light ? 4.5 : 5); i++) c = FromHsl(h, s, l = Math.Clamp(l + (light ? -0.01 : 0.01), 0, 1));
        return c;
    }

    private static Color Turn(Color c, double degrees)
    {
        var (h, s, l) = ToHsl(c);
        return FromHsl((h + degrees + 360) % 360, s * 0.8, l);
    }

    private static (double H, double S, double L) ToHsl(Color c)
    {
        double r = c.R / 255.0, g = c.G / 255.0, b = c.B / 255.0, max = Math.Max(r, Math.Max(g, b)), min = Math.Min(r, Math.Min(g, b)), d = max - min, l = (max + min) / 2;
        if (d == 0) return (0, 0, l);
        double h = max == r ? (g - b) / d + (g < b ? 6 : 0) : max == g ? (b - r) / d + 2 : (r - g) / d + 4;
        return (h * 60, d / (1 - Math.Abs(2 * l - 1)), l);
    }

    private static Color FromHsl(double h, double s, double l)
    {
        double c = (1 - Math.Abs(2 * l - 1)) * s, x = c * (1 - Math.Abs(h / 60 % 2 - 1)), m = l - c / 2;
        var (r, g, b) = (int)(h / 60) switch { 0 => (c, x, 0.0), 1 => (x, c, 0.0), 2 => (0.0, c, x), 3 => (0.0, x, c), 4 => (x, 0.0, c), _ => (c, 0.0, x) };
        byte Part(double v) => (byte)Math.Round(255 * Math.Clamp(v + m, 0, 1));
        return Color.FromArgb(255, Part(r), Part(g), Part(b));
    }
}
