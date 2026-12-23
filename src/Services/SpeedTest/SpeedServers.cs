using System.Diagnostics;
using System.Net;
using System.Net.Sockets;
using System.Text.Json;

namespace TrafficMonitor.Services.SpeedTest;

/// <summary>A place to measure against. Without an upload address only the download can be measured.</summary>
public sealed record SpeedServer(string Name, string Operator, Uri Download, Uri? Upload)
{
    public double? LatencyMs { get; init; }
    public override string ToString() => $"{Name} · {Operator}";
}

/// <summary>Finds test servers and orders them by measured latency, not by a guess from the map.</summary>
public static class SpeedServers
{
    /// <summary>One address for the whole network: Cloudflare itself routes every user to a nearby site.</summary>
    public static readonly SpeedServer Cloudflare = new("Cloudflare", "Cloudflare",
        new("https://speed.cloudflare.com/__down?bytes=25000000"), new("https://speed.cloudflare.com/__up"));

    // Used when the public list cannot be read. All of these answered in December 2026.
    private static readonly SpeedServer[] KnownLibreSpeed =
    [
        Libre("Frankfurt, Germany", "Clouvider", "https://fra.speedtest.clouvider.net/backend/"),
        Libre("Amsterdam, Netherlands", "Clouvider", "https://ams.speedtest.clouvider.net/backend/"),
        Libre("London, England", "Clouvider", "https://lon.speedtest.clouvider.net/backend/"),
        Libre("New York, United States", "Clouvider", "https://nyc.speedtest.clouvider.net/backend/"),
        Libre("Roma, Italy", "GARR", "https://st-be-rm2.infra.garr.it/"),
        Libre("Prague, Czech Republic", "CESNET", "https://speedtest.cesnet.cz/backend/"),
    ];

    private static readonly SpeedServer[] Files =
    [
        new("Gravelines, France", "OVH", new("https://proof.ovh.net/files/100Mb.dat"), null),
        new("Falkenstein, Germany", "Hetzner", new("https://fsn1-speed.hetzner.com/100MB.bin"), null),
        new("Singapore", "Hetzner", new("https://sin-speed.hetzner.com/100MB.bin"), null),
        new("Frankfurt, Germany", "Vultr", new("https://fra-de-ping.vultr.com/vultr.com.100MB.bin"), null),
        new("Mumbai, India", "Vultr", new("https://bom-in-ping.vultr.com/vultr.com.100MB.bin"), null),
    ];

    private static SpeedServer Libre(string name, string by, string root) =>
        new(name, by, new(root + "garbage.php?ckSize=25"), new(root + "empty.php"));

    public static Task<List<SpeedServer>> NearestFilesAsync(CancellationToken token) => OrderAsync(Files, token);

    /// <summary>LibreSpeed servers that answer, nearest first.</summary>
    public static async Task<List<SpeedServer>> NearestAsync(HttpClient http, CancellationToken token)
    {
        IReadOnlyList<SpeedServer> servers = KnownLibreSpeed;
        try
        {
            using var limit = CancellationTokenSource.CreateLinkedTokenSource(token);
            limit.CancelAfter(5000);
            var list = Parse(await http.GetStringAsync("https://librespeed.org/backend-servers/servers.php", limit.Token));
            if (list.Count > 0) servers = list;
        }
        catch (Exception ex) when (!token.IsCancellationRequested && ex is HttpRequestException or OperationCanceledException or JsonException) { }
        token.ThrowIfCancellationRequested();
        return await OrderAsync(servers, token);
    }

    public static List<SpeedServer> Parse(string json)
    {
        var servers = new List<SpeedServer>();
        using var doc = JsonDocument.Parse(json);
        if (doc.RootElement.ValueKind != JsonValueKind.Array) return servers;
        foreach (var item in doc.RootElement.EnumerateArray())
        {
            string? Get(string key) => item.ValueKind == JsonValueKind.Object && item.TryGetProperty(key, out var p) && p.ValueKind == JsonValueKind.String ? p.GetString() : null;
            var root = Get("server");
            if (root is null || Get("name") is not { } name || Get("dlURL") is not { } down || Get("ulURL") is not { } up) continue;
            if (root.StartsWith("//")) root = "https:" + root;
            // The list comes from outside: only encrypted addresses on the server it names.
            if (!Uri.TryCreate(root.TrimEnd('/') + "/", UriKind.Absolute, out var address) || address.Scheme != "https") continue;
            if (!Uri.TryCreate(address, down + "?ckSize=25", out var download) || !Uri.TryCreate(address, up, out var upload)) continue;
            if (download.Scheme != "https" || download.Host != address.Host || upload.Scheme != "https" || upload.Host != address.Host) continue;
            int bracket = name.IndexOf(" (", StringComparison.Ordinal); // "City, Country (Sponsor)"
            servers.Add(new SpeedServer(bracket > 0 ? name[..bracket] : name, Get("sponsorName") is { Length: > 0 } by ? by : "LibreSpeed", download, upload));
        }
        return servers;
    }

    private static async Task<List<SpeedServer>> OrderAsync(IEnumerable<SpeedServer> servers, CancellationToken token)
    {
        using var few = new SemaphoreSlim(5); // all at once would delay each other and spoil the order
        var measured = await Task.WhenAll(servers.Select(async server =>
        {
            await few.WaitAsync(token);
            try
            {
                var times = await ConnectTimesAsync(server.Download, 3, token);
                return times.Count > 0 ? server with { LatencyMs = times.Min() } : null;
            }
            finally { few.Release(); }
        }));
        return [.. measured.OfType<SpeedServer>().OrderBy(s => s.LatencyMs)];
    }

