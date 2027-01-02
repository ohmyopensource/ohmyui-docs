---
description: RadioGroup of OhMyUI! for Angular, React and Flutter, a choice of one option, plain or as cards.
components: [RadioGroup]
---

<script setup>
import examples from '../.vitepress/generated/radio-group.json';
</script>

# RadioGroup

One choice among a few options, all in view. With more than six or seven, a [Select](./select) takes less space. For two or three short ones, such as the view of a page, use a [ToggleGroup](./toggle-group).

<Example :html="examples.basic" layout="stack" />

::: code-group

```ts [Angular]
import { Component } from '@angular/core';
import {
  RadioGroupComponent,
  type RadioOption,
} from '@ohmyopensource/ohmyui-angular';

@Component({
  selector: 'app-attendance',
  imports: [RadioGroupComponent],
  template: `
    <ohmyui-radio-group
      label="Attendance"
      [options]="options"
      [(value)]="attendance"
    />
  `,
})
export class AttendanceComponent {
  readonly options: RadioOption[] = [
    { label: 'Full time', value: 'full' },
    { label: 'Part time', value: 'part' },
    { label: 'Online', value: 'online', disabled: true },
  ];
  attendance = 'full';
}
```

```tsx [React]
<OhmyuiRadioGroup
  label="Attendance"
  options={[
    { label: 'Full time', value: 'full' },
    { label: 'Part time', value: 'part' },
    { label: 'Online', value: 'online', disabled: true },
  ]}
  defaultValue="full"
  onValueChange={setAttendance}
/>
```

```dart [Flutter]
OhmyuiRadioGroup<Attendance>(
  label: 'Attendance',
  options: const <OhmyuiRadioOption<Attendance>>[
    OhmyuiRadioOption<Attendance>(value: .full, label: 'Full time'),
    OhmyuiRadioOption<Attendance>(value: .part, label: 'Part time'),
    OhmyuiRadioOption<Attendance>(
      value: .online,
      label: 'Online',
      disabled: true,
    ),
  ],
  value: attendance,
  onChanged: (Attendance value) => setState(() => attendance = value),
);
```

:::

The value keeps its type: a text or a number on the web, any type in Flutter, such as an enum. Without a choice it is `null`.

## Cards

With `appearance` as `card` every option is a box to press, good for options with a description.

<Example :html="examples.cards" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-radio-group
  label="Plan"
  appearance="card"
  [options]="plans"
  [(value)]="plan"
/>
```

```tsx [React]
<OhmyuiRadioGroup
  label="Plan"
  appearance="card"
  options={[
    { label: 'Free', value: 'free', description: 'One course at a time' },
    { label: 'Student', value: 'student', description: 'Every course' },
  ]}
  defaultValue="student"
/>
```

```dart [Flutter]
OhmyuiRadioGroup<Plan>(
  label: 'Plan',
  appearance: .card,
  options: plans,
  value: plan,
  onChanged: changePlan,
);
```

:::

## Side by side

<Example :html="examples.horizontal" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-radio-group
  label="Reminder"
  orientation="horizontal"
  hint="Before the exam"
  [options]="reminders"
  [(value)]="reminder"
/>
```

```tsx [React]
<OhmyuiRadioGroup
  label="Reminder"
  orientation="horizontal"
  hint="Before the exam"
  options={[
    { label: '1 day', value: 1 },
    { label: '3 days', value: 3 },
    { label: '7 days', value: 7 },
  ]}
  defaultValue={3}
/>
```

```dart [Flutter]
OhmyuiRadioGroup<int>(
  label: 'Reminder',
  orientation: .horizontal,
  hint: 'Before the exam',
  options: reminders,
  value: reminder,
  onChanged: changeReminder,
);
```

:::

## Keyboard

Tab reaches the chosen option, and the arrows move the choice to the others.

## Options

<!--@include: ../.vitepress/generated/radio-group.md-->
