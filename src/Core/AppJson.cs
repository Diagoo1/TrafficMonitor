using System.Text.Json.Serialization;
using TrafficMonitor.Models;

namespace TrafficMonitor.Core;

/// <summary>JSON code made at build time: native builds have no reflection-based serializer.</summary>
[JsonSourceGenerationOptions(WriteIndented = true)]
[JsonSerializable(typeof(Dictionary<string, string>))]
[JsonSerializable(typeof(List<HistoryData>))]
[JsonSerializable(typeof(List<Services.ProgramDay>))]
internal sealed partial class AppJson : JsonSerializerContext;
