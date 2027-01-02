---
description: Filter of OhMyUI! for Angular, React and Flutter, a search field, selects and chips that filter a list and give one state.
components: [Filter]
---

<script setup>
import examples from '../.vitepress/generated/filter.json';
</script>

# Filter

The bar above a list: a search field, selects and groups of chips, with a button that clears them. It keeps what the user chooses, and gives your application one state to load the list with.

<Example :html="examples.basic" />

::: code-group

```ts [Angular]
import { Component } from '@angular/core';
import {
  FilterComponent,
  type FilterChipConfig,
  type FilterSelectConfig,
  type FilterState,
} from '@ohmyopensource/ohmyui-angular';

@Component({
  selector: 'app-course-filter',
  imports: [FilterComponent],
  template: `
    <ohmyui-filter
      searchPlaceholder="Name of the course"
      [selects]="selects"
      [chips]="chips"
      (filterChange)="load($event)"
    />
  `,
})
export class CourseFilterComponent {
  readonly selects: FilterSelectConfig[] = [
    {
      key: 'year',
      label: 'Year',
      options: [
        { label: 'First', value: 1 },
        { label: 'Second', value: 2 },
        { label: 'Third', value: 3 },
      ],
    },
  ];
  readonly chips: FilterChipConfig[] = [
    {
      key: 'place',
      label: 'Place',
      multiple: true,
      options: [
        { label: 'Online', value: 'online' },
        { label: 'In class', value: 'class' },
      ],
    },
  ];

  load(state: FilterState): void {
    console.log(state);
  }
}
```

```tsx [React]
<OhmyuiFilter
  searchPlaceholder="Name of the course"
  selects={[
    {
      key: 'year',
      label: 'Year',
      options: [
        { label: 'First', value: 1 },
        { label: 'Second', value: 2 },
        { label: 'Third', value: 3 },
      ],
    },
  ]}
  chips={[
    {
      key: 'place',
      label: 'Place',
      multiple: true,
      options: [
        { label: 'Online', value: 'online' },
        { label: 'In class', value: 'class' },
      ],
    },
  ]}
  initialState={{ search: 'algebra', chips: { place: ['online'] } }}
  onFilterChange={load}
/>
```

```dart [Flutter]
OhmyuiFilter(
  searchPlaceholder: 'Name of the course',
  selects: const <OhmyuiFilterSelect>[
    OhmyuiFilterSelect(
      key: 'year',
      label: 'Year',
      options: <OhmyuiFilterOption>[
        OhmyuiFilterOption(value: 1, label: 'First'),
        OhmyuiFilterOption(value: 2, label: 'Second'),
        OhmyuiFilterOption(value: 3, label: 'Third'),
      ],
    ),
  ],
  chips: const <OhmyuiFilterChips>[
    OhmyuiFilterChips(
      key: 'place',
      label: 'Place',
      multiple: true,
      options: <OhmyuiFilterOption>[
        OhmyuiFilterOption(value: 'online', label: 'Online'),
        OhmyuiFilterOption(value: 'class', label: 'In class'),
      ],
    ),
  ],
  onChanged: load,
);
```

:::

## The state

The state has the text of the search, a value for each select and a list for each group of chips, under the keys that you chose. For the picture above:

```json
{
  "search": "algebra",
  "selects": { "year": null },
  "chips": { "place": ["online"] }
}
```

A select without a choice is `null`. To start from a state, such as the one in the address of the page, pass it as `initialState`.

## At every change

The state arrives when the user presses Search or Enter. With `live` it arrives at every change, without a search button: good for a list that is already in the page. The text of the search waits for a short pause, `searchDebounce`.

<Example :html="examples.live" />

::: code-group

```html [Angular]
<ohmyui-filter [live]="true" [chips]="chips" (filterChange)="load($event)" />
```

```tsx [React]
<OhmyuiFilter
  live
  chips={[
    {
      key: 'state',
      label: 'State',
      options: [
        { label: 'Open', value: 'open' },
        { label: 'Closed', value: 'closed' },
      ],
    },
  ]}
  onFilterChange={load}
/>
```

```dart [Flutter]
OhmyuiFilter(live: true, chips: chips, onChanged: load);
```

:::

When a page has more than one filter, give each one its name with `ariaLabel`, or `semanticLabel` in Flutter.

## Options

<!--@include: ../.vitepress/generated/filter.md-->
