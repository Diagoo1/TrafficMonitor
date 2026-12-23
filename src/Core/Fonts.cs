using System.Buffers.Binary;
using System.Text;

namespace TrafficMonitor.Core;

/// <summary>
/// The font of the app, and fonts brought in from files. Those are kept in the app's own folder and are not installed in Windows.
/// The weights of one family are put together in one collection, because WinUI reads one file per family and would fake the bold otherwise.
/// </summary>
public static class Fonts
{
    public const string Own = "ms-appx:///Fonts/SidraPro/SidraPro.ttc#Sidra Pro"; // covers Arabic, Latin and Cyrillic
    private const long Biggest = 60 << 20;
    private static readonly string Folder = Path.Combine(AppPaths.DataFolder, "Fonts");
    private static Dictionary<string, string>? _imported;

    private sealed record Table(string Tag, byte[] Data, int Length);
    private sealed record Face(string Family, byte[] Version, List<Table> Tables);

    /// <summary>Raised when a font came in or went away.</summary>
    public static event Action? Changed;

    public static IReadOnlyCollection<string> Imported => Files.Keys.Except(Leaving, StringComparer.OrdinalIgnoreCase).Order(StringComparer.CurrentCultureIgnoreCase).ToList();
    public static bool IsImported(string name) => Files.ContainsKey(name) && !Leaving.Contains(name);

    /// <summary>Taken off the list, but still there until no setting uses them: the user can take the change back.</summary>
    private static readonly HashSet<string> Leaving = new(StringComparer.OrdinalIgnoreCase);

    /// <summary>What WinUI needs to find the font: a file for an imported one, the name for one of Windows, ours for none.</summary>
    public static string Source(string name) => name.Length == 0 ? Own : Files.TryGetValue(name, out var file) ? $"{Address}{Path.GetFileName(file)}#{name}" : name;

    private const string Address = "ms-appx:///ImportedFonts/";

    /// <summary>WinUI takes fonts only from the folder of the app. What it does not find there under our address is pointed to the folder of the imported ones.</summary>
    public static Microsoft.Windows.ApplicationModel.Resources.ResourceManager Finder()
    {
        var manager = new Microsoft.Windows.ApplicationModel.Resources.ResourceManager();
        manager.ResourceNotFound += (_, e) =>
        {
            if (!e.Name.Contains("ImportedFonts", StringComparison.OrdinalIgnoreCase)) return;
            var file = Path.Combine(Folder, Path.GetFileName(e.Name));
            if (File.Exists(file)) e.SetResolvedCandidate(new(Microsoft.Windows.ApplicationModel.Resources.ResourceCandidateKind.FilePath, file));
        };
        return manager;
    }

    private static Dictionary<string, string> Files => _imported ??= Find();

    private static Dictionary<string, string> Find()
    {
        var found = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
        if (!Directory.Exists(Folder)) return found;
        foreach (var file in new DirectoryInfo(Folder).GetFiles().OrderBy(f => f.LastWriteTimeUtc))
            try
            {
                // A font in use cannot be deleted, so that is done at the next start.
                if (file.Extension != ".ttc") file.Delete();
                else found[Read(File.ReadAllBytes(file.FullName))[0].Family] = file.FullName;
            }
            catch (Exception ex) when (ex is IOException or UnauthorizedAccessException or InvalidDataException) { Log.Info($"Font {file.Name}: {ex.Message}"); }
        return found;
    }

