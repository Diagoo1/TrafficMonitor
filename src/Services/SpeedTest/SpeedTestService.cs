using System.Diagnostics;
using System.Net;
using System.Net.NetworkInformation;
using System.Text.Json;
using TrafficMonitor.Core;

namespace TrafficMonitor.Services.SpeedTest;

public enum SpeedTestPhase { Latency, Download, Upload }

/// <summary>Progress of the running phase: value is milliseconds for latency and Mbps otherwise.</summary>
public readonly record struct SpeedTestProgress(SpeedTestPhase Phase, double Fraction, double Value, SpeedServer Server);

/// <summary>No server could be used; the message says where the connection stops.</summary>
public sealed class SpeedTestException(string message, Exception? inner) : Exception(message, inner);

public sealed record SpeedTestResult(
    double DownloadMbps, double? UploadMbps, double PingMs, double JitterMs, double? PacketLossPercent,
    string? Isp, string? PublicIp, string? Location, string Server, long BytesUsed, DateTime Time);

/// <summary>
/// Measures against Cloudflare; if that cannot be used, against the nearest LibreSpeed server, then against download-only files.
/// Everything reported is measured. What a server cannot measure stays empty, and without any server the test fails.
/// </summary>
public sealed class SpeedTestService(long maxDownloadBytes = 500_000_000, long maxUploadBytes = 200_000_000, IReadOnlyList<SpeedServer>? preferred = null) : IDisposable
{
    private static readonly TimeSpan PhaseTime = TimeSpan.FromSeconds(8);
    private static readonly TimeSpan WarmUp = TimeSpan.FromSeconds(1.5);

    private readonly HttpClient _http = CreateClient();
    private long _bytesUsed;

    private static HttpClient CreateClient()
    {
        var client = new HttpClient(new SocketsHttpHandler
        {
            ConnectTimeout = TimeSpan.FromSeconds(10),
            AutomaticDecompression = DecompressionMethods.None,
        }) { Timeout = TimeSpan.FromSeconds(30) };
        client.DefaultRequestHeaders.UserAgent.ParseAdd("TrafficMonitor/2.0");
        return client;
    }

    /// <param name="chosen">The user's own choice, which is never replaced silently; null picks a server automatically.</param>
    public async Task<SpeedTestResult> RunAsync(IProgress<SpeedTestProgress> progress, SpeedServer? chosen, CancellationToken token)
    {
        _bytesUsed = 0;
        var details = GetDetailsAsync(token);
        Exception? last = null;
        await foreach (var server in CandidatesAsync(chosen, token))
        {
            try { return await RunOnAsync(server, details, progress, token); }
            catch (Exception ex) when (!token.IsCancellationRequested && ex is HttpRequestException or IOException or OperationCanceledException)
            {
                last = ex;
                Log.Error($"Speed test server {server}", ex);
            }
        }
        token.ThrowIfCancellationRequested();
        var (state, ping) = await ConnectionCheck.RunAsync(token);
        throw new SpeedTestException(chosen is not null && state == ConnectionState.ServersUnreachable ? Loc.T("SpeedTest_ServerFailed", chosen) : state switch
        {
            ConnectionState.NoNetwork => Loc.T("SpeedTest_NoNetwork"),
            ConnectionState.RouterSilent => Loc.T("SpeedTest_RouterSilent"),
            ConnectionState.NoInternet => Loc.T("SpeedTest_NoInternet"),
            _ => Loc.T("SpeedTest_ServersBlocked", Math.Round(ping ?? 0)),
        }, last);
    }

    private async IAsyncEnumerable<SpeedServer> CandidatesAsync(SpeedServer? chosen, [System.Runtime.CompilerServices.EnumeratorCancellation] CancellationToken token)
    {
        if (chosen is not null) { yield return chosen; yield break; }
        foreach (var server in preferred ?? new[] { SpeedServers.Cloudflare }) yield return server;
        foreach (var server in (await SpeedServers.NearestAsync(_http, token)).Take(3)) yield return server;
        foreach (var server in (await SpeedServers.NearestFilesAsync(token)).Take(2)) yield return server;
    }

    public Task<List<SpeedServer>> GetServersAsync(CancellationToken token) => SpeedServers.NearestAsync(_http, token);

