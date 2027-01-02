---
description: DataTable of OhMyUI! for Angular, React and Flutter, a table with a search, filters, sorted columns and pages.
components: [DataTable]
---

<script setup>
import examples from '../.vitepress/generated/data-table.json';
</script>

# DataTable

A [Table](./table) with a search, filters and pages. Give it all the rows: it finds, sorts and divides them by itself.

<Example :html="examples.basic" layout="full" />

::: code-group

```ts [Angular]
import { Component } from '@angular/core';
import {
  DataTableComponent,
  type FilterSelectConfig,
  type TableColumn,
} from '@ohmyopensource/ohmyui-angular';

interface Exam {
  id: number;
  name: string;
  credits: number;
  status: string;
}

@Component({
  selector: 'app-exams',
  imports: [DataTableComponent],
  template: `
    <ohmyui-data-table
      caption="Exams"
      [columns]="columns"
      [rows]="exams"
      [selects]="selects"
      [pageSize]="5"
      [pageSizeOptions]="[5, 10]"
    />
  `,
})
export class ExamsComponent {
  readonly columns: TableColumn<Exam>[] = [
    { key: 'name', label: 'Exam', sortable: true },
    { key: 'status', label: 'Status' },
    { key: 'credits', label: 'Credits', sortable: true, align: 'end' },
  ];
  readonly selects: FilterSelectConfig[] = [
    {
      key: 'status',
      label: 'Status',
      options: [
        { label: 'Open', value: 'Open' },
        { label: 'Full', value: 'Full' },
      ],
    },
  ];
  readonly exams: Exam[] = [
    { id: 1, name: 'Algorithms', credits: 9, status: 'Open' },
    { id: 2, name: 'Databases', credits: 6, status: 'Full' },
  ];
}
```

```tsx [React]
<OhmyuiDataTable
  caption="Exams"
  columns={[
    { key: 'name', label: 'Exam', sortable: true },
    { key: 'status', label: 'Status' },
    { key: 'credits', label: 'Credits', sortable: true, align: 'end' },
  ]}
  rows={exams}
  selects={[
    {
      key: 'status',
      label: 'Status',
      options: [
        { label: 'Open', value: 'Open' },
        { label: 'Full', value: 'Full' },
      ],
    },
  ]}
  defaultPageSize={5}
  pageSizeOptions={[5, 10]}
/>
```

```dart [Flutter]
OhmyuiDataTable<Exam>(
  caption: 'Exams',
  columns: <OhmyuiTableColumn<Exam>>[
    OhmyuiTableColumn<Exam>(
      id: 'name',
      label: 'Exam',
      value: (Exam exam) => exam.name,
      sortable: true,
    ),
    OhmyuiTableColumn<Exam>(
      id: 'status',
      label: 'Status',
      value: (Exam exam) => exam.status,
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
  selects: const <OhmyuiFilterSelect>[
    OhmyuiFilterSelect(
      key: 'status',
      label: 'Status',
      options: <OhmyuiFilterOption>[
        OhmyuiFilterOption(value: 'Open', label: 'Open'),
        OhmyuiFilterOption(value: 'Full', label: 'Full'),
      ],
    ),
  ],
  pageSize: 5,
  pageSizeOptions: const <int>[5, 10],
);
```

:::

The columns, the cells of your own, the selection and the cards on small screens are the ones of [Table](./table). The selection stays when the user changes page or filters.

## Filters

`selects` and `chips` are the ones of [Filter](./filter). On the web their `key` is a property of the rows, also one without a column. In Flutter it is the `id` of a column, and for anything else `filterValue` gives the value of a row.

The search looks in all the columns. Choose where with `searchKeys`, or in Flutter with `searchText`, which gives the text of a row. Without a search, set `searchable` to false.

When no row passes the filters the table says so, and suggests other words or fewer filters. Without any row it shows the message that you choose, as in [Table](./table#loading-and-empty).

## When there are too many rows

DataTable needs all the rows in the browser or in the app. A few thousand are fine. When the server finds, sorts and divides them, put together a [Filter](./filter), a [Table](./table#rows-sorted-by-a-server) with `manualSort` and a [Pagination](./pagination), and load one page at a time.

## Options

<!--@include: ../.vitepress/generated/data-table.md-->
