---
description: DateTimePicker of OhMyUI! for Angular, React and Flutter, one field for a day and its time, with the limits and the steps of both.
components: [DateTimePicker]
---

<script setup>
import examples from '../.vitepress/generated/date-time-picker.json';
</script>

# DateTimePicker

One field for a day and its time, such as an appointment. It joins a [DatePicker](./date-picker) and a [TimePicker](./time-picker), and has the options of both.

<Example :html="examples.basic" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-date-time-picker
  label="Meeting with the professor"
  [clearable]="true"
  [(value)]="meeting"
/>
```

```tsx [React]
<OhmyuiDateTimePicker
  label="Meeting with the professor"
  clearable
  defaultValue="2026-10-14T14:30"
  onValueChange={setMeeting}
/>
```

```dart [Flutter]
OhmyuiDateTimePicker(
  label: 'Meeting with the professor',
  clearable: true,
  value: meeting,
  onChanged: (DateTime? value) => setState(() => meeting = value),
);
```

:::

## The value and the time zone

On the web the value is a text, `2026-10-14T14:30`, and in Flutter a local `DateTime`. Neither says in which time zone: it is the time that the user reads on the clock. If people in other countries see it too, save the time zone of the event next to it.

## Limits and steps

`min` and `max` have a time too, which holds only on their own day: here the first day starts at 9, the others at midnight. `minuteStep` keeps only some minutes.

<Example :html="examples.limits" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-date-time-picker
  label="Meeting with the professor"
  hint="From October 5, 9:00 AM, every half an hour"
  min="2026-10-05T09:00"
  max="2026-10-23T18:00"
  defaultMonth="2026-10-01"
  defaultTime="09:00"
  [minuteStep]="30"
  [(value)]="meeting"
/>
```

```tsx [React]
<OhmyuiDateTimePicker
  label="Meeting with the professor"
  hint="From October 5, 9:00 AM, every half an hour"
  min="2026-10-05T09:00"
  max="2026-10-23T18:00"
  defaultMonth="2026-10-01"
  defaultTime="09:00"
  minuteStep={30}
/>
```

```dart [Flutter]
OhmyuiDateTimePicker(
  label: 'Meeting with the professor',
  hint: 'From October 5, 9:00 AM, every half an hour',
  min: DateTime(2026, 10, 5, 9),
  max: DateTime(2026, 10, 23, 18),
  initialMonth: DateTime(2026, 10),
  initialTime: const OhmyuiTime(9, 0),
  minuteStep: 30,
  value: meeting,
  onChanged: changeMeeting,
);
```

:::

A day that the user chooses before any time takes `defaultTime`, or `initialTime` in Flutter. Without it, it takes the current time.

## Keyboard

Alt + Down opens the dialog, and Tab moves between the calendar and the columns. Inside them the keys are the ones of [Calendar](./calendar#keyboard) and [TimePicker](./time-picker#keyboard).

## Options

<!--@include: ../.vitepress/generated/date-time-picker.md-->
