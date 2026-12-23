using Microsoft.UI.Text;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Automation;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Media;
using Microsoft.UI.Xaml.Navigation;
using TrafficMonitor.Core;
using TrafficMonitor.Models;

namespace TrafficMonitor.Views;

/// <summary>Traffic by day, month and year: one large tile with bars or a calendar, and three small ones about what is selected.</summary>
public sealed partial class HistoryPage : Page
{
    private const int Daily = 0, Monthly = 1, Yearly = 2, Calendar = 3, YearsShown = 5;

    private readonly record struct Usage(long Down, long Up)
    {
        public long Total => Down + Up;
        public static Usage Of(IEnumerable<HistoryData> days) => days.Aggregate(new Usage(), (u, d) => new Usage(u.Down + d.DownloadBytes, u.Up + d.UploadBytes));
    }

    private List<HistoryData> _all = [];
    private DateTime _date = DateTime.Today; // what the bars and the calendar are about
    private bool _wholeMonth;                // calendar: no single day chosen
    private bool _build;                     // false when only another day is chosen: what is on screen stays, so nothing flickers
    private readonly List<(DateTime Date, Action<bool> Mark)> _marks = [];

    public HistoryPage()
    {
        InitializeComponent();
        NavigationCacheMode = NavigationCacheMode.Required; // one page per window, not one per visit
        Tabs.Add("History_DayView", "\uE8BF");
        Tabs.Add("History_MonthView", "\uE8C0");
        Tabs.Add("History_YearView", "\uE81C");
        Tabs.Add("History_CalendarView", "\uE787");
        Tabs.SelectedIndex = Daily;
        Loaded += (_, _) => Load();
        ActualThemeChanged += (_, _) => { if (IsLoaded) Render(); };
    }

    private DateTime _loaded;

    private void Load()
    {
        if (DateTime.Now - _loaded < TimeSpan.FromSeconds(30) && _loaded.Date == DateTime.Today) return; // back after a moment: still right
        _loaded = DateTime.Now;
        App.FlushHistory(); // so today's row is current
        _all = App.Current.History.GetHistory();
        Render();
    }

    private void Tabs_Changed(object sender, SelectionChangedEventArgs e)
    {
        _wholeMonth = false; // the calendar opens with a day chosen: today, until another one is
        if (IsLoaded) Render();
    }

    private bool IsChosen(DateTime date) => Tabs.SelectedIndex switch
    {
        Monthly => SameMonth(date, _date), Yearly => date.Year == _date.Year, Calendar => !_wholeMonth && date == _date, _ => date == _date,
    };

    private void Render(bool build = true)
    {
        _build = build;
        if (build)
        {
            _marks.Clear();
            Chart.Children.Clear();
            Chart.ColumnDefinitions.Clear();
            Chart.RowDefinitions.Clear();
        }
        switch (Tabs.SelectedIndex)
        {
            case Monthly: RenderMonths(); break;
            case Yearly: RenderYears(); break;
            case Calendar: RenderCalendar(); break;
            default: RenderDays(); break;
        }
        foreach (var (date, mark) in _marks) mark(IsChosen(date));
        Chip.Glyph = Tabs.SelectedIndex switch { Monthly => "\uE8C0", Yearly => "\uE81C", Calendar => "\uE787", _ => "\uE8BF" };
        var today = DateTime.Today;
        TodayButton.Visibility = Tabs.SelectedIndex switch
        {
            Monthly => _date.Year == today.Year,
            Yearly => true,
            Calendar => SameMonth(_date, today),
            _ => _date > today.AddDays(-7),
        } ? Visibility.Collapsed : Visibility.Visible;
        PreviousButton.Visibility = NextButton.Visibility = Tabs.SelectedIndex == Yearly ? Visibility.Collapsed : Visibility.Visible;
    }

    private static bool SameMonth(DateTime a, DateTime b) => a.Year == b.Year && a.Month == b.Month;
    private static string Text(DateTime date, string format) => date.ToString(format, Loc.Culture);
    private Usage Day(DateTime date) => Usage.Of(_all.Where(d => d.Date.Date == date));
    private Usage Month(DateTime date) => Usage.Of(_all.Where(d => SameMonth(d.Date, date)));
    private Usage Year(int year) => Usage.Of(_all.Where(d => d.Date.Year == year));

