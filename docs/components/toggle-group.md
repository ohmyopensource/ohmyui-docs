---
description: ToggleGroup of OhMyUI! for Angular, React and Flutter, joined buttons that choose one option or turn more on and off.
components: [ToggleGroup]
---

<script setup>
import examples from '../.vitepress/generated/toggle-group.json';
</script>

# ToggleGroup

Joined buttons for a choice that shows its effect at once: the view of a list, the period of a chart, the style of a text. To move between pages of content, use [Tabs](./tabs).

<Example :html="examples.basic" />

::: code-group

```ts [Angular]
import { Component } from '@angular/core';
import {
  ToggleGroupComponent,
  type ToggleGroupOption,
} from '@ohmyopensource/ohmyui-angular';

@Component({
  selector: 'app-period',
  imports: [ToggleGroupComponent],
  template: `
    <ohmyui-toggle-group
      ariaLabel="Period"
      [options]="options"
      [(value)]="period"
    />
  `,
})
export class PeriodComponent {
  readonly options: ToggleGroupOption[] = [
    { label: 'Day', value: 'day' },
    { label: 'Week', value: 'week' },
    { label: 'Month', value: 'month' },
  ];
  period = 'week';
}
```

```tsx [React]
<OhmyuiToggleGroup
  ariaLabel="Period"
  options={[
    { label: 'Day', value: 'day' },
    { label: 'Week', value: 'week' },
    { label: 'Month', value: 'month' },
  ]}
  defaultValue="week"
  onValueChange={setPeriod}
/>
```

```dart [Flutter]
OhmyuiToggleGroup<Period>(
  semanticLabel: 'Period',
  options: const <OhmyuiToggleOption<Period>>[
    OhmyuiToggleOption<Period>(value: .day, label: 'Day'),
    OhmyuiToggleOption<Period>(value: .week, label: 'Week'),
    OhmyuiToggleOption<Period>(value: .month, label: 'Month'),
  ],
  value: period,
  onChanged: (Period value) => setState(() => period = value),
);
```

:::

The group needs a name: `label` shows it above the options, `ariaLabel` gives it only to screen readers.

## More than one

With `multiple` each option is on or off, and the value is the list of the ones that are on. In Flutter it is a constructor of its own, `OhmyuiToggleGroup.multiple`, which takes `values`.

<Example :html="examples.multiple" />

::: code-group

```html [Angular]
<ohmyui-toggle-group
  ariaLabel="Style of the text"
  [options]="styles"
  [multiple]="true"
  [iconOnly]="true"
  [(value)]="active"
/>
```

```tsx [React]
<OhmyuiToggleGroup
  ariaLabel="Style of the text"
  options={[
    { label: 'Bold', value: 'bold', icon: <Bold /> },
    { label: 'Italic', value: 'italic', icon: <Italic /> },
    { label: 'Underline', value: 'underline', icon: <Underline /> },
  ]}
  multiple
  iconOnly
  defaultValue={['bold', 'italic']}
/>
```

```dart [Flutter]
OhmyuiToggleGroup<TextFormat>.multiple(
  semanticLabel: 'Style of the text',
  options: formats,
  iconOnly: true,
  values: active,
  onChanged: (List<TextFormat> values) => setState(() => active = values),
);
```

:::

With `iconOnly` the labels do not show, but screen readers still read them.

## Appearances

`filled` puts the options on a track, `outline` inside a border, `ghost` leaves them apart.

<Example :html="examples.appearances" />

::: code-group

```html [Angular]
<ohmyui-toggle-group ariaLabel="View" [options]="views" [(value)]="view" />
<ohmyui-toggle-group
  ariaLabel="View"
  appearance="outline"
  [options]="views"
  [(value)]="view"
/>
<ohmyui-toggle-group
  ariaLabel="View"
  appearance="ghost"
  [options]="views"
  [(value)]="view"
/>
```

```tsx [React]
<OhmyuiToggleGroup
  ariaLabel="View"
  options={[
    { label: 'List', value: 'list' },
    { label: 'Grid', value: 'grid' },
  ]}
  defaultValue="list"
/>
<OhmyuiToggleGroup
  ariaLabel="View"
  appearance="outline"
  options={[
    { label: 'List', value: 'list' },
    { label: 'Grid', value: 'grid' },
  ]}
  defaultValue="list"
/>
<OhmyuiToggleGroup
  ariaLabel="View"
  appearance="ghost"
  options={[
    { label: 'List', value: 'list' },
    { label: 'Grid', value: 'grid' },
  ]}
  defaultValue="list"
/>
```

```dart [Flutter]
OhmyuiToggleGroup<View>(
  semanticLabel: 'View',
  options: views,
  value: view,
  onChanged: changeView,
);
OhmyuiToggleGroup<View>(
  semanticLabel: 'View',
  appearance: .outline,
  options: views,
  value: view,
  onChanged: changeView,
);
OhmyuiToggleGroup<View>(
  semanticLabel: 'View',
  appearance: .ghost,
  options: views,
  value: view,
  onChanged: changeView,
);
```

:::

With `fullWidth` the options share the width of the container in equal parts.

## Options

<!--@include: ../.vitepress/generated/toggle-group.md-->
