using System.Globalization;
using TrafficMonitor.Models;

namespace TrafficMonitor.Core;

/// <summary>The one place that turns bytes into text, so every window honours the unit settings.</summary>
public static class Format
{
    private static readonly string[] ByteUnits = ["B/s", "KB/s", "MB/s", "GB/s"];
    private static readonly string[] BitUnits = ["bps", "Kbps", "Mbps", "Gbps"];
    private static readonly string[] ShortUnits = ["B", "K", "M", "G"];
    private static readonly string[] SizeUnits = ["B", "KB", "MB", "GB", "TB"];

    public static string Speed(double bytesPerSecond, SettingsData s) =>
        Speed(bytesPerSecond, s, s.SpeedShortMode, s.SeparateValueUnit, 4, 0);

    public static string TaskbarSpeed(double bytesPerSecond, SettingsData s) =>
        Speed(bytesPerSecond, s, s.TaskbarShortMode, s.TaskbarSeparateValueUnit, s.DigitsNumber, 1);

    private static string Speed(double bytes, SettingsData s, bool shortMode, bool space, int digits, int minUnit)
    {
        double step = s.UnitByte ? 1024 : 1000;
        double value = Math.Max(0, s.UnitByte ? bytes : bytes * 8);

        int unit = 0;
        if (s.SpeedUnit is 1 or 2)
            for (; unit < s.SpeedUnit; unit++) value /= step;
        else
            // 999.5 and up would round to four digits, so move on to the next unit
            while (unit < 3 && (unit < minUnit || value >= 999.5)) { value /= step; unit++; }

        string name = shortMode
            ? (s.UnitByte ? ShortUnits[unit] : ShortUnits[unit].ToLowerInvariant())
            : (s.UnitByte ? ByteUnits : BitUnits)[unit];

        int decimals = unit == 0 ? 0 : shortMode ? (value < 9.95 ? 1 : 0)
            : Math.Clamp(digits - IntegerDigits(value), 0, 2);
        return value.ToString("F" + decimals, CultureInfo.InvariantCulture) + (space ? " " : "") + name;
    }

    public static string Size(long bytes)
    {
        double value = bytes;
        int unit = 0;
        while (value >= 1024 && unit < SizeUnits.Length - 1) { value /= 1024; unit++; }
        return value.ToString(unit == 0 ? "F0" : "F2", CultureInfo.InvariantCulture) + " " + SizeUnits[unit];
    }

    public static string LinkSpeed(long bitsPerSecond) => bitsPerSecond switch
    {
        <= 0 => Loc.T("Common_NA"),
        >= 1_000_000_000 => (bitsPerSecond / 1e9).ToString("0.#", CultureInfo.InvariantCulture) + " Gbps",
        >= 1_000_000 => (bitsPerSecond / 1e6).ToString("0.#", CultureInfo.InvariantCulture) + " Mbps",
        _ => (bitsPerSecond / 1e3).ToString("0.#", CultureInfo.InvariantCulture) + " Kbps",
    };

    private static int IntegerDigits(double value) => value < 9.995 ? 1 : value < 99.95 ? 2 : value < 999.5 ? 3 : 4;
}