    /// <summary>
    /// How long opening a connection takes: one trip there and back, without the time a web server needs to answer.
    /// Attempts that fail are left out.
    /// </summary>
    public static async Task<List<double>> ConnectTimesAsync(Uri server, int count, CancellationToken token, Action<int, List<double>>? progress = null)
    {
        var times = new List<double>();
        IPAddress[] addresses;
        try
        {
            using var limit = CancellationTokenSource.CreateLinkedTokenSource(token);
            limit.CancelAfter(3000);
            addresses = await Dns.GetHostAddressesAsync(server.Host, limit.Token);
        }
        catch (Exception ex) when (!token.IsCancellationRequested && ex is SocketException or OperationCanceledException) { return times; }
        token.ThrowIfCancellationRequested();

        int failed = 0;
        for (int i = 0; i < count && failed < 3; i++)
        {
            // Many machines have IPv6 addresses in DNS answers but no IPv6 line, so a failure moves on to the next address.
            var address = addresses.OrderBy(a => a.AddressFamily == AddressFamily.InterNetwork ? 0 : 1).ElementAtOrDefault(Math.Min(failed, addresses.Length - 1));
            if (address is null) break;
            using var socket = new Socket(address.AddressFamily, SocketType.Stream, ProtocolType.Tcp);
            using var limit = CancellationTokenSource.CreateLinkedTokenSource(token);
            limit.CancelAfter(2000);
            long start = Stopwatch.GetTimestamp();
            try
            {
                await socket.ConnectAsync(address, server.Port, limit.Token);
                times.Add(Stopwatch.GetElapsedTime(start).TotalMilliseconds);
                progress?.Invoke(i + 1, times);
            }
            catch (Exception ex) when (!token.IsCancellationRequested && ex is SocketException or OperationCanceledException) { failed++; }
            token.ThrowIfCancellationRequested();
        }
        return times;
    }

    /// <summary>City of a Cloudflare site, from the airport code it reports.</summary>
    public static string? CloudflareCity(string? code) => code is not null && Cities.TryGetValue(code, out var city) ? city : code;

    private static readonly Dictionary<string, string> Cities = new()
    {
        ["RUH"] = "Riyadh", ["JED"] = "Jeddah", ["DMM"] = "Dammam", ["DXB"] = "Dubai", ["AUH"] = "Abu Dhabi", ["DOH"] = "Doha", ["KWI"] = "Kuwait City",
        ["BAH"] = "Manama", ["MCT"] = "Muscat", ["AMM"] = "Amman", ["BEY"] = "Beirut", ["BGW"] = "Baghdad", ["CAI"] = "Cairo", ["TUN"] = "Tunis",
        ["ALG"] = "Algiers", ["CMN"] = "Casablanca", ["IST"] = "Istanbul", ["TLV"] = "Tel Aviv", ["JNB"] = "Johannesburg", ["LOS"] = "Lagos", ["NBO"] = "Nairobi",
        ["MRS"] = "Marseille", ["CDG"] = "Paris", ["FRA"] = "Frankfurt", ["MUC"] = "Munich", ["TXL"] = "Berlin", ["DUS"] = "Düsseldorf", ["AMS"] = "Amsterdam",
        ["BRU"] = "Brussels", ["LHR"] = "London", ["MAN"] = "Manchester", ["DUB"] = "Dublin", ["MAD"] = "Madrid", ["BCN"] = "Barcelona", ["LIS"] = "Lisbon",
        ["MXP"] = "Milan", ["FCO"] = "Rome", ["ATH"] = "Athens", ["SOF"] = "Sofia", ["OTP"] = "Bucharest", ["VIE"] = "Vienna", ["ZRH"] = "Zurich", ["GVA"] = "Geneva",
        ["PRG"] = "Prague", ["WAW"] = "Warsaw", ["BUD"] = "Budapest", ["ARN"] = "Stockholm", ["CPH"] = "Copenhagen", ["OSL"] = "Oslo", ["HEL"] = "Helsinki",
        ["KBP"] = "Kyiv", ["DME"] = "Moscow", ["LED"] = "Saint Petersburg", ["BOM"] = "Mumbai", ["DEL"] = "New Delhi", ["MAA"] = "Chennai", ["KHI"] = "Karachi",
        ["SIN"] = "Singapore", ["KUL"] = "Kuala Lumpur", ["CGK"] = "Jakarta", ["BKK"] = "Bangkok", ["HKG"] = "Hong Kong", ["NRT"] = "Tokyo", ["ICN"] = "Seoul",
        ["SYD"] = "Sydney", ["MEL"] = "Melbourne", ["EWR"] = "Newark", ["IAD"] = "Ashburn", ["ORD"] = "Chicago", ["DFW"] = "Dallas", ["ATL"] = "Atlanta",
        ["MIA"] = "Miami", ["LAX"] = "Los Angeles", ["SJC"] = "San Jose", ["SEA"] = "Seattle", ["YYZ"] = "Toronto", ["MEX"] = "Mexico City",
        ["GRU"] = "São Paulo", ["EZE"] = "Buenos Aires", ["SCL"] = "Santiago", ["BOG"] = "Bogotá",
    };
}
