---
description: Calendar of OhMyUI! for Angular, React and Flutter, a month to choose a day or a range, with limits and week numbers.
components: [Calendar]
---

<script setup>
import examples from '../.vitepress/generated/calendar.json';
</script>

# Calendar

A month that stays in the page, to choose a day or a range. In a form, where the space counts, use a [DatePicker](./date-picker): it is a field that opens this calendar.

<Example :html="examples.basic" />

::: code-group

```html [Angular]
<ohmyui-calendar ariaLabel="Exam date" [(value)]="date" />
```

```tsx [React]
<OhmyuiCalendar
  ariaLabel="Exam date"
  defaultValue="2026-10-14"
  onValueChange={setDate}
/>
```

```dart [Flutter]
OhmyuiCalendar(
  semanticLabel: 'Exam date',
  value: date,
  onChanged: (DateTime value) => setState(() => date = value),
);
```

:::

On the web a day is a text, `2026-10-14`, and in Flutter a `DateTime`. [Forms](/guides/forms#the-values) says why. The names of the months and the first day of the week follow the [language](/guides/languages).

## A range

With `range` the first press chooses the start and the second one the end, in any order. In Flutter it is a constructor of its own, `OhmyuiCalendar.range`.

<Example :html="examples.range" />

::: code-group

```html [Angular]
<ohmyui-calendar ariaLabel="Lessons" [range]="true" [(value)]="lessons" />
```

```tsx [React]
<OhmyuiCalendar
  ariaLabel="Lessons"
  range
  defaultValue={{ start: '2026-10-12', end: '2026-10-16' }}
/>
```

```dart [Flutter]
OhmyuiCalendar.range(
  semanticLabel: 'Lessons',
  value: lessons,
  onChanged: (OhmyuiDateRange value) => setState(() => lessons = value),
);
```

:::

On the web the value arrives at each press, and its `end` is `null` after the first one. In Flutter `onChanged` waits for both days, and `onStarted` tells the first.

## Limits

`min` and `max` are the first and the last day that can be chosen. `isDateDisabled` turns off single days between them, such as the holidays.

<Example :html="examples.limits" />

::: code-group

```html [Angular]
<ohmyui-calendar
  ariaLabel="Exam date"
  min="2026-10-05"
  max="2026-10-23"
  [isDateDisabled]="isWeekend"
  [bordered]="true"
  [(value)]="date"
/>
```

```tsx [React]
<OhmyuiCalendar
  ariaLabel="Exam date"
  min="2026-10-05"
  max="2026-10-23"
  isDateDisabled={(date) => new Date(date).getUTCDay() % 6 === 0}
  bordered
  defaultValue="2026-10-14"
/>
```

```dart [Flutter]
OhmyuiCalendar(
  semanticLabel: 'Exam date',
  min: DateTime(2026, 10, 5),
  max: DateTime(2026, 10, 23),
  isDateDisabled: (DateTime date) => date.weekday > DateTime.friday,
  bordered: true,
  value: date,
  onChanged: changeDate,
);
```

:::

On the web use `getUTCDay()` and not `getDay()`: JavaScript reads the text of a day as midnight in UTC, which in America is still the day before.

## Weeks

`showWeekNumbers` adds the number of each week in the year. `firstDayOfWeek` changes the day on which the weeks start: on the web from 0, Sunday, to 6, and in Flutter from `DateTime.monday` to `DateTime.sunday`.

<Example :html="examples.weeks" />

::: code-group

```html [Angular]
<ohmyui-calendar
  ariaLabel="Exam date"
  size="sm"
  [showWeekNumbers]="true"
  [firstDayOfWeek]="1"
  [(value)]="date"
/>
```

```tsx [React]
<OhmyuiCalendar
  ariaLabel="Exam date"
  size="sm"
  showWeekNumbers
  firstDayOfWeek={1}
  defaultValue="2026-10-14"
/>
```

```dart [Flutter]
OhmyuiCalendar(
  semanticLabel: 'Exam date',
  size: .sm,
  showWeekNumbers: true,
  firstDayOfWeek: DateTime.monday,
  value: date,
  onChanged: changeDate,
);
```

:::

## Keyboard

| Key                        | What it does                            |
| -------------------------- | --------------------------------------- |
| Arrows                     | Move by a day, or by a week             |
| Home, End                  | Go to the first or last day of the week |
| Page Up, Page Down         | Move by a month                         |
| Shift + Page Up, Page Down | Move by a year                          |
| Enter, Space               | Choose the day                          |

## Options

<!--@include: ../.vitepress/generated/calendar.md-->
