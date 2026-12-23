using System.Net;
using System.Net.NetworkInformation;
using System.Net.Sockets;

namespace TrafficMonitor.Services.SpeedTest;

public enum ConnectionState { NoNetwork, RouterSilent, NoInternet, ServersUnreachable }

/// <summary>
/// Says where the connection stops when no speed test server answers. It measures ping only:
/// a ping cannot tell a speed, so no speed is reported.
/// </summary>
public static class ConnectionCheck
{
    public static readonly IPAddress[] Anycast = [IPAddress.Parse("1.1.1.1"), IPAddress.Parse("8.8.8.8"), IPAddress.Parse("9.9.9.9")];

    public static async Task<(ConnectionState State, double? PingMs)> RunAsync(CancellationToken token)
    {
        if (!NetworkInterface.GetIsNetworkAvailable()) return (ConnectionState.NoNetwork, null);
        var internet = (await Task.WhenAll(Anycast.Select(a => PingAsync(a, token)))).Where(t => t is not null).Min();
        if (internet is not null) return (ConnectionState.ServersUnreachable, internet);

        var routers = NetworkInterface.GetAllNetworkInterfaces()
            .Where(n => n.OperationalStatus == OperationalStatus.Up && n.NetworkInterfaceType != NetworkInterfaceType.Loopback)
            .SelectMany(n => n.GetIPProperties().GatewayAddresses).Select(g => g.Address)
            .Where(a => a.AddressFamily == AddressFamily.InterNetwork && !a.Equals(IPAddress.Any)).Distinct();
        var router = (await Task.WhenAll(routers.Select(a => PingAsync(a, token)))).Where(t => t is not null).Min();
        return router is null ? (ConnectionState.RouterSilent, null) : (ConnectionState.NoInternet, router);
    }

    private static async Task<double?> PingAsync(IPAddress address, CancellationToken token)
    {
        double? best = null;
        try
        {
            using var ping = new Ping();
            for (int i = 0; i < 3; i++)
            {
                token.ThrowIfCancellationRequested();
                var reply = await ping.SendPingAsync(address, 1000);
                if (reply.Status == IPStatus.Success) best = Math.Min(best ?? double.MaxValue, reply.RoundtripTime);
            }
        }
        catch (PingException) { }
        return best;
    }
}