    /// <summary>Brings in the chosen files; returns the names of the families in them. Throws <see cref="InvalidDataException"/> with the name of a file that is no font.</summary>
    public static List<string> Import(IEnumerable<string> files)
    {
        var faces = new List<Face>();
        foreach (var file in files)
            try
            {
                if (new FileInfo(file).Length > Biggest) throw new InvalidDataException();
                faces.AddRange(Read(File.ReadAllBytes(file)));
            }
            catch (InvalidDataException) { throw new InvalidDataException(Path.GetFileName(file)); }

        Directory.CreateDirectory(Folder);
        var names = new List<string>();
        foreach (var family in faces.GroupBy(f => f.Family, StringComparer.OrdinalIgnoreCase))
        {
            Leaving.Remove(family.Key);
            if (Files.TryGetValue(family.Key, out var old)) Discard(old);
            var target = Path.Combine(Folder, $"{Guid.NewGuid():N}.ttc");
            File.WriteAllBytes(target, Collect([.. family]));
            Files[family.Key] = target;
            names.Add(family.Key);
        }
        Changed?.Invoke();
        return names;
    }

    public static void Remove(string name)
    {
        if (!Files.ContainsKey(name)) return;
        Leaving.Add(name);
        Changed?.Invoke();
    }

    /// <summary>The removal was taken back.</summary>
    public static void Keep(string name) => Leaving.Remove(name);

    /// <summary>Deletes the removed ones that are no longer used.</summary>
    public static void Sweep(params string[] used)
    {
        foreach (var name in Leaving.Except(used, StringComparer.OrdinalIgnoreCase).ToList())
        {
            Leaving.Remove(name);
            if (Files.Remove(name, out var file)) Discard(file);
        }
    }

