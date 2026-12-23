namespace TrafficMonitor.Models;

/// <summary>
/// All settings. Each property is stored in the registry under its own name, so settings saved by
/// version 1 carry over. A property belongs here only if something in the app reads it.
/// </summary>
public sealed class SettingsData
{
    // Desktop widget
    public int WindowLeft { get; set; } = 100;
    public int WindowTop { get; set; } = 100;
    /// <summary>In percent of the designed size; the corner of the widget can be dragged.</summary>
    public int WidgetWidth { get; set; } = 100;
    public int WidgetHeight { get; set; } = 100;
    public double WindowOpacity { get; set; } = 1.0;
    public bool AlwaysOnTop { get; set; } = true;
    public bool LockWindowPos { get; set; }
    /// <summary>The floating widget is off until the user turns it on.</summary>
    public bool HideMainWindow { get; set; } = true;
    public bool HideMainWindowFullscreen { get; set; }
    public bool MousePenetrate { get; set; }
    public int DoubleClickAction { get; set; }
    public bool WindowBgTransparent { get; set; }
    public bool UseCustomColors { get; set; }
    public string TextColorHex { get; set; } = "#FFFFFF";
    public string BackColorHex { get; set; } = "#FF2D2D2D";
    public string FontName { get; set; } = "Segoe UI";
    public bool UseCustomFont { get; set; }
    /// <summary>10 is the designed size of the desktop widget.</summary>
    public int FontSize { get; set; } = 10;

    // Numbers
    public bool SwapUpDown { get; set; }
    public bool SpeedShortMode { get; set; }
    public bool SeparateValueUnit { get; set; } = true;
    public int SpeedUnit { get; set; }
    public bool UnitByte { get; set; } = true;
    public bool ShowToolTip { get; set; } = true;

    // Taskbar widget
    public bool ShowTaskbarWindow { get; set; }
    public int TaskbarOffsetX { get; set; }
    public int TaskbarOffsetY { get; set; }
    public bool TaskbarSwapUpDown { get; set; }
    public bool TaskbarShortMode { get; set; }
    public bool TaskbarShowArrows { get; set; } = true;
    public bool TaskbarShowToolTip { get; set; } = true;
    public bool TaskbarSeparateValueUnit { get; set; } = true;
    public int TaskbarDoubleClickAction { get; set; }
    public bool TaskbarOnLeft { get; set; }
    public int DigitsNumber { get; set; } = 4;

    // Monitoring
    public bool AutoSelect { get; set; } = true;
    public string SelectedConnection { get; set; } = "";
    public int UpdateInterval { get; set; } = 1000;

    // General
    public string Language { get; set; } = "en";
    /// <summary>Name of the font of the whole app; empty for its own.</summary>
    public string AppFont { get; set; } = "";
    /// <summary>A portable copy asks for administrator rights when it is opened; only with them Windows tells the speed of each program.</summary>
    public bool AskRights { get; set; } = true;
    public int ThemeMode { get; set; } = 2;
    public string AccentColor { get; set; } = "#5CCBEA";
    /// <summary>The end of the gradient; empty for a single colour.</summary>
    public string AccentColor2 { get; set; } = "#3B9EE5";
    /// <summary>Shape of the upload and download arrows, see Controls/Icons/Arrows.cs.</summary>
    public int ArrowStyle { get; set; }
    public bool AutoUpdate { get; set; } = true;
    public string LastVersion { get; set; } = "";
    /// <summary>The version already installed or announced once, so a failing update is not repeated.</summary>
    public string UpdateTried { get; set; } = "";
    /// <summary>Colour behind the pages; empty for the one of Windows.</summary>
    public string WindowColor { get; set; } = "";
    /// <summary>0 Mica, 1 Mica Alt, 2 Acrylic, 3 plain colour.</summary>
    public int WindowMaterial { get; set; }
    public bool ShowWelcome { get; set; } = true;
    public bool TourSeen { get; set; }
    public bool StartWithWindows { get; set; }
    public bool StartMinimized { get; set; }
    public bool ShowTrayIcon { get; set; } = true;

    // Daily limit
    public bool TrafficTipEnable { get; set; }
    public int TrafficTipValue { get; set; } = 200;
    public int TrafficTipUnit { get; set; }
    /// <summary>Date and limit of the last alert, so a restart does not repeat it.</summary>
    public string LimitAlertStamp { get; set; } = "";

    public long LimitBytes => TrafficTipValue * (TrafficTipUnit == 1 ? 1L << 30 : 1L << 20);

    /// <summary>Repairs values that would break the app, whether typed in or left by an older version.</summary>
    public void Normalize()
    {
        UpdateInterval = Math.Clamp(UpdateInterval, 500, 10_000);
        WindowOpacity = double.IsFinite(WindowOpacity) ? Math.Clamp(WindowOpacity, 0.3, 1.0) : 1.0;
        WidgetWidth = Math.Clamp(WidgetWidth, 80, 250);
        WidgetHeight = Math.Clamp(WidgetHeight, 90, 250);
        FontSize = Math.Clamp(FontSize, 8, 16);
        DigitsNumber = Math.Clamp(DigitsNumber, 3, 5);
        TaskbarOffsetX = Math.Clamp(TaskbarOffsetX, -2000, 2000);
        TaskbarOffsetY = Math.Clamp(TaskbarOffsetY, -50, 50);
        TrafficTipValue = Math.Clamp(TrafficTipValue, 1, 1_000_000);
        TrafficTipUnit = Math.Clamp(TrafficTipUnit, 0, 1);
        SpeedUnit = Math.Clamp(SpeedUnit, 0, 2);
        ArrowStyle = Math.Clamp(ArrowStyle, 0, 15);
        WindowMaterial = Math.Clamp(WindowMaterial, 0, 3);
        ThemeMode = Math.Clamp(ThemeMode, 0, 2);
        DoubleClickAction = Math.Clamp(DoubleClickAction, 0, 4);
        TaskbarDoubleClickAction = Math.Clamp(TaskbarDoubleClickAction, 0, 3);
    }
}
