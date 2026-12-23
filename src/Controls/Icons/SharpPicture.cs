using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Media.Imaging;

namespace TrafficMonitor.Controls;

/// <summary>A picture made for exactly the size it is shown in. Windows shrinks a larger one roughly, which leaves its edges uneven.</summary>
public partial class SharpPicture : ContentControl
{
    private readonly Image _image = new();
    private string _file = "";

    public SharpPicture()
    {
        IsTabStop = false;
        Content = _image;
        Loaded += (_, _) => Load();
    }

    /// <summary>Under Assets.</summary>
    public string File { get => _file; set { _file = value; if (IsLoaded) Load(); } }

    private void Load() => _image.Source = new BitmapImage { DecodePixelType = DecodePixelType.Logical, DecodePixelWidth = (int)Width, UriSource = new Uri("ms-appx:///Assets/" + _file) };
}

/// <summary>The round part of the logo, without the pale square behind it.</summary>
public sealed partial class RoundLogo : SharpPicture
{
    public RoundLogo() => File = "Icons/Logo-round.png";
}
