---
description: Select of OhMyUI! for Angular, React and Flutter, a field with a list of options, with groups, a search and more than one choice.
components: [Select]
---

<script setup>
import examples from '../.vitepress/generated/select.json';
</script>

# Select

A choice from a list that opens on request. For a few options that fit in the page, a [RadioGroup](./radio-group) shows them all at once. When the user already knows what to write, such as a city, use a [Combobox](./combobox).

<Example :html="examples.basic" layout="stack" />

::: code-group

```ts [Angular]
import { Component } from '@angular/core';
import {
  SelectComponent,
  type SelectOption,
} from '@ohmyopensource/ohmyui-angular';

@Component({
  selector: 'app-course',
  imports: [SelectComponent],
  template: `
    <ohmyui-select
      label="Course"
      placeholder="Choose a course"
      hint="You can change it until October"
      [options]="courses"
      [(value)]="course"
    />
  `,
})
export class CourseComponent {
  readonly courses: SelectOption[] = [
    { label: 'Algebra', value: 'algebra' },
    { label: 'Physics', value: 'physics' },
    { label: 'Programming', value: 'programming' },
    { label: 'Statistics', value: 'statistics', disabled: true },
  ];
  course = 'physics';
}
```

```tsx [React]
<OhmyuiSelect
  label="Course"
  placeholder="Choose a course"
  hint="You can change it until October"
  options={[
    { label: 'Algebra', value: 'algebra' },
    { label: 'Physics', value: 'physics' },
    { label: 'Programming', value: 'programming' },
    { label: 'Statistics', value: 'statistics', disabled: true },
  ]}
  defaultValue="physics"
  onValueChange={setCourse}
/>
```

```dart [Flutter]
OhmyuiSelect<String>(
  label: 'Course',
  placeholder: 'Choose a course',
  hint: 'You can change it until October',
  options: const <OhmyuiSelectOption<String>>[
    OhmyuiSelectOption<String>(value: 'algebra', label: 'Algebra'),
    OhmyuiSelectOption<String>(value: 'physics', label: 'Physics'),
    OhmyuiSelectOption<String>(value: 'programming', label: 'Programming'),
    OhmyuiSelectOption<String>(
      value: 'statistics',
      label: 'Statistics',
      disabled: true,
    ),
  ],
  value: course,
  onChanged: (String? value) => setState(() => course = value),
);
```

:::

The value keeps its type, and is `null` when nothing is chosen. With `clearable` a button takes the choice away.

## More than one

With `multiple` the list stays open while the user chooses, and the value is a list. In Flutter it is a constructor of its own, `OhmyuiSelect.multiple`, which takes `values`.

<Example :html="examples.multiple" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-select
  label="Courses"
  [options]="courses"
  [multiple]="true"
  [clearable]="true"
  [(value)]="chosen"
/>
```

```tsx [React]
<OhmyuiSelect
  label="Courses"
  options={[
    { label: 'Algebra', value: 'algebra' },
    { label: 'Physics', value: 'physics' },
    { label: 'Programming', value: 'programming' },
  ]}
  multiple
  clearable
  defaultValue={['algebra', 'physics']}
/>
```

```dart [Flutter]
OhmyuiSelect<String>.multiple(
  label: 'Courses',
  options: courses,
  clearable: true,
  values: chosen,
  onChanged: (List<String> values) => setState(() => chosen = values),
);
```

:::

## Long lists

`searchable` adds a search field to the list, which ignores case and accents: "cantu" finds Cantù. Options with the same `group` go together under its name, and `description` adds a second line.

::: code-group

```html [Angular]
<ohmyui-select
  label="Room"
  [searchable]="true"
  [options]="[
    { label: 'Room 1', value: 1, group: 'Main building' },
    { label: 'Room 2', value: 2, group: 'Main building' },
    { label: 'Lab', value: 3, group: 'Library', description: '24 computers' },
  ]"
  [(value)]="room"
/>
```

```tsx [React]
<OhmyuiSelect
  label="Room"
  searchable
  options={[
    { label: 'Room 1', value: 1, group: 'Main building' },
    { label: 'Room 2', value: 2, group: 'Main building' },
    { label: 'Lab', value: 3, group: 'Library', description: '24 computers' },
  ]}
  onValueChange={setRoom}
/>
```

```dart [Flutter]
OhmyuiSelect<int>(
  label: 'Room',
  searchable: true,
  options: const <OhmyuiSelectOption<int>>[
    OhmyuiSelectOption<int>(value: 1, label: 'Room 1', group: 'Main building'),
    OhmyuiSelectOption<int>(value: 2, label: 'Room 2', group: 'Main building'),
    OhmyuiSelectOption<int>(
      value: 3,
      label: 'Lab',
      group: 'Library',
      description: '24 computers',
    ),
  ],
  value: room,
  onChanged: (int? value) => setState(() => room = value),
);
```

:::

## States

While the options arrive, `loading` shows a spinner and keeps the list closed.

<Example :html="examples.states" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-select label="Course" [loading]="true" />
<ohmyui-select
  label="Course"
  errorMessage="Choose a course to continue"
  [options]="courses"
  [required]="true"
/>
<ohmyui-select label="Course" [options]="courses" [disabled]="true" />
```

```tsx [React]
<OhmyuiSelect label="Course" loading />
<OhmyuiSelect label="Course" errorMessage="Choose a course to continue" required />
<OhmyuiSelect label="Course" disabled />
```

```dart [Flutter]
OhmyuiSelect<String>(
  label: 'Course',
  loading: true,
  options: const <OhmyuiSelectOption<String>>[],
  value: null,
  onChanged: changeCourse,
);
OhmyuiSelect<String>(
  label: 'Course',
  errorMessage: 'Choose a course to continue',
  required: true,
  options: courses,
  value: null,
  onChanged: changeCourse,
);
OhmyuiSelect<String>(
  label: 'Course',
  disabled: true,
  options: courses,
  value: null,
  onChanged: changeCourse,
);
```

:::

## Keyboard

| Key          | What it does                                                 |
| ------------ | ------------------------------------------------------------ |
| Enter, Space | Opens the list, and chooses the option                       |
| Up, Down     | Opens the list, and moves through the options                |
| Home, End    | Goes to the first or last option                             |
| Letters      | Goes to the option that starts with them, or starts a search |
| Escape       | Closes the list without a choice                             |

## Options

<!--@include: ../.vitepress/generated/select.md-->
