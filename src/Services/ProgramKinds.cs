namespace TrafficMonitor.Services;

public enum ProgramKind { User, System, Browser, Package, Developer }

/// <summary>What sort of program it is, told from its name and from where it lies.</summary>
public static class ProgramKinds
{
    private static readonly HashSet<string> Browsers = new(StringComparer.OrdinalIgnoreCase)
        { "chrome", "msedge", "firefox", "brave", "opera", "vivaldi", "chromium", "librewolf", "waterfox", "browser", "arc", "zen", "thorium", "tor" };

    private static readonly HashSet<string> Tools = new(StringComparer.OrdinalIgnoreCase)
    {
        "dotnet", "node", "deno", "bun", "python", "pythonw", "java", "javaw", "ruby", "php", "go", "cargo", "rustc", "git", "git-remote-https", "gh", "adb", "emulator", "netsimd",
        "code", "devenv", "MSBuild", "VBCSCompiler", "testhost", "rider64", "idea64", "studio64", "pycharm64", "webstorm64", "postgres", "mysqld", "mongod", "redis-server", "sqlservr", "docker", "Docker Desktop", "com.docker.backend",
        "nginx", "httpd", "postman", "wsl", "gradle", "ninja", "cmake",
    };

    /// <param name="key">Tells an app from the Store when its file is not known.</param>
    public static ProgramKind Of(string? path, string key) => path is null && WindowsUsage.IsPackage(key) ? ProgramKind.Package : Of(path);

    public static ProgramKind Of(string? path)
    {
        if (path is null || ProgramControl.IsSystem(path)) return ProgramKind.System; // Windows hides the place of its own processes
        var name = Path.GetFileNameWithoutExtension(path);
        if (Browsers.Contains(name)) return ProgramKind.Browser;
        if (path.Contains(@"\WindowsApps\", StringComparison.OrdinalIgnoreCase)) return ProgramKind.Package;
        return Tools.Contains(name) || name.StartsWith("qemu-system", StringComparison.OrdinalIgnoreCase) ? ProgramKind.Developer : ProgramKind.User;
    }
}