    private void RenderDays()
    {
        // Weeks counted back from today, so today is always the last bar of the newest one.
        int back = (int)(DateTime.Today - _date).TotalDays / 7 * 7;
        var last = DateTime.Today.AddDays(-back);
        NextButton.IsEnabled = back > 0;
        Bars([.. Enumerable.Range(0, 7).Select(i => last.AddDays(i - 6))], Day, d => Text(d, "ddd") + "\n" + d.Day, d => Text(d, "d MMMM"));

        var day = Day(_date);
        Headline(Text(_date, "dddd, d MMMM yyyy"), day);
        MonthFacts(_date, day);
    }

    private void RenderMonths()
    {
        NextButton.IsEnabled = _date.Year < DateTime.Today.Year;
        Bars([.. Enumerable.Range(1, 12).Select(m => new DateTime(_date.Year, m, 1))], Month, d => d.Month.ToString(), d => Text(d, "MMMM"));

        var month = Month(_date);
        Headline(Text(_date, "MMMM yyyy"), month);
        var months = _all.Where(d => d.Date.Year == _date.Year && d.TotalBytes > 0).GroupBy(d => d.Date.Month).ToDictionary(g => g.Key, g => g.Sum(d => d.TotalBytes));
        var best = months.OrderByDescending(m => m.Value).FirstOrDefault();
        SetRing(best.Value == 0 ? 0 : (double)month.Total / best.Value, "History_OfBusiestMonth");
        First(Loc.T("History_BestMonth"), best.Value == 0 ? "–" : Format.Size(best.Value), best.Value == 0 ? "" : Text(new DateTime(_date.Year, best.Key, 1), "MMMM"));
        Second("History_MonthlyAverage", months.Count == 0 ? 0 : (long)months.Values.Average());
    }

    private void RenderYears()
    {
        int now = DateTime.Today.Year, first = Math.Max(now - YearsShown + 1, _all.Count == 0 ? now : _all.Min(d => d.Date.Year));
        Bars([.. Enumerable.Range(first, now - first + 1).Select(y => new DateTime(y, 1, 1))], d => Year(d.Year), d => d.Year.ToString(), d => d.Year.ToString());

        var year = Year(_date.Year);
        Headline(_date.Year.ToString(), year);
        long most = Enumerable.Range(first, now - first + 1).Max(y => Year(y).Total);
        SetRing(most == 0 ? 0 : (double)year.Total / most, "History_OfBusiestYear");
        long before = Year(_date.Year - 1).Total;
        First(Loc.T("History_Change", _date.Year - 1), before == 0 ? "–" : (100.0 * (year.Total - before) / before).ToString("+0.0;-0.0;0", System.Globalization.CultureInfo.InvariantCulture) + "%", "");
        int months = _all.Where(d => d.Date.Year == _date.Year && d.TotalBytes > 0).Select(d => d.Date.Month).Distinct().Count();
        Second("History_MonthlyAverage", months == 0 ? 0 : year.Total / months);
    }

    private void RenderCalendar()
    {
        var month = new DateTime(_date.Year, _date.Month, 1);
        bool current = SameMonth(month, DateTime.Today);
        NextButton.IsEnabled = !current;
        int count = DateTime.DaysInMonth(month.Year, month.Month);
        if (_build) BuildCalendar(month, count);

        if (_wholeMonth)
        {
            Headline(Text(month, "MMMM yyyy"), Month(month));
            MonthFacts(month, default);
            SetRing(current ? (double)DateTime.Today.Day / count : 1, "History_MonthPassed");
        }
        else
        {
            Headline(Text(_date, "dddd, d MMMM yyyy"), Day(_date));
            MonthFacts(_date, Day(_date));
        }
    }

