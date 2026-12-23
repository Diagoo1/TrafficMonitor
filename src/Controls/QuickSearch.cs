using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Automation;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Controls.Primitives;
using Microsoft.UI.Xaml.Documents;
using Microsoft.UI.Xaml.Media;
using Microsoft.UI.Xaml.Media.Animation;
using TrafficMonitor.Core;
using Windows.System;

namespace TrafficMonitor.Controls;

/// <summary>A search field that keeps its shape. What it finds floats under it as a card of its own; the box of Windows grows a frame and loses its lower corners when its list opens.</summary>
public sealed partial class QuickSearch : Grid
{
    public readonly record struct Entry(string Name, string Place, string Glyph, object Key);

    private readonly TextBox _box = new() { Height = 38, CornerRadius = new CornerRadius(19), Padding = new Thickness(42, 9, 12, 8), BorderThickness = new Thickness(0), IsSpellCheckEnabled = false };
    private readonly FontIcon _glass = new() { Glyph = "\uE721", FontSize = 14, Margin = new Thickness(16, 0, 0, 0), HorizontalAlignment = HorizontalAlignment.Left, VerticalAlignment = VerticalAlignment.Center, IsHitTestVisible = false };
    private readonly ListView _list = new() { SelectionMode = ListViewSelectionMode.Single, IsItemClickEnabled = true, MaxHeight = 372, IsTabStop = false, AllowFocusOnInteraction = false, ItemContainerTransitions = [] };
    private readonly Popup _popup = new() { VerticalOffset = 46, IsLightDismissEnabled = false, ShouldConstrainToRootBounds = true };
    private readonly Border _card = new() { Style = (Style)Application.Current.Resources["PopupCard"], Padding = new Thickness(6), Translation = new(0, 0, 32), Shadow = new ThemeShadow() };

    /// <summary>Gives the entries for what is typed; without it the box only filters the page it is on.</summary>
    public Func<string[], IEnumerable<Entry>>? Find { get; set; }
    public event Action<object>? Chosen;
    public event Action? TextChanged;

    public string Text { get => _box.Text; set => _box.Text = value; }
    public string PlaceholderText { get => _box.PlaceholderText; set { _box.PlaceholderText = value; AutomationProperties.SetName(_box, value); } }

    public QuickSearch()
    {
        _list.Resources["ListViewItemSelectionIndicatorVisualEnabled"] = false;
        _card.Child = _list;
        _popup.Child = _card;
        _popup.ChildTransitions = [new PopupThemeTransition { FromVerticalOffset = -10, FromHorizontalOffset = 0 }];
        _glass.Style = (Style)Application.Current.Resources["QuietIcon"];
        foreach (var part in (UIElement[])[_box, _glass, _popup]) Children.Add(part);
        _box.GotFocus += (_, _) => { _glass.Style = (Style)Application.Current.Resources["AccentIcon"]; Show(); };
        _box.LostFocus += (_, _) => { _glass.Style = (Style)Application.Current.Resources["QuietIcon"]; _popup.IsOpen = false; };
        _box.TextChanged += (_, _) => { TextChanged?.Invoke(); if (_emptied) _emptied = false; else if (_box.FocusState != FocusState.Unfocused) Show(); };
        _box.PreviewKeyDown += OnKey;
        _box.Tapped += (_, _) => { if (!_popup.IsOpen) Show(); };
        _list.ItemClick += (_, e) => { if (e.ClickedItem is FrameworkElement { Tag: { } key }) Choose(key); /* the row, not the item around it */ };
        Unloaded += (_, _) => _popup.IsOpen = false;
    }

