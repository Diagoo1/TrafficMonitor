using DevWinUI;
using Microsoft.UI.Xaml;
using TrafficMonitor.Core;
using TrafficMonitor.Models;

namespace TrafficMonitor.Shell;

public sealed class TrayIcon : IDisposable
{
    private readonly SystemTrayIcon _icon;
    private readonly nint _warning;
    private bool _isWarning;

    private static string IconPath => Path.Combine(AppContext.BaseDirectory, "Assets", "Icons", "icon.ico");

    public TrayIcon()
    {
        _icon = new SystemTrayIcon(1, IconPath, Loc.T("AppName")) { IsVisible = true };
        _icon.LeftClick += (_, _) => App.Current.ShowShell();
        _icon.RightClick += (_, _) => App.Current.ShowMenuAtCursor();
        _warning = CreateWarningIcon();
        if (App.Current.LastSample is { } s) Update(s);
    }

    public void ApplyTheme(ElementTheme theme) => _icon.SetTheme(theme);

    public void Update(NetworkSample sample)
    {
        var settings = App.Current.Settings;
        // Follows the settings live: raising or disabling the limit clears the warning.
        bool warning = settings.TrafficTipEnable && sample.TodayTotal >= settings.LimitBytes;
        if (warning != _isWarning)
        {
            _isWarning = warning;
            if (warning) _icon.SetIcon(Microsoft.UI.Win32Interop.GetIconIdFromIcon(_warning));
            else _icon.SetIcon(IconPath);
        }
        _icon.Tooltip = (warning ? Loc.T("Limit_Title") + "\n" : "") + App.TooltipText(sample);
    }

    private static nint CreateWarningIcon()
    {
        using var bitmap = new System.Drawing.Bitmap(32, 32);
        using (var g = System.Drawing.Graphics.FromImage(bitmap))
        using (var fill = new System.Drawing.SolidBrush(System.Drawing.Color.FromArgb(245, 158, 11)))
        using (var mark = new System.Drawing.SolidBrush(System.Drawing.Color.FromArgb(30, 30, 30)))
        {
            g.SmoothingMode = System.Drawing.Drawing2D.SmoothingMode.AntiAlias;
            g.FillPolygon(fill, [new System.Drawing.Point(16, 2), new(31, 29), new(1, 29)]);
            g.FillRectangle(mark, 14, 11, 4, 9);
            g.FillEllipse(mark, 14, 22, 4, 4);
        }
        return bitmap.GetHicon();
    }

    public void Dispose()
    {
        _icon.IsVisible = false;
        _icon.Dispose();
        Native.DestroyIcon(_warning);
    }
}
