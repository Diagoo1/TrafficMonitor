using System.ComponentModel;
using System.Net;
using System.Runtime.CompilerServices;
using System.Runtime.InteropServices;

namespace TrafficMonitor.Services;

/// <summary>
/// Reads the size of every packet, with its process, from the Windows provider "Microsoft-Windows-Kernel-Network".
/// Windows lets only administrators do this.
/// </summary>
internal sealed unsafe partial class NetworkTrace : IDisposable
{
    public delegate void PacketHandler(int pid, int sent, int received);

    private static readonly Guid Provider = new("7DD42A49-5329-4832-8DFD-43D979153A88");
    private const int PropertiesSize = 120, NameBytes = 512;

    private readonly string _name;
    private readonly PacketHandler _onPacket;
    private readonly GCHandle _self;
    private readonly Thread _thread;
    private ulong _session, _consumer;
    private int _disposed;
    private long _events;

    /// <summary>Everything Windows has told so far. It stands still when nothing arrives any more.</summary>
    public long Events => Interlocked.Read(ref _events);

    public NetworkTrace(string name, PacketHandler onPacket)
    {
        _name = name;
        _onPacket = onPacket;
        Control(0, name); // a copy that crashed leaves its session behind

        var properties = stackalloc byte[PropertiesSize + NameBytes];
        Prepare(properties);
        Check(StartTraceW(out _session, name, properties));
        _self = GCHandle.Alloc(this);
        try
        {
            var provider = Provider;
            Check(EnableTraceEx2(_session, &provider, 1, 4, 0, 0, 0, 0));

            fixed (char* logger = name)
            {
                var file = stackalloc byte[448];
                Unsafe.InitBlock(file, 0, 448);
                *(char**)(file + 8) = logger;
                *(uint*)(file + 28) = 0x10000100; // real time, new event format
                *(delegate* unmanaged<byte*, void>*)(file + 424) = &OnEvent;
                *(nint*)(file + 440) = GCHandle.ToIntPtr(_self);
                _consumer = OpenTraceW(file);
                if (_consumer == ulong.MaxValue) throw new Win32Exception();
            }
        }
        catch
        {
            Control(_session, null);
            _self.Free();
            throw;
        }
        _thread = new Thread(() => { ulong handle = _consumer; _ = ProcessTrace(&handle, 1, null, null); }) { IsBackground = true, Name = "Network trace" };
        _thread.Start();
    }

    public void Dispose()
    {
        if (Interlocked.Exchange(ref _disposed, 1) != 0) return;
        Control(_session, null);
        _ = CloseTrace(_consumer);
        // The handle may go only after Windows has stopped calling back.
        if (_thread.Join(3000)) _self.Free();
    }

    [UnmanagedCallersOnly]
    private static void OnEvent(byte* record)
    {
        try
        {
            var trace = (NetworkTrace)GCHandle.FromIntPtr(*(nint*)(record + 104)).Target!;
            if (*(Guid*)(record + 24) != Provider) return;
            Interlocked.Increment(ref trace._events);
            // 10/11 TCP, 42/43 UDP; +16 for IPv6. Even: sent, odd: received.
            ushort id = *(ushort*)(record + 40), length = *(ushort*)(record + 86);
            bool v6 = id is 26 or 27 or 58 or 59;
            if (!v6 && id is not (10 or 11 or 42 or 43)) return;
            int address = v6 ? 16 : 4;
            if (length < 8 + 2 * address) return;

            byte* data = *(byte**)(record + 96); // process, size, two addresses
            if (IPAddress.IsLoopback(new IPAddress(new ReadOnlySpan<byte>(data + 8, address))) ||
                IPAddress.IsLoopback(new IPAddress(new ReadOnlySpan<byte>(data + 8 + address, address)))) return;
            int size = *(int*)(data + 4);
            bool sent = id % 2 == 0;
            trace._onPacket(*(int*)data, sent ? size : 0, sent ? 0 : size);
        }
        catch (Exception) { } // an exception must not reach Windows
    }

    private static void Prepare(byte* p)
    {
        Unsafe.InitBlock(p, 0, PropertiesSize + NameBytes);
        *(uint*)p = PropertiesSize + NameBytes;
        *(uint*)(p + 40) = 1;            // clock
        *(uint*)(p + 44) = 0x00020000;   // WNODE_FLAG_TRACED_GUID
        *(uint*)(p + 48) = 64;           // buffer, KB
        *(uint*)(p + 64) = 0x100;        // real time
        *(uint*)(p + 68) = 1;            // flush every second
        *(uint*)(p + 116) = PropertiesSize; // offset of the name
    }

    private static void Control(ulong session, string? name)
    {
        var properties = stackalloc byte[PropertiesSize + NameBytes];
        Prepare(properties);
        _ = ControlTraceW(session, name, properties, 1);
    }

    private static void Check(int error) { if (error != 0) throw new Win32Exception(error); }

    [LibraryImport("advapi32", StringMarshalling = StringMarshalling.Utf16)]
    private static partial int StartTraceW(out ulong session, string name, byte* properties);
    [LibraryImport("advapi32", StringMarshalling = StringMarshalling.Utf16)]
    private static partial int ControlTraceW(ulong session, string? name, byte* properties, uint code);
    [LibraryImport("advapi32")]
    private static partial int EnableTraceEx2(ulong session, Guid* provider, uint code, byte level, ulong any, ulong all, uint timeout, nint parameters);
    [LibraryImport("advapi32", SetLastError = true)]
    private static partial ulong OpenTraceW(byte* logfile);
    [LibraryImport("advapi32")]
    private static partial int ProcessTrace(ulong* handles, uint count, long* start, long* end);
    [LibraryImport("advapi32")]
    private static partial int CloseTrace(ulong handle);
}