    private void OnKey(object sender, Microsoft.UI.Xaml.Input.KeyRoutedEventArgs e)
    {
        int count = _list.Items.Count;
        switch (e.Key)
        {
            case VirtualKey.Escape when _popup.IsOpen: _popup.IsOpen = false; break;
            case VirtualKey.Down or VirtualKey.Up when Find is not null:
                if (!_popup.IsOpen) Show();
                else if (count > 0) _list.SelectedIndex = e.Key == VirtualKey.Down ? Math.Min(count - 1, _list.SelectedIndex + 1) : Math.Max(0, _list.SelectedIndex - 1);
                if (_list.SelectedItem is not null) _list.ScrollIntoView(_list.SelectedItem);
                break;
            case VirtualKey.Enter when _popup.IsOpen && (_list.SelectedItem as ListViewItem)?.Tag is { } key: Choose(key); break;
            default: return;
        }
        e.Handled = true;
    }

    private bool _emptied;

    private void Choose(object key)
    {
        _popup.IsOpen = false;
        _emptied = _box.Text.Length > 0; // the change is reported later and must not open the list again
        _box.Text = "";
        Chosen?.Invoke(key);
    }

    private void Show()
    {
        if (Find is null || !IsLoaded) return;
        var words = _box.Text.Split(' ', StringSplitOptions.RemoveEmptyEntries);
        _list.Items.Clear();
        foreach (var entry in Find(words)) _list.Items.Add(Row(entry, words));
        if (_list.Items.Count == 0)
            _list.Items.Add(new ListViewItem { IsEnabled = false, MinHeight = 44, Content = new TextBlock { Text = Loc.T("Settings_NoResult"), FontFamily = new FontFamily(Loc.FontFamily), HorizontalAlignment = HorizontalAlignment.Center }, HorizontalContentAlignment = HorizontalAlignment.Center });
        else if (words.Length > 0) _list.SelectedIndex = 0; // Enter opens the best match
        _card.Width = ActualWidth;
        _card.RequestedTheme = ActualTheme;
        _card.FlowDirection = FlowDirection;
        _popup.XamlRoot = XamlRoot;
        _popup.IsOpen = true;
    }

    private static ListViewItem Row(Entry entry, string[] words)
    {
        var font = new FontFamily(Loc.FontFamily);
        var icon = new FontIcon { Glyph = entry.Glyph, FontSize = 15, Style = (Style)Application.Current.Resources["AccentIcon"] };
        var name = new TextBlock { FontFamily = font, TextTrimming = TextTrimming.CharacterEllipsis, VerticalAlignment = VerticalAlignment.Center };
        // The part that was typed stands out.
        int at = words.Length == 0 ? -1 : entry.Name.IndexOf(words[0], StringComparison.CurrentCultureIgnoreCase);
        if (at < 0) name.Text = entry.Name;
        else
        {
            int end = Math.Min(entry.Name.Length, at + words[0].Length);
            // Arabic letters join, so a word is not cut into differently weighted parts.
            if (Loc.IsRtl) { while (at > 0 && entry.Name[at - 1] != ' ') at--; while (end < entry.Name.Length && entry.Name[end] != ' ') end++; }
            name.Inlines.Add(new Run { Text = entry.Name[..at] });
            name.Inlines.Add(new Run { Text = entry.Name[at..end], FontWeight = Microsoft.UI.Text.FontWeights.Bold });
            name.Inlines.Add(new Run { Text = entry.Name[end..] });
        }
        var place = new TextBlock { Text = entry.Place, FontFamily = font, FontSize = 12, Opacity = 0.6, VerticalAlignment = VerticalAlignment.Center };
        var row = new Grid { Tag = entry.Key, ColumnSpacing = 12, ColumnDefinitions = { new ColumnDefinition { Width = new GridLength(18) }, new ColumnDefinition(), new ColumnDefinition { Width = GridLength.Auto } }, Children = { icon, name, place } };
        SetColumn(name, 1);
        SetColumn(place, 2);
        var item = new ListViewItem { Content = row, Tag = entry.Key, MinHeight = 40, Padding = new Thickness(10, 0, 12, 0), CornerRadius = new CornerRadius(10), HorizontalContentAlignment = HorizontalAlignment.Stretch, IsTabStop = false, AllowFocusOnInteraction = false };
        AutomationProperties.SetName(item, $"{entry.Name}, {entry.Place}");
        return item;
    }
}
