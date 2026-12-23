using System.Globalization;
using System.Text.Json;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Markup;

namespace TrafficMonitor.Core;

public static class Loc
{
    public static readonly (string Code, string Name)[] Languages =
    [
        ("en", "English"), ("ar", "العربية"), ("fr", "Français"), ("es", "Español"), ("ru", "Русский"),
    ];

    private static readonly Dictionary<string, string> English = Read("en");
    private static Dictionary<string, string> _current = English;

    public static string Language { get; private set; } = "en";
    public static CultureInfo Culture { get; private set; } = CultureInfo.GetCultureInfo("en-US");
    public static bool IsRtl => Language == "ar";
    public static FlowDirection FlowDirection => IsRtl ? FlowDirection.RightToLeft : FlowDirection.LeftToRight;

    /// <summary>The font of every text: our own unless another one was chosen.</summary>
    public static string FontFamily { get; set; } = Fonts.Own;

    public static void SetLanguage(string code)
    {
        Language = Languages.Any(l => l.Code == code) ? code : "en";
        _current = Language == "en" ? English : Read(Language);

        // Arabic keeps Gregorian dates and Latin digits, as in the previous version.
        var culture = new CultureInfo(Language switch
        {
            "ar" => "ar-EG", "fr" => "fr-FR", "es" => "es-ES", "ru" => "ru-RU", _ => "en-US",
        });
        if (Language == "ar")
            culture.DateTimeFormat.Calendar = new GregorianCalendar();
        Culture = culture;
    }

    public static string T(string key) =>
        _current.TryGetValue(key, out var value) || English.TryGetValue(key, out value) ? value : key;

    public static string T(string key, params object[] args) =>
        string.Format(CultureInfo.InvariantCulture, T(key), args);

    private static Dictionary<string, string> Read(string code)
    {
        using var stream = typeof(Loc).Assembly.GetManifestResourceStream($"Lang.{code}.json")
            ?? throw new InvalidOperationException($"Missing language file {code}.json");
        return JsonSerializer.Deserialize(stream, AppJson.Default.DictionaryStringString)!;
    }
}

/// <summary>XAML: Text="{core:Loc Key=Menu_About}"</summary>
[MarkupExtensionReturnType(ReturnType = typeof(string))]
public sealed partial class LocExtension : MarkupExtension
{
    public string Key { get; set; } = "";
    protected override object ProvideValue() => Loc.T(Key);
}