    private async Task<SpeedTestResult> RunOnAsync(SpeedServer server, Task<Details> details, IProgress<SpeedTestProgress> progress, CancellationToken token)
    {
        var loss = MeasurePacketLossAsync(token);
        double ping, jitter;
        try { (ping, jitter) = await MeasureLatencyAsync(server, progress, token); }
        finally { await Task.WhenAny(loss); } // finish before loading the line, or the download itself causes loss
        var packetLoss = await loss;
        var download = await MeasureAsync(server, SpeedTestPhase.Download, 6, maxDownloadBytes, DownloadAsync, progress, token);
        double? upload = null;
        if (server.Upload is not null)
            try { upload = await MeasureAsync(server, SpeedTestPhase.Upload, 4, maxUploadBytes, UploadAsync, progress, token); }
            catch (Exception ex) when (!token.IsCancellationRequested && ex is HttpRequestException or IOException or OperationCanceledException)
            {
                Log.Error($"Speed test upload to {server}", ex); // the download is still a valid result
            }
        var d = await details;
        var name = server == SpeedServers.Cloudflare && SpeedServers.CloudflareCity(d.Site) is { } city ? $"{city} · Cloudflare" : server.ToString();
        return new SpeedTestResult(download, upload, ping, jitter, packetLoss,
            d.Isp, d.Ip, d.Location, name, Interlocked.Read(ref _bytesUsed), DateTime.Now);
    }

    private async Task<(double Ping, double Jitter)> MeasureLatencyAsync(SpeedServer server, IProgress<SpeedTestProgress> progress, CancellationToken token)
    {
        const int samples = 12;
        progress.Report(new(SpeedTestPhase.Latency, 0, 0, server));
        var times = await SpeedServers.ConnectTimesAsync(server.Download, samples, token,
            (done, t) => progress.Report(new(SpeedTestPhase.Latency, (double)done / samples, t.Min(), server)));
        if (times.Count == 0) throw new HttpRequestException(Loc.T("SpeedTest_NoData"));
        double jitter = times.Zip(times.Skip(1), (a, b) => Math.Abs(a - b)).DefaultIfEmpty().Average();
        return (times.Order().ElementAt(times.Count / 2), jitter);
    }

    /// <summary>Null when ping is blocked on this network, which is not the same as losing packets.</summary>
    private static async Task<double?> MeasurePacketLossAsync(CancellationToken token)
    {
        const int count = 20;
        var clock = Stopwatch.StartNew();
        foreach (var target in ConnectionCheck.Anycast) // some networks block one of them
        {
            int sent = 0, received = 0;
            try
            {
                using var ping = new Ping();
                while (sent < count && clock.Elapsed.TotalSeconds < 8)
                {
                    token.ThrowIfCancellationRequested();
                    if ((await ping.SendPingAsync(target, 1000)).Status == IPStatus.Success) received++;
                    if (++sent == 3 && received == 0) break;
                    await Task.Delay(50, token);
                }
            }
            catch (PingException) { continue; }
            if (received > 0) return (sent - received) * 100.0 / sent;
        }
        return null;
    }

    private async Task<double> MeasureAsync(SpeedServer server, SpeedTestPhase phase, int streams, long maxBytes,
        Func<SpeedServer, Action<int>, CancellationToken, Task> transfer, IProgress<SpeedTestProgress> progress, CancellationToken token)
    {
        using var phaseEnd = CancellationTokenSource.CreateLinkedTokenSource(token);
        long total = 0;
        void Count(int bytes) { Interlocked.Add(ref total, bytes); Interlocked.Add(ref _bytesUsed, bytes); }

        Exception? failure = null;
        var workers = Enumerable.Range(0, streams).Select(_ => Task.Run(async () =>
        {
            try { while (!phaseEnd.IsCancellationRequested) await transfer(server, Count, phaseEnd.Token); }
            catch (Exception) when (phaseEnd.IsCancellationRequested) { }
            catch (Exception ex) { failure = ex; } // one stream may fail; the others keep measuring
        }, CancellationToken.None)).ToArray();

        var clock = Stopwatch.StartNew();
        // A moving window drives the gauge; the result is the average after TCP has ramped up.
        var window = new Queue<(double Time, long Bytes)>();
        (double Time, long Bytes)? steady = null;
        double shown = 0;
        try
        {
            while (clock.Elapsed < PhaseTime && Interlocked.Read(ref total) < maxBytes && !workers.All(w => w.IsCompleted))
            {
                await Task.Delay(100, token);
                double now = clock.Elapsed.TotalSeconds;
                long bytes = Interlocked.Read(ref total);
                if (steady is null && clock.Elapsed >= WarmUp) steady = (now, bytes);
                window.Enqueue((now, bytes));
                while (window.Count > 10) window.Dequeue();
                var first = window.Peek();
                if (now > first.Time) shown = Mbps(bytes - first.Bytes, now - first.Time);
                progress.Report(new(phase,
                    Math.Min(1, Math.Max(clock.Elapsed / PhaseTime, (double)bytes / maxBytes)), shown, server));
            }
            clock.Stop();
        }
        finally
        {
            phaseEnd.Cancel();
            await Task.WhenAll(workers);
        }

        token.ThrowIfCancellationRequested();
        long end = Interlocked.Read(ref total);
        // Stopped by the server before there was enough to measure (for example "too many requests").
        bool cutShort = failure is not null && end < maxBytes && clock.Elapsed < TimeSpan.FromSeconds(4);
        if (end == 0 || cutShort) throw failure ?? new HttpRequestException(Loc.T("SpeedTest_NoData"));
        double seconds = clock.Elapsed.TotalSeconds;
        // Very fast lines hit the data cap during warm-up; use the whole run then.
        return steady is { } s && seconds - s.Time > 0.5 ? Mbps(end - s.Bytes, seconds - s.Time) : Mbps(end, seconds);
    }

