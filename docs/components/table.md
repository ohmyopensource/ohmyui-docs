---
description: Table of OhMyUI! for Angular, React and Flutter, with sorted columns, rows to select, cells of your own and cards on small screens.
components: [Table, TableCell]
---

<script setup>
import examples from '../.vitepress/generated/table.json';
</script>

# Table

Rows to compare, with columns that sort them. For a table with a search, filters and pages there is [DataTable](./data-table).

<Example :html="examples.basic" layout="full" />

::: code-group

```ts [Angular]
import { Component } from '@angular/core';
import {
  TableComponent,
  type TableColumn,
  type TableSort,
} from '@ohmyopensource/ohmyui-angular';

interface Exam {
  id: number;
  name: string;
  professor: string;
  credits: number;
}

@Component({
  selector: 'app-exams',
  imports: [TableComponent],
  template: `
    <ohmyui-table
      caption="Exams"
      [columns]="columns"
      [rows]="exams"
      [(sort)]="sort"
    />
  `,
})
export class ExamsComponent {
  readonly columns: TableColumn<Exam>[] = [
    { key: 'name', label: 'Exam', sortable: true },
    { key: 'professor', label: 'Professor' },
    { key: 'credits', label: 'Credits', sortable: true, align: 'end' },
  ];
  readonly exams: Exam[] = [
    { id: 1, name: 'Algorithms', professor: 'Anna Ricci', credits: 9 },
    { id: 2, name: 'Databases', professor: 'Marco Conti', credits: 6 },
  ];
  sort: TableSort | null = { key: 'name', direction: 'asc' };
}
```

```tsx [React]
<OhmyuiTable
  caption="Exams"
  columns={[
    { key: 'name', label: 'Exam', sortable: true },
    { key: 'professor', label: 'Professor' },
    { key: 'credits', label: 'Credits', sortable: true, align: 'end' },
  ]}
  rows={exams}
  defaultSort={{ key: 'name', direction: 'asc' }}
/>
```

```dart [Flutter]
OhmyuiTable<Exam>(
  caption: 'Exams',
  columns: <OhmyuiTableColumn<Exam>>[
    OhmyuiTableColumn<Exam>(
      id: 'name',
      label: 'Exam',
      value: (Exam exam) => exam.name,
      sortable: true,
    ),
    OhmyuiTableColumn<Exam>(
      id: 'professor',
      label: 'Professor',
      value: (Exam exam) => exam.professor,
    ),
    OhmyuiTableColumn<Exam>(
      id: 'credits',
      label: 'Credits',
      value: (Exam exam) => exam.credits,
      sortable: true,
      align: .end,
    ),
  ],
  rows: exams,
  sort: sort,
  onSortChanged: (OhmyuiTableSort? next) => setState(() => sort = next),
);
```

:::

On the web the `key` of a column is the property of the rows that it shows, and `id` is the one that tells a row from another: `rowKey` changes it. In Flutter each column takes its `value` from the row.

Put the numbers at the `end`, so that their digits line up. To write a value in another way, such as a date, use `format`, or `text` in Flutter.

## Cells of your own

A cell can hold a badge, a link or a button. In Angular it is a template with the key of its column, in React the `render` of the column, in Flutter its `builder`.

<Example :html="examples.cells" layout="full" />

::: code-group

```html [Angular]
<ohmyui-table caption="Exams" [columns]="columns" [rows]="exams">
  <ng-template ohmyuiTableCell="status" let-status="value">
    <ohmyui-badge
      [label]="status"
      [variant]="status === 'Open' ? 'success' : 'neutral'"
    />
  </ng-template>
  <ng-template ohmyuiTableCell="enroll" let-exam>
    <ohmyui-button
      label="Enroll"
      size="xs"
      variant="outline"
      [ariaLabel]="'Enroll in ' + exam.name"
      (clicked)="enroll(exam)"
    />
  </ng-template>
</ohmyui-table>
```

```tsx [React]
<OhmyuiTable
  caption="Exams"
  columns={[
    { key: 'name', label: 'Exam' },
    {
      key: 'status',
      label: 'Status',
      render: (status) => (
        <OhmyuiBadge
          label={String(status)}
          variant={status === 'Open' ? 'success' : 'neutral'}
        />
      ),
    },
    {
      key: 'enroll',
      label: 'Enroll',
      labelHidden: true,
      align: 'end',
      render: (_, exam) => (
        <OhmyuiButton
          label="Enroll"
          size="xs"
          variant="outline"
          ariaLabel={`Enroll in ${exam.name}`}
          onClicked={() => enroll(exam)}
        />
      ),
    },
  ]}
  rows={exams}
/>
```

```dart [Flutter]
OhmyuiTable<Exam>(
  caption: 'Exams',
  columns: <OhmyuiTableColumn<Exam>>[
    OhmyuiTableColumn<Exam>(
      id: 'name',
      label: 'Exam',
      value: (Exam exam) => exam.name,
    ),
    OhmyuiTableColumn<Exam>(
      id: 'status',
      label: 'Status',
      builder: (BuildContext context, Exam exam) => OhmyuiBadge(
        label: exam.status,
        variant: exam.status == 'Open' ? .success : .neutral,
      ),
    ),
    OhmyuiTableColumn<Exam>(
      id: 'enroll',
      label: 'Enroll',
      labelHidden: true,
      align: .end,
      builder: (BuildContext context, Exam exam) => OhmyuiButton(
        label: 'Enroll',
        size: .xs,
        variant: .outline,
        semanticLabel: 'Enroll in ${exam.name}',
        onPressed: () => enroll(exam),
      ),
    ),
  ],
  rows: exams,
);
```

:::

A column of buttons has a `label` too, which `labelHidden` keeps for screen readers. Give each button a name that says its row.

## Selection

A checkbox in each row, and one in the header for all of them. The selection is a list of keys.

<Example :html="examples.selection" layout="full" />

::: code-group

```html [Angular]
<ohmyui-table
  caption="Exams"
  [columns]="columns"
  [rows]="exams"
  [selectable]="true"
  [(selection)]="chosen"
/>
```

```tsx [React]
<OhmyuiTable
  caption="Exams"
  columns={[
    { key: 'name', label: 'Exam' },
    { key: 'professor', label: 'Professor' },
  ]}
  rows={exams}
  selectable
  defaultSelection={[2, 3]}
  onSelectionChange={setChosen}
/>
```

```dart [Flutter]
OhmyuiTable<Exam>(
  caption: 'Exams',
  columns: columns,
  rows: exams,
  rowKey: (Exam exam) => exam.id,
  selection: chosen,
  onSelectionChanged: (Set<Object> keys) => setState(() => chosen = keys),
);
```

:::

## Loading and empty

While the rows arrive, `loading` shows shimmering ones. Without rows there is a message: change it with `emptyTitle` and `emptyDescription`, and add a button with `emptyActions` in React, or with `ohmyuiTableEmptyActions` on an element in Angular. In Flutter `empty` takes an [EmptyState](./empty-state).

## Small screens

When the table is narrower than 640 pixels each row becomes a card, with the name of each value next to it. `stackBelow` is that width, and zero keeps the table as it is. For many rows, `maxHeight` makes them scroll under the headers.

## Rows sorted by a server

With `manualSort` the table does not move the rows. It tells which column the user chose, and the application loads them in that order. Put a [Filter](./filter) above and a [Pagination](./pagination) below for the rest.

## Options

<!--@include: ../.vitepress/generated/table.md-->
