---
description: DatePicker of OhMyUI! for Angular, React and Flutter, a field for a day or a range that can be typed or chosen from a calendar.
components: [DatePicker]
---

<script setup>
import examples from '../.vitepress/generated/date-picker.json';
</script>

# DatePicker

A field for a date. The user types it, or opens a [Calendar](./calendar) with the button.

<Example :html="examples.basic" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-date-picker
  label="Exam date"
  hint="You can change it until the day before"
  [clearable]="true"
  [(value)]="date"
/>
```

```tsx [React]
<OhmyuiDatePicker
  label="Exam date"
  hint="You can change it until the day before"
  clearable
  defaultValue="2026-10-14"
  onValueChange={setDate}
/>
```

```dart [Flutter]
OhmyuiDatePicker(
  label: 'Exam date',
  hint: 'You can change it until the day before',
  clearable: true,
  value: date,
  onChanged: (DateTime? value) => setState(() => date = value),
);
```

:::

The field shows the date in the format of the [language](/guides/languages), and the empty field shows that format. The value does not change with it: `2026-10-14` on the web, a `DateTime` in Flutter, `null` when the field is empty.

A text that is not a date does not stay: when the user leaves the field, the last date comes back.

## A range

With `range` the field holds two days, and the calendar closes after the second one. In Flutter it is a constructor of its own, `OhmyuiDatePicker.range`.

<Example :html="examples.range" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-date-picker label="Lessons" [range]="true" [(value)]="lessons" />
```

```tsx [React]
<OhmyuiDatePicker
  label="Lessons"
  range
  defaultValue={{ start: '2026-10-12', end: '2026-10-16' }}
/>
```

```dart [Flutter]
OhmyuiDatePicker.range(
  label: 'Lessons',
  value: lessons,
  onChanged: (OhmyuiDateRange? value) => setState(() => lessons = value),
);
```

:::

## Limits

The limits are the ones of the [Calendar](./calendar#limits): `min`, `max` and `isDateDisabled`. They hold for a typed date too. Say them in the `hint`, because a field does not show them until the calendar opens.

<Example :html="examples.limits" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-date-picker
  label="Exam date"
  hint="From October 5 to October 23"
  min="2026-10-05"
  max="2026-10-23"
  defaultMonth="2026-10-01"
  [(value)]="date"
/>
```

```tsx [React]
<OhmyuiDatePicker
  label="Exam date"
  hint="From October 5 to October 23"
  min="2026-10-05"
  max="2026-10-23"
  defaultMonth="2026-10-01"
/>
```

```dart [Flutter]
OhmyuiDatePicker(
  label: 'Exam date',
  hint: 'From October 5 to October 23',
  min: DateTime(2026, 10, 5),
  max: DateTime(2026, 10, 23),
  initialMonth: DateTime(2026, 10),
  value: date,
  onChanged: changeDate,
);
```

:::

An empty field opens the calendar on the current month. `defaultMonth`, or `initialMonth` in Flutter, opens it where the choice is.

## Keyboard

| Key        | What it does                                                 |
| ---------- | ------------------------------------------------------------ |
| Enter      | Reads the typed date                                         |
| Alt + Down | Opens the calendar, with its own [keys](./calendar#keyboard) |
| Escape     | Closes the calendar, or brings the last date back            |

## Options

<!--@include: ../.vitepress/generated/date-picker.md-->