    private void BuildCalendar(DateTime month, int count)
    {
        // The week starts where the user's language says it does.
        int firstDay = (int)Loc.Culture.DateTimeFormat.FirstDayOfWeek, offset = ((int)month.DayOfWeek - firstDay + 7) % 7;

        Chart.ColumnSpacing = Chart.RowSpacing = 6;
        for (int i = 0; i < 7; i++)
        {
            Chart.ColumnDefinitions.Add(new ColumnDefinition());
            Put(new TextBlock
            {
                Text = Loc.Culture.DateTimeFormat.AbbreviatedDayNames[(i + firstDay) % 7], HorizontalAlignment = HorizontalAlignment.Center,
                Style = (Style)Application.Current.Resources["Muted"],
            }, 0, i);
        }
        Chart.RowDefinitions.Add(new RowDefinition { Height = GridLength.Auto });
        for (int i = 0; i < (offset + count + 6) / 7; i++) Chart.RowDefinitions.Add(new RowDefinition());

        var days = Enumerable.Range(0, count).Select(i => Day(month.AddDays(i))).ToArray();
        double max = Math.Max(1, days.Max(d => (double)d.Total));
        for (int i = 0; i < count; i++)
        {
            var date = month.AddDays(i);
            // Quiet squares with a bar for how much was used. The chosen day is filled; today keeps a lighter shade of the same colour while another day is looked at.
            bool today = date == DateTime.Today;
            var number = new TextBlock
            {
                Text = date.Day.ToString(), FontWeight = today ? FontWeights.Bold : FontWeights.SemiBold, Foreground = Ink.Background,
                HorizontalAlignment = HorizontalAlignment.Center, VerticalAlignment = VerticalAlignment.Center, Margin = new Thickness(0, 0, 0, 7),
            };
            var chosen = Layer(Brand.Background, 12);
            var cell = new Grid { CornerRadius = new CornerRadius(12), Children = { chosen, number }, Background = Tint.BorderBrush };
            _marks.Add((date, on => chosen.Opacity = on ? 0.6 : today ? 0.2 : 0));
            if (days[i].Total > 0 || today)
            {
                double share = Math.Max(0.12, days[i].Total / max);
                var bar = new Grid { Height = 4, Margin = new Thickness(12, 0, 12, 8), VerticalAlignment = VerticalAlignment.Bottom, MaxWidth = 60 };
                bar.ColumnDefinitions.Add(new ColumnDefinition { Width = new GridLength(share, GridUnitType.Star) });
                bar.ColumnDefinitions.Add(new ColumnDefinition { Width = new GridLength(1 - share, GridUnitType.Star) });
                var track = new Border { CornerRadius = new CornerRadius(2), Background = Bar.BorderBrush };
                Grid.SetColumnSpan(track, 2);
                bar.Children.Add(track);
                bar.Children.Add(new Border { CornerRadius = new CornerRadius(2), Background = Brand.Background });
                cell.Children.Add(bar);
            }
            var button = Clickable(cell, cell, $"{Text(date, "d MMMM")}, {Format.Size(days[i].Total)}", 12);
            button.IsEnabled = date <= DateTime.Today;
            if (date > DateTime.Today) cell.Opacity = 0.4;
            button.Click += (_, _) => { _wholeMonth = !_wholeMonth && _date == date; _date = date; Render(build: false); }; // again: back to the month
            Put(button, (offset + i) / 7 + 1, (offset + i) % 7);
        }
    }

    private void Bars(DateTime[] dates, Func<DateTime, Usage> usage, Func<DateTime, string> label, Func<DateTime, string> name)
    {
        if (!_build) return;
        Chart.ColumnSpacing = dates.Length > 7 ? 6 : 10;
        var values = dates.Select(usage).ToArray();
        double max = Math.Max(1, values.Max(v => (double)v.Total));
        for (int i = 0; i < dates.Length; i++)
        {
            var date = dates[i];
            double share = values[i].Total == 0 ? 0 : Math.Max(0.04, values[i].Total / max);

            var bar = new Grid { Background = Bar.BorderBrush, CornerRadius = new CornerRadius(10) };
            bar.RowDefinitions.Add(new RowDefinition { Height = new GridLength(1 - share, GridUnitType.Star) });
            bar.RowDefinitions.Add(new RowDefinition { Height = new GridLength(share, GridUnitType.Star) });
            var fill = new Border { Background = Bar.Background, CornerRadius = new CornerRadius(10) };
            var chosen = Layer(Brand.Background, 10);
            fill.Child = chosen;
            Grid.SetRow(fill, 1);
            bar.Children.Add(fill);

            var text = new TextBlock
            {
                Text = label(date), FontSize = 12, TextAlignment = TextAlignment.Center, HorizontalAlignment = HorizontalAlignment.Center,
                FontWeight = FontWeights.SemiBold, Foreground = Ink.Background, OpacityTransition = Fade(),
            };
            Grid.SetRow(text, 1);
            _marks.Add((date, on => { chosen.Opacity = on ? 1 : 0; text.Opacity = on ? 1 : 0.6; }));
            var column = new Grid { RowSpacing = 8, Children = { bar, text } };
            column.RowDefinitions.Add(new RowDefinition());
            column.RowDefinitions.Add(new RowDefinition { Height = GridLength.Auto });

            var button = Clickable(column, bar, $"{name(date)}, {Format.Size(values[i].Total)}", 10);
            button.IsEnabled = date <= DateTime.Today;
            button.MaxWidth = 90;
            button.Click += (_, _) => { _date = date; Render(build: false); };
            Chart.ColumnDefinitions.Add(new ColumnDefinition());
            Put(button, 0, i);
        }
    }

