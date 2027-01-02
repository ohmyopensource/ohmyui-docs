---
description: Combobox of OhMyUI! for Angular, React and Flutter, a text field that suggests options, also from a server or with a text of the user.
components: [Combobox]
---

<script setup>
import examples from '../.vitepress/generated/combobox.json';
</script>

# Combobox

A text field that filters a list while the user types: cities, people, products. For a short list that the user reads, use a [Select](./select).

<Example :html="examples.basic" layout="stack" />

::: code-group

```ts [Angular]
import { Component } from '@angular/core';
import {
  ComboboxComponent,
  type ComboboxOption,
} from '@ohmyopensource/ohmyui-angular';

@Component({
  selector: 'app-city',
  imports: [ComboboxComponent],
  template: `
    <ohmyui-combobox
      label="City"
      placeholder="Write a name"
      [clearable]="true"
      [options]="cities"
      [(value)]="city"
    />
  `,
})
export class CityComponent {
  readonly cities: ComboboxOption[] = [
    { label: 'Bologna', value: 'bologna' },
    { label: 'Campobasso', value: 'campobasso' },
    { label: 'Roma', value: 'roma' },
    { label: 'Termoli', value: 'termoli' },
  ];
  city = 'termoli';
}
```

```tsx [React]
<OhmyuiCombobox
  label="City"
  placeholder="Write a name"
  clearable
  options={[
    { label: 'Bologna', value: 'bologna' },
    { label: 'Campobasso', value: 'campobasso' },
    { label: 'Roma', value: 'roma' },
    { label: 'Termoli', value: 'termoli' },
  ]}
  defaultValue="termoli"
  onValueChange={setCity}
/>
```

```dart [Flutter]
OhmyuiCombobox<String>(
  label: 'City',
  placeholder: 'Write a name',
  clearable: true,
  options: const <OhmyuiComboboxOption<String>>[
    OhmyuiComboboxOption<String>(value: 'bologna', label: 'Bologna'),
    OhmyuiComboboxOption<String>(value: 'campobasso', label: 'Campobasso'),
    OhmyuiComboboxOption<String>(value: 'roma', label: 'Roma'),
    OhmyuiComboboxOption<String>(value: 'termoli', label: 'Termoli'),
  ],
  value: city,
  onChanged: (String? value) => setState(() => city = value),
);
```

:::

The value is the one of the chosen option, not the text of the field. When the user leaves the field with a text that is not an option, the last choice comes back. As in a Select, the options can have a `group` and a `description`.

## A text of the user

`allowCustom` accepts a text that is not in the list, such as the name of a new category. In Flutter `createValue` turns that text into a value.

<Example :html="examples.custom" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-combobox
  label="Category"
  hint="Choose one, or write a new one"
  [allowCustom]="true"
  [options]="categories"
  [(value)]="category"
/>
```

```tsx [React]
<OhmyuiCombobox
  label="Category"
  hint="Choose one, or write a new one"
  allowCustom
  options={[
    { label: 'Lessons', value: 'Lessons' },
    { label: 'Exams', value: 'Exams' },
  ]}
  defaultValue="Workshops"
/>
```

```dart [Flutter]
OhmyuiCombobox<String>(
  label: 'Category',
  hint: 'Choose one, or write a new one',
  createValue: (String text) => text,
  options: categories,
  value: category,
  onChanged: (String? value) => setState(() => category = value),
);
```

:::

## Options from a server

With `filter` as `none` the list shows the options as they arrive. The field tells the typed text after a short pause, and the application loads the options.

::: code-group

```ts [Angular]
import { Component, signal } from '@angular/core';
import {
  ComboboxComponent,
  type ComboboxOption,
} from '@ohmyopensource/ohmyui-angular';

@Component({
  selector: 'app-professor',
  imports: [ComboboxComponent],
  template: `
    <ohmyui-combobox
      label="Professor"
      filter="none"
      [options]="options()"
      [loading]="loading()"
      (searchChange)="search($event)"
    />
  `,
})
export class ProfessorComponent {
  readonly options = signal<ComboboxOption[]>([]);
  readonly loading = signal(false);
  private last = '';

  async search(text: string): Promise<void> {
    this.last = text;
    this.loading.set(true);
    const response = await fetch(
      `/api/professors?name=${encodeURIComponent(text)}`,
    );
    const found = await response.json();
    // The answer to an older search can come later.
    if (text !== this.last) return;
    this.options.set(found);
    this.loading.set(false);
  }
}
```

```tsx [React]
import { useRef, useState } from 'react';
import {
  OhmyuiCombobox,
  type OhmyuiComboboxOption,
} from '@ohmyopensource/ohmyui-react';

export function ProfessorField() {
  const [options, setOptions] = useState<OhmyuiComboboxOption[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const last = useRef('');

  const search = async (text: string) => {
    last.current = text;
    setIsLoading(true);
    const response = await fetch(
      `/api/professors?name=${encodeURIComponent(text)}`,
    );
    const found = await response.json();
    // The answer to an older search can come later.
    if (text !== last.current) return;
    setOptions(found);
    setIsLoading(false);
  };

  return (
    <OhmyuiCombobox
      label="Professor"
      filter="none"
      options={options}
      loading={isLoading}
      onSearchChange={search}
    />
  );
}
```

```dart [Flutter]
class _ProfessorFieldState extends State<ProfessorField> {
  List<OhmyuiComboboxOption<Professor>> options =
      const <OhmyuiComboboxOption<Professor>>[];
  Professor? professor;
  bool isLoading = false;
  String last = '';

  Future<void> search(String text) async {
    last = text;
    setState(() => isLoading = true);
    final List<Professor> found = await api.findProfessors(text);
    // The answer to an older search can come later.
    if (!mounted || text != last) return;
    setState(() {
      options = <OhmyuiComboboxOption<Professor>>[
        for (final Professor professor in found)
          OhmyuiComboboxOption<Professor>(
            value: professor,
            label: professor.name,
          ),
      ];
      isLoading = false;
    });
  }

  @override
  Widget build(BuildContext context) => OhmyuiCombobox<Professor>(
    label: 'Professor',
    filter: .none,
    options: options,
    loading: isLoading,
    value: professor,
    onChanged: (Professor? value) => setState(() => professor = value),
    onSearchChanged: search,
  );
}
```

:::

`debounce` changes the pause, which is `searchDebounce` in Flutter. `minLength` keeps the list closed until enough letters are there.

## Keyboard

| Key            | What it does                                                     |
| -------------- | ---------------------------------------------------------------- |
| Up, Down       | Opens the list, and moves through the options                    |
| Alt + Up, Down | Closes or opens the list without moving                          |
| Enter          | Chooses the option                                               |
| Escape         | Closes the list, then brings the choice back, then takes it away |

## Options

<!--@include: ../.vitepress/generated/combobox.md-->
