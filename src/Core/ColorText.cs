using System.Globalization;
using Windows.UI;

namespace TrafficMonitor.Core;

public static class ColorText
{
    /// <summary>Reads #RRGGBB or #AARRGGBB.</summary>
    public static Color Parse(string? text, Color fallback)
    {
        var hex = text?.TrimStart('#') ?? "";
        if (hex.Length is not (6 or 8) || !uint.TryParse(hex, NumberStyles.HexNumber, CultureInfo.InvariantCulture, out var v)) return fallback;
        return Color.FromArgb(hex.Length == 6 ? (byte)255 : (byte)(v >> 24), (byte)(v >> 16), (byte)(v >> 8), (byte)v);
    }

    public static string ToHex(Color c) => $"#{c.A:X2}{c.R:X2}{c.G:X2}{c.B:X2}";
}