    private static double Mbps(long bytes, double seconds) => bytes * 8 / seconds / 1_000_000;

    private async Task DownloadAsync(SpeedServer server, Action<int> count, CancellationToken token)
    {
        using var response = await _http.GetAsync(server.Download, HttpCompletionOption.ResponseHeadersRead, token);
        response.EnsureSuccessStatusCode();
        await using var stream = await response.Content.ReadAsStreamAsync(token);
        var buffer = new byte[64 * 1024];
        int read;
        while ((read = await stream.ReadAsync(buffer, token)) > 0) count(read);
    }

    private async Task UploadAsync(SpeedServer server, Action<int> count, CancellationToken token)
    {
        using var response = await _http.PostAsync(server.Upload, new CountingContent(4_000_000, count), token);
        response.EnsureSuccessStatusCode();
    }

    private sealed class CountingContent(int size, Action<int> count) : HttpContent
    {
        private static readonly byte[] Chunk = CreateChunk();
        private static byte[] CreateChunk() { var b = new byte[32 * 1024]; Random.Shared.NextBytes(b); return b; }

        protected override Task SerializeToStreamAsync(Stream stream, TransportContext? context) =>
            SerializeToStreamAsync(stream, context, CancellationToken.None);

        protected override async Task SerializeToStreamAsync(Stream stream, TransportContext? context, CancellationToken token)
        {
            for (int left = size; left > 0;)
            {
                int n = Math.Min(left, Chunk.Length);
                await stream.WriteAsync(Chunk.AsMemory(0, n), token);
                count(n);
                left -= n;
            }
        }

        protected override bool TryComputeLength(out long length) { length = size; return true; }
    }

    private sealed record Details(string? Isp, string? Ip, string? Location, string? Site);

    /// <summary>For display only: whatever cannot be found stays empty and never stops the test.</summary>
    private async Task<Details> GetDetailsAsync(CancellationToken token)
    {
        string? isp = null, ip = null, location = null, site = null;
        try
        {
            using var response = await _http.GetAsync("https://speed.cloudflare.com/__down?bytes=0", token);
            string? Header(string name) => response.Headers.TryGetValues(name, out var v) ? v.FirstOrDefault() : null;
            site = Header("colo") ?? Header("cf-meta-colo");
            ip = Header("cf-meta-ip");
            if (Header("city") is { Length: > 0 } city) location = $"{city}, {Header("country")}";
            if (Header("asn") is { Length: > 0 } asn) isp = "AS" + asn; // until the name is known
        }
        catch (Exception ex) when (ex is HttpRequestException or OperationCanceledException) { }

        try
        {
            using var doc = JsonDocument.Parse(await _http.GetStringAsync("https://ipinfo.io/json", token));
            string? Get(string name) => doc.RootElement.TryGetProperty(name, out var p) ? p.GetString() : null;
            // "AS1234 Provider": drop only the leading number, not every "AS" inside the name
            if (Get("org") is { } org) isp = System.Text.RegularExpressions.Regex.Replace(org, @"^AS\d+\s+", "");
            ip ??= Get("ip");
            if (location is null && Get("city") is { Length: > 0 } city) location = $"{city}, {Get("country")}";
        }
        catch (Exception ex) when (ex is HttpRequestException or JsonException or OperationCanceledException) { }
        return new Details(isp, ip, location, site);
    }

    public void Dispose() => _http.Dispose();
}
