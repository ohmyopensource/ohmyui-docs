---
description: DescriptionList of OhMyUI! for Angular, React and Flutter, pairs of a term and its value, in a column or in a grid.
components: [DescriptionList, DescriptionValue]
---

<script setup>
import examples from '../.vitepress/generated/description-list.json';
</script>

# DescriptionList

Pairs of a term and its value, such as the details of a person or of an order. For the same values of many things use a [Table](./table).

<Example :html="examples.basic" layout="full" />

::: code-group

```ts [Angular]
import { Component } from '@angular/core';
import {
  DescriptionListComponent,
  type DescriptionItem,
} from '@ohmyopensource/ohmyui-angular';

@Component({
  selector: 'app-exam-details',
  imports: [DescriptionListComponent],
  template: `
    <ohmyui-description-list
      title="Algorithms"
      [framed]="true"
      [items]="items"
    />
  `,
})
export class ExamDetailsComponent {
  readonly items: DescriptionItem[] = [
    { term: 'Professor', value: 'Anna Ricci' },
    { term: 'Date', value: '19 October 2026' },
    { term: 'Books', value: ['Introduction to algorithms', 'Lecture notes'] },
    { term: 'Grade' },
  ];
}
```

```tsx [React]
<OhmyuiDescriptionList
  title="Algorithms"
  framed
  items={[
    { term: 'Professor', value: 'Anna Ricci' },
    { term: 'Date', value: '19 October 2026' },
    { term: 'Books', value: ['Introduction to algorithms', 'Lecture notes'] },
    { term: 'Grade' },
  ]}
/>
```

```dart [Flutter]
const OhmyuiDescriptionList(
  title: 'Algorithms',
  framed: true,
  items: <OhmyuiDescription>[
    OhmyuiDescription(term: 'Professor', value: 'Anna Ricci'),
    OhmyuiDescription(term: 'Date', value: '19 October 2026'),
    OhmyuiDescription(
      term: 'Books',
      values: <String>['Introduction to algorithms', 'Lecture notes'],
    ),
    OhmyuiDescription(term: 'Grade'),
  ],
);
```

:::

A term can have more than one value. One without a value shows a dash, which screen readers read as "Not provided": write something else in `emptyText`.

## Layout

With `inline` the value is next to its term, with `stacked` below it. `grid` puts the pairs in columns, and `span` makes one take more of them.

<Example :html="examples.grid" layout="full" />

::: code-group

```html [Angular]
<ohmyui-description-list layout="grid" [columns]="3" [items]="items" />
```

```tsx [React]
<OhmyuiDescriptionList
  layout="grid"
  columns={3}
  items={[
    { term: 'Room', value: 'B' },
    { term: 'Credits', value: 9 },
    { term: 'Language', value: 'English' },
    { term: 'Notes', value: 'Bring your student card.', span: 3 },
  ]}
/>
```

```dart [Flutter]
const OhmyuiDescriptionList(
  layout: .grid,
  columns: 3,
  items: <OhmyuiDescription>[
    OhmyuiDescription(term: 'Room', value: 'B'),
    OhmyuiDescription(term: 'Credits', value: '9'),
    OhmyuiDescription(term: 'Language', value: 'English'),
    OhmyuiDescription(
      term: 'Notes',
      value: 'Bring your student card.',
      span: 3,
    ),
  ],
);
```

:::

When there is no room the grid has fewer columns, and the values go below their terms.

## A value of your own

A value can be a badge or a link. In Angular give the pair a `key`, and write a template for it.

<Example :html="examples.value" layout="full" />

::: code-group

```html [Angular]
<ohmyui-description-list [items]="items">
  <ng-template ohmyuiDescriptionValue="status" let-status="value">
    <ohmyui-badge variant="success" [label]="status" />
  </ng-template>
</ohmyui-description-list>
```

```tsx [React]
<OhmyuiDescriptionList
  items={[
    { term: 'Exam', value: 'Algorithms' },
    {
      term: 'Status',
      content: <OhmyuiBadge variant="success" label="Enrolled" />,
    },
  ]}
/>
```

```dart [Flutter]
const OhmyuiDescriptionList(
  items: <OhmyuiDescription>[
    OhmyuiDescription(term: 'Exam', value: 'Algorithms'),
    OhmyuiDescription(
      term: 'Status',
      child: OhmyuiBadge(variant: .success, label: 'Enrolled'),
    ),
  ],
);
```

:::

Next to the title there is room for a button: `actions` in React and in Flutter, `ohmyuiDescriptionListActions` on an element in Angular.

## Options

<!--@include: ../.vitepress/generated/description-list.md-->
