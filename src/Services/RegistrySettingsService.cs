using System.Globalization;
using System.Reflection;
using Microsoft.Win32;
using TrafficMonitor.Core;
using TrafficMonitor.Models;

namespace TrafficMonitor.Services;

/// <summary>Loads and saves every property of <see cref="SettingsData"/>, so none can be forgotten.</summary>
public static class RegistrySettingsService
{
    private static readonly PropertyInfo[] Properties =
        typeof(SettingsData).GetProperties().Where(p => p.CanWrite).ToArray();

    /// <summary>Puts the defaults back into the same object, which other parts of the app hold on to.</summary>
    public static void Reset(SettingsData settings)
    {
        var defaults = new SettingsData();
        foreach (var property in Properties)
            if (property.Name is not (nameof(SettingsData.Language) or nameof(SettingsData.LimitAlertStamp) or nameof(SettingsData.LastVersion) or nameof(SettingsData.UpdateTried) or nameof(SettingsData.TourSeen)))
                property.SetValue(settings, property.GetValue(defaults));
    }

    // ---------- changes that wait for "Apply" ----------

    public static void Copy(SettingsData from, SettingsData to) { foreach (var p in Properties) p.SetValue(to, p.GetValue(from)); }

    /// <summary>Writes what was changed in the draft, and only that: the app may have changed other values itself in the meantime.</summary>
    public static void Commit(SettingsData draft, SettingsData before, SettingsData live)
    {
        foreach (var p in Properties) if (!Equals(p.GetValue(draft), p.GetValue(before))) p.SetValue(live, p.GetValue(draft));
    }

    /// <summary>Takes over what was changed elsewhere, such as in the tray menu; what waits in the draft stays.</summary>
    public static void Rebase(SettingsData draft, SettingsData before, SettingsData live)
    {
        foreach (var p in Properties)
        {
            if (Equals(p.GetValue(draft), p.GetValue(before))) p.SetValue(draft, p.GetValue(live));
            p.SetValue(before, p.GetValue(live));
        }
    }

    public static SettingsData Load()
    {
        var settings = new SettingsData();
        try
        {
            using var key = Registry.CurrentUser.OpenSubKey(AppPaths.RegistryPath);
            if (key is not null)
                foreach (var property in Properties)
                    if (key.GetValue(property.Name) is { } raw && TryConvert(raw, property.PropertyType, out var value))
                        property.SetValue(settings, value);
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException or System.Security.SecurityException)
        {
            Log.Error("Settings load", ex);
        }
        settings.Normalize();
        return settings;
    }

    public static void Save(SettingsData settings)
    {
        settings.Normalize();
        try
        {
            using var key = Registry.CurrentUser.CreateSubKey(AppPaths.RegistryPath);
            foreach (var property in Properties)
                key.SetValue(property.Name, property.GetValue(settings) switch
                {
                    bool b => b ? 1 : 0,
                    double d => d.ToString(CultureInfo.InvariantCulture),
                    int i => i,
                    var other => other?.ToString() ?? "",
                });
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException or System.Security.SecurityException)
        {
            Log.Error("Settings save", ex);
        }
    }

    private static bool TryConvert(object raw, Type type, out object? value)
    {
        var text = Convert.ToString(raw, CultureInfo.InvariantCulture) ?? "";
        value = null;
        if (type == typeof(string)) value = text;
        else if (type == typeof(int) && int.TryParse(text, CultureInfo.InvariantCulture, out var i)) value = i;
        else if (type == typeof(double) && double.TryParse(text, CultureInfo.InvariantCulture, out var d)) value = d;
        else if (type == typeof(bool)) value = text is "1" || text.Equals("true", StringComparison.OrdinalIgnoreCase);
        return value is not null;
    }
}
