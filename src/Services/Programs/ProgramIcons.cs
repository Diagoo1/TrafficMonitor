using System.Drawing;
using System.Drawing.Imaging;
using System.Xml.Linq;
using TrafficMonitor.Core;

namespace TrafficMonitor.Services;

/// <summary>The picture of a program: its own icon, the logo of its Store package, or the one Windows gives a program without either.</summary>
public static class ProgramIcons
{
    private static readonly Lazy<byte[]?> Plain = new(() =>
    {
        const int program = -15; // the number of "a program" in Windows' own pictures
        using var icon = Icon.ExtractIcon(Path.Combine(Environment.SystemDirectory, "imageres.dll"), program, 64);
        return icon is null ? null : Png(icon);
    });

    public static byte[]? For(string? path)
    {
        if (path is null) return Plain.Value;
        try
        {
            if (PackageLogo(path) is { } logo) return File.ReadAllBytes(logo);
            using var icon = Icon.ExtractIcon(path, 0, 64);
            if (icon is not null) return Png(icon);
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException or ArgumentException or System.Xml.XmlException) { } // not readable
        return Plain.Value;
    }

    private static byte[] Png(Icon icon)
    {
        using var bitmap = icon.ToBitmap();
        using var stream = new MemoryStream();
        bitmap.Save(stream, ImageFormat.Png);
        return stream.ToArray();
    }

    /// <summary>Programs from the Store often have no icon in the file itself; their picture lies in the package.</summary>
    private static string? PackageLogo(string path)
    {
        const string store = @"\WindowsApps\";
        int start = path.IndexOf(store, StringComparison.OrdinalIgnoreCase);
        int end = start < 0 ? -1 : path.IndexOf('\\', start + store.Length);
        if (end < 0) return null;
        var folder = path[..end];
        var manifest = Path.Combine(folder, "AppxManifest.xml");
        if (!File.Exists(manifest)) return null;
        var apps = XDocument.Load(manifest).Descendants().Where(e => e.Name.LocalName == "Application").ToList();
        var app = apps.FirstOrDefault(a => a.Attribute("Executable")?.Value is { } exe && path.EndsWith("\\" + exe.Replace('/', '\\'), StringComparison.OrdinalIgnoreCase)) ?? apps.FirstOrDefault();
        var name = app?.Descendants().Select(e => e.Attribute("Square44x44Logo")?.Value).FirstOrDefault(v => v is not null);
        if (name is null) return null;
        var full = Path.Combine(folder, name);
        if (Path.GetDirectoryName(full) is not { } place || !Directory.Exists(place)) return null;
        var files = Directory.GetFiles(place, Path.GetFileNameWithoutExtension(full) + "*.png")
            .Where(f => !f.Contains("contrast", StringComparison.OrdinalIgnoreCase)).ToList();
        // Without a plate behind it, and large enough for a sharp picture.
        foreach (var wanted in new[] { "targetsize-64_altform-unplated", "targetsize-48_altform-unplated", "targetsize-256_altform-unplated", "targetsize-64", "targetsize-48", "targetsize-256", "scale-200", "scale-150", "scale-100" })
            if (files.FirstOrDefault(f => f.Contains(wanted, StringComparison.OrdinalIgnoreCase) && (wanted.Contains("altform") || !f.Contains("altform", StringComparison.OrdinalIgnoreCase))) is { } file) return file;
        return files.FirstOrDefault();
    }
}