    private static void Discard(string file)
    {
        try { File.Move(file, file + ".old"); File.Delete(file + ".old"); }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException) { Log.Info($"Font still in use: {ex.Message}"); }
    }

    // ---------- the files ----------

    private static int Pad(int n) => (n + 3) & ~3;

    /// <summary>The fonts in a TTF, OTF or TTC file.</summary>
    private static List<Face> Read(byte[] file)
    {
        try
        {
            if (Encoding.Latin1.GetString(file, 0, 4) != "ttcf") return [ReadFace(file, 0)];
            int count = BinaryPrimitives.ReadInt32BigEndian(file.AsSpan(8));
            if (count is < 1 or > 64) throw new InvalidDataException();
            return [.. Enumerable.Range(0, count).Select(i => ReadFace(file, BinaryPrimitives.ReadInt32BigEndian(file.AsSpan(12 + 4 * i))))];
        }
        catch (Exception ex) when (ex is ArgumentException or IndexOutOfRangeException or OverflowException) { throw new InvalidDataException(ex.Message); }
    }

    private static Face ReadFace(byte[] file, int start)
    {
        if (BinaryPrimitives.ReadUInt32BigEndian(file.AsSpan(start)) is not (0x00010000 or 0x4F54544F or 0x74727565)) throw new InvalidDataException(); // TrueType, OTTO, true
        var tables = new List<Table>();
        int count = BinaryPrimitives.ReadUInt16BigEndian(file.AsSpan(start + 4));
        for (int i = 0; i < count; i++)
        {
            var entry = file.AsSpan(start + 12 + 16 * i, 16);
            int at = checked((int)BinaryPrimitives.ReadUInt32BigEndian(entry[8..])), length = checked((int)BinaryPrimitives.ReadUInt32BigEndian(entry[12..]));
            var data = new byte[Pad(length)];
            file.AsSpan(at, length).CopyTo(data);
            var tag = Encoding.Latin1.GetString(entry[..4]);
            if (tag != "DSIG") tables.Add(new Table(tag, data, length)); // a signature no longer fits a changed file
        }
        byte[] Get(string tag) => tables.FirstOrDefault(t => t.Tag == tag)?.Data ?? throw new InvalidDataException();
        Get("cmap");
        FitHeight(Get("head"), Get("hhea"), Get("OS/2"));
        return new Face(NameOf(Get("name")), file[start..(start + 4)], tables);
    }

    /// <summary>Some fonts ask for lines twice as high as their letters, which would push the texts of an app apart.</summary>
    private static void FitHeight(byte[] head, byte[] hhea, byte[] os2)
    {
        BinaryPrimitives.WriteUInt32BigEndian(head.AsSpan(8), 0); // the sum of the whole file, not used in a collection
        int em = BinaryPrimitives.ReadUInt16BigEndian(head.AsSpan(18));
        static int Number(byte[] table, int at) => BinaryPrimitives.ReadInt16BigEndian(table.AsSpan(at));
        double height = Math.Max(Number(hhea, 4) - Number(hhea, 6) + Number(hhea, 8), BinaryPrimitives.ReadUInt16BigEndian(os2.AsSpan(74)) + BinaryPrimitives.ReadUInt16BigEndian(os2.AsSpan(76)));
        if (em == 0 || height / em <= 1.6) return;
        short up = (short)(em * 1.08), down = (short)(em * 0.42);
        foreach (var (table, at, value) in ((byte[], int, short)[])[(hhea, 4, up), (hhea, 6, (short)-down), (hhea, 8, 0), (os2, 68, up), (os2, 70, (short)-down), (os2, 72, 0), (os2, 74, up), (os2, 76, down)])
            BinaryPrimitives.WriteInt16BigEndian(table.AsSpan(at), value);
    }

    /// <summary>The name of the family: the one for all its weights if there is one, in English if there is one.</summary>
    private static string NameOf(byte[] table)
    {
        int count = BinaryPrimitives.ReadUInt16BigEndian(table.AsSpan(2)), texts = BinaryPrimitives.ReadUInt16BigEndian(table.AsSpan(4));
        var names = new List<(int Id, int Language, string Text)>();
        for (int i = 0; i < count; i++)
        {
            int Field(int n) => BinaryPrimitives.ReadUInt16BigEndian(table.AsSpan(6 + 12 * i + 2 * n));
            if (Field(0) == 3 && Field(3) is 1 or 16) names.Add((Field(3), Field(2), Encoding.BigEndianUnicode.GetString(table, texts + Field(5), Field(4)).Trim('\0', ' ')));
        }
        var name = names.Where(n => n.Text.Length > 0).OrderByDescending(n => n.Id).ThenByDescending(n => n.Language == 0x409).FirstOrDefault().Text;
        return string.IsNullOrEmpty(name) || name.Contains('#') ? throw new InvalidDataException() : name;
    }

    private static byte[] Collect(List<Face> faces)
    {
        int offset = 12 + 4 * faces.Count;
        var starts = new List<int>();
        foreach (var face in faces) { starts.Add(offset); offset += 12 + 16 * face.Tables.Count; }
        using var body = new MemoryStream();
        var head = new byte[offset];
        void Write(int at, uint value) => BinaryPrimitives.WriteUInt32BigEndian(head.AsSpan(at), value);
        void WriteShort(int at, int value) => BinaryPrimitives.WriteUInt16BigEndian(head.AsSpan(at), (ushort)value);
        "ttcf"u8.CopyTo(head);
        Write(4, 0x00010000);
        Write(8, (uint)faces.Count);
        for (int f = 0; f < faces.Count; f++)
        {
            var (start, tables) = (starts[f], faces[f].Tables);
            Write(12 + 4 * f, (uint)start);
            faces[f].Version.CopyTo(head, start);
            int power = (int)Math.Log2(tables.Count);
            WriteShort(start + 4, tables.Count); WriteShort(start + 6, 16 << power); WriteShort(start + 8, power); WriteShort(start + 10, 16 * tables.Count - (16 << power));
            for (int t = 0; t < tables.Count; t++)
            {
                int at = start + 12 + 16 * t;
                uint sum = 0;
                for (int i = 0; i < tables[t].Data.Length; i += 4) sum = unchecked(sum + BinaryPrimitives.ReadUInt32BigEndian(tables[t].Data.AsSpan(i)));
                Encoding.Latin1.GetBytes(tables[t].Tag).CopyTo(head, at);
                Write(at + 4, sum); Write(at + 8, (uint)(offset + body.Length)); Write(at + 12, (uint)tables[t].Length);
                body.Write(tables[t].Data);
            }
        }
        return [.. head, .. body.ToArray()];
    }
}