    private static ScalarTransition Fade() => new() { Duration = TimeSpan.FromMilliseconds(140) };

    /// <summary>A colour that fades in and out over what is under it.</summary>
    private static Border Layer(Brush brush, double radius) => new()
    {
        Background = brush, CornerRadius = new CornerRadius(radius), Opacity = 0, OpacityTransition = Fade(), IsHitTestVisible = false,
    };

    private Button Clickable(FrameworkElement content, Grid lit, string name, double radius)
    {
        var hover = Layer(Hover.Background, radius);
        Grid.SetRowSpan(hover, Math.Max(1, lit.RowDefinitions.Count));
        lit.Children.Add(hover);
        var button = new Button
        {
            Content = content, Padding = new Thickness(0), BorderThickness = new Thickness(0), CornerRadius = new CornerRadius(radius),
            Background = new SolidColorBrush(Microsoft.UI.Colors.Transparent),
            HorizontalAlignment = HorizontalAlignment.Stretch, VerticalAlignment = VerticalAlignment.Stretch,
            HorizontalContentAlignment = HorizontalAlignment.Stretch, VerticalContentAlignment = VerticalAlignment.Stretch,
        };
        // A light layer fades in under the mouse; the numbers and bars do not change.
        foreach (var state in (string[])["Disabled", "PointerOver", "Pressed"]) button.Resources["ButtonBackground" + state] = button.Background;
        button.PointerEntered += (_, _) => hover.Opacity = 1;
        button.PointerExited += (_, _) => hover.Opacity = 0;
        AutomationProperties.SetName(button, name);
        ToolTipService.SetToolTip(button, name);
        return button;
    }

    private void Put(FrameworkElement element, int row, int column)
    {
        Grid.SetRow(element, row);
        Grid.SetColumn(element, column);
        Chart.Children.Add(element);
    }

    private void Headline(string period, Usage usage)
    {
        PeriodText.Text = period;
        TotalText.Text = Format.Size(usage.Total);
        Share.Show(usage.Down, usage.Up);
    }

    /// <summary>The busiest day and the average of the month, and how the day compares.</summary>
    private void MonthFacts(DateTime date, Usage day)
    {
        var days = _all.Where(d => SameMonth(d.Date, date) && d.TotalBytes > 0).ToList();
        var best = days.MaxBy(d => d.TotalBytes);
        SetRing(best is null ? 0 : (double)day.Total / best.TotalBytes, "History_OfBusiestDay");
        First(Loc.T("History_BestDay"), best is null ? "–" : Format.Size(best.TotalBytes), best is null ? "" : Text(best.Date, "d MMMM"));
        Second("History_DailyAverage", days.Count == 0 ? 0 : (long)days.Average(d => d.TotalBytes));
    }

    private void SetRing(double share, string label)
    {
        Ring.Value = 100 * Math.Clamp(share, 0, 1);
        RingText.Text = $"{Ring.Value:F0}%";
        RingLabel.Text = Loc.T(label);
    }

    private void First(string label, string value, string note)
    {
        (FirstTile.Label, FirstTile.Value, FirstTile.Note) = (label, value, note);
        FirstTile.Glyph = Tabs.SelectedIndex == Yearly ? "\uE9D2" : "\uE735";
    }

    private void Second(string label, long bytes) => (SecondTile.Label, SecondTile.Value) = (Loc.T(label), bytes == 0 ? "–" : Format.Size(bytes));

    private void Board_SizeChanged(object sender, SizeChangedEventArgs e) => Board.Height = Math.Max(Board.MinHeight, e.NewSize.Height);

    private void Move(int step)
    {
        _date = Tabs.SelectedIndex switch { Monthly => _date.AddYears(step), Calendar => _date.AddMonths(step), _ => _date.AddDays(7 * step) };
        if (_date > DateTime.Today) _date = DateTime.Today;
        // Back in this month today is chosen again; an earlier month is shown as a whole until a day is picked.
        _wholeMonth = !SameMonth(_date, DateTime.Today);
        if (!_wholeMonth && Tabs.SelectedIndex == Calendar) _date = DateTime.Today;
        Render();
    }

    private void Previous_Click(object sender, RoutedEventArgs e) => Move(-1);
    private void Next_Click(object sender, RoutedEventArgs e) => Move(1);
    private void Today_Click(object sender, RoutedEventArgs e) { _date = DateTime.Today; _wholeMonth = false; Render(); }
}
