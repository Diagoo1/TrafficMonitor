using TrafficMonitor.Core;

namespace TrafficMonitor.Models;

public enum ConnectionKind { Other, WiFi, Ethernet, Vpn, Mobile }

public static class ConnectionKindExtensions
{
    // The icon follows the kind, not its translated name.
    public static string Glyph(this ConnectionKind kind) => kind switch
    {
        ConnectionKind.WiFi => "\uE701",
        ConnectionKind.Ethernet => "\uE839",
        ConnectionKind.Vpn => "\uE705",
        ConnectionKind.Mobile => "\uEC3B",
        _ => "\uE968",
    };

    public static string DisplayName(this ConnectionKind kind) => Loc.T(kind switch
    {
        ConnectionKind.WiFi => "ConnType_WiFi",
        ConnectionKind.Ethernet => "ConnType_Ethernet",
        ConnectionKind.Vpn => "ConnType_VPN",
        ConnectionKind.Mobile => "ConnType_Mobile",
        _ => "ConnType_Network",
    });
}

/// <summary>One measurement: speeds in bytes per second, plus today's totals.</summary>
public sealed record NetworkSample(
    double Upload, double Download, long TodayUpload, long TodayDownload,
    string Adapter, ConnectionKind Kind, bool IsConnected)
{
    public long TodayTotal => TodayUpload + TodayDownload;
}

public sealed record ConnectionInfo(
    string Name, string Description, ConnectionKind Kind, bool IsActive, bool IsMonitored,
    string IpAddress, string SubnetMask, string Gateway, string Dns, string Mac,
    long LinkSpeed, long BytesReceived, long BytesSent);
