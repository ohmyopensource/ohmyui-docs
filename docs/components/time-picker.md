---
description: TimePicker of OhMyUI! for Angular, React and Flutter, a field for a time that can be typed or chosen from columns, with steps and limits.
components: [TimePicker]
---

<script setup>
import examples from '../.vitepress/generated/time-picker.json';
</script>

# TimePicker

A field for a time of the day. The user types it, or chooses it from the columns that the button opens. For a day with its time use a [DateTimePicker](./date-time-picker).

<Example :html="examples.basic" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-time-picker label="Start of the lesson" [(value)]="time" />
```

```tsx [React]
<OhmyuiTimePicker
  label="Start of the lesson"
  defaultValue="14:30"
  onValueChange={setTime}
/>
```

```dart [Flutter]
OhmyuiTimePicker(
  label: 'Start of the lesson',
  value: time,
  onChanged: (OhmyuiTime? value) => setState(() => time = value),
);
```

:::

On the web the value is a text in 24 hours, `14:30`, also when the field shows 2:30 PM. In Flutter it is an `OhmyuiTime`, such as `OhmyuiTime(14, 30)`.

## Steps and limits

`minuteStep` keeps only some minutes, here the quarters of an hour. A typed time goes to the nearest one. `min` and `max` are the first and the last time that can be chosen.

<Example :html="examples.limits" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-time-picker
  label="Start of the lesson"
  hint="From 8:30 AM to 6:00 PM"
  min="08:30"
  max="18:00"
  defaultTime="09:00"
  [minuteStep]="15"
  [(value)]="time"
/>
```

```tsx [React]
<OhmyuiTimePicker
  label="Start of the lesson"
  hint="From 8:30 AM to 6:00 PM"
  min="08:30"
  max="18:00"
  defaultTime="09:00"
  minuteStep={15}
/>
```

```dart [Flutter]
OhmyuiTimePicker(
  label: 'Start of the lesson',
  hint: 'From 8:30 AM to 6:00 PM',
  min: const OhmyuiTime(8, 30),
  max: const OhmyuiTime(18, 0),
  initialTime: const OhmyuiTime(9, 0),
  minuteStep: 15,
  value: time,
  onChanged: changeTime,
);
```

:::

An empty field opens the columns on the current time. `defaultTime`, or `initialTime` in Flutter, opens them on another one.

## 12 or 24 hours

The clock follows the [language](/guides/languages): 12 hours in English, 24 in Italian. In Flutter a phone set to 24 hours comes first. `hourCycle` sets it for everyone, and `showSeconds` adds the seconds.

<Example :html="examples.clock" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-time-picker label="Departure" [hourCycle]="24" [(value)]="departure" />
<ohmyui-time-picker
  label="Lap"
  [hourCycle]="24"
  [showSeconds]="true"
  [(value)]="lap"
/>
```

```tsx [React]
<OhmyuiTimePicker label="Departure" hourCycle={24} defaultValue="18:05" />
<OhmyuiTimePicker label="Lap" hourCycle={24} showSeconds defaultValue="00:04:32" />
```

```dart [Flutter]
OhmyuiTimePicker(
  label: 'Departure',
  hourCycle: .h24,
  value: departure,
  onChanged: changeDeparture,
);
OhmyuiTimePicker(
  label: 'Lap',
  hourCycle: .h24,
  showSeconds: true,
  value: lap,
  onChanged: changeLap,
);
```

:::

## Keyboard

| Key                | What it does                                      |
| ------------------ | ------------------------------------------------- |
| Enter              | Reads the typed time, or closes the columns       |
| Alt + Down         | Opens the columns                                 |
| Up, Down           | Change the value of a column                      |
| Left, Right        | Move to the other columns                         |
| Home, End          | Go to the first or last value                     |
| Page Up, Page Down | Move by five                                      |
| Escape             | Closes the columns, and brings the last time back |

## Options

<!--@include: ../.vitepress/generated/time-picker.md-->
