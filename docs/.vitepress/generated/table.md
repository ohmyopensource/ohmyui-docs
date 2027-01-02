<PlatformTabs>
<template #angular>

**`TableComponent`**, `ohmyui-table`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `TableColumn<T>[]` | `[]` | Columns, in order. |
| `rows` | `T[]` | `[]` | Rows. |
| `rowKey` | `string \| ((row: T) => unknown)` | `id` | Property, or function, that gives the key of a row. |
| `rowLabel` | `string` | `''` | Key of the column that names each row for the checkboxes ("Select Ada"); the first column by default. |
| `caption` | `string` | `''` | Title shown above the table, which names it. |
| `ariaLabel` | `string` | `''` | Name of the table for screen readers, when there is no caption. |
| `sort` | `TableSort \| null` | `null` | Column and direction of the sort, or `null` for the given order. |
| `manualSort` | `boolean` | `false` | Whether the rows stay as given and only `sortChange` is emitted. |
| `selectable` | `boolean` | `false` | Whether each row has a checkbox. |
| `selection` | `unknown[]` | `[]` | Keys of the selected rows. |
| `loading` | `boolean` | `false` | Whether the rows are loading. |
| `loadingRows` | `number` | `5` | Rows that shimmer while loading. |
| `emptyTitle` | `string` | `''` | Title of the empty state. |
| `emptyDescription` | `string` | `''` | Text of the empty state. |
| `emptyIcon` | `LucideIconData \| null` | `LucideInbox.icon` | Icon of the empty state, or `null` for none. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the selected rows, of the sort icons and of the focus. |
| `size` | `sm` `md` `lg` | `md` | Density of the cells and size of the text. |
| `striped` | `boolean` | `false` | Whether every other row has a darker background. |
| `maxHeight` | `string` | `''` | CSS height after which the rows scroll under the headers. |
| `stackBelow` | `number` | `640` | Width in pixels below which rows become cards; 0 never. |
| `cellTemplates` | `readonly TableCellDirective[]` | `[]` | Templates of cells found by a component that wraps the table. |

| Output | Type | Description |
| --- | --- | --- |
| `sortChange` | `TableSort \| null` | Emitted with the new sort, or `null` when the sort is removed. |
| `selectionChange` | `unknown[]` | Emitted with the keys of the selected rows. |

**`TableCellDirective`**, `ng-template[ohmyuiTableCell]`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `ohmyuiTableCell` | `string` | Required | Key of the column. |

**`TableColumn`**: Column of a table.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `key` | `string` | Required | Property of the rows shown in the column, and id of the column. |
| `label` | `string` | Required | Text of the header. |
| `sortable` | `boolean` |  | Whether the header sorts the rows. |
| `align` | `start` `center` `end` |  | Alignment of the cells; `end` for numbers. |
| `width` | `string` |  | CSS width of the column. |
| `labelHidden` | `boolean` |  | Whether the header is read by screen readers only. |
| `format` | `(value: unknown, row: T) => string` |  | Text of a cell from its value. |
| `compare` | `(a: T, b: T) => number` |  | Order of two rows for the sort, as in `Array.prototype.sort`. |

**`TableSort`**: Column and direction of the sort of the rows.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `key` | `string` | Required | Key of the sorted column. |
| `direction` | `asc` `desc` | Required | Direction of the sort. |

</template>
<template #react>

**`OhmyuiTable`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `readonly OhmyuiTableColumn<T>[]` | `[]` | Columns, in order. |
| `rows` | `readonly T[]` | `[]` | Rows. |
| `rowKey` | `string \| ((row: T) => OhmyuiTableKey)` | `id` | Property, or function, that gives the key of a row. |
| `rowLabel` | `string` | `''` | Key of the column that names each row for the checkboxes ("Select Ada"); the first column by default. |
| `caption` | `string` | `''` | Title shown above the table, which names it. |
| `ariaLabel` | `string` | `''` | Name of the table for screen readers, when there is no caption. |
| `sort` | `OhmyuiTableSort \| null` |  | Column and direction of the sort, or `null` for the given order, set by the application together with `onSortChange`. Leave it out to let the table keep its sort. |
| `defaultSort` | `OhmyuiTableSort \| null` | `null` | Sort at the start when `sort` is left out. |
| `manualSort` | `boolean` | `false` | Whether the rows stay as given and only `onSortChange` is called. |
| `selectable` | `boolean` | `false` | Whether each row has a checkbox. |
| `selection` | `readonly OhmyuiTableKey[]` |  | Keys of the selected rows, set by the application together with `onSelectionChange`. Leave it out to let the table keep them. |
| `defaultSelection` | `readonly OhmyuiTableKey[]` | `[]` | Keys of the rows selected at the start when `selection` is left out. |
| `loading` | `boolean` | `false` | Whether the rows are loading. |
| `loadingRows` | `number` | `5` | Rows that shimmer while loading. |
| `emptyTitle` | `string` | `''` | Title of the empty state. |
| `emptyDescription` | `string` | `''` | Text of the empty state. |
| `emptyIcon` | `ReactNode` | `<Inbox />` | Icon of the empty state, an inbox by default, or `null` for none. |
| `emptyActions` | `ReactNode` |  | Actions of the empty state, such as a Button. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the selected rows, of the sort icons and of the focus. |
| `size` | `sm` `md` `lg` | `md` | Density of the cells and size of the text. |
| `striped` | `boolean` | `false` | Whether every other row has a darker background. |
| `maxHeight` | `string` | `''` | CSS height after which the rows scroll under the headers. |
| `stackBelow` | `number` | `640` | Width in pixels below which rows become cards; 0 never. |
| `ref` | `Ref<HTMLTableElement>` |  | Native table. |

| Callback | Type | Description |
| --- | --- | --- |
| `onSortChange` | `(sort: OhmyuiTableSort \| null) => void` | Called with the new sort, or `null` when the sort is removed. |
| `onSelectionChange` | `(keys: OhmyuiTableKey[]) => void` | Called with the keys of the selected rows when the user changes them. |

**`OhmyuiTableColumn`**: Column of a table.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `key` | `string` | Required | Property of the rows shown in the column, and id of the column. |
| `label` | `string` | Required | Text of the header. |
| `sortable` | `boolean` |  | Whether the header sorts the rows. |
| `align` | `start` `center` `end` |  | Alignment of the cells; `end` for numbers. |
| `width` | `string` |  | CSS width of the column. |
| `labelHidden` | `boolean` |  | Whether the header is read by screen readers only. |
| `format` | `(value: unknown, row: T) => string` |  | Text of a cell from its value. |
| `compare` | `(a: T, b: T) => number` |  | Order of two rows for the sort, as in `Array.prototype.sort`. |
| `render` | `(value: unknown, row: T, index: number) => ReactNode` |  | Content of a cell in place of its text, such as a Badge, from the value, the row and its position among the rows shown. |

**`OhmyuiTableSort`**: Column and direction of the sort of the rows.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `key` | `string` | Required | Key of the sorted column. |
| `direction` | `asc` `desc` | Required | Direction of the sort. |

</template>
<template #flutter>

**`OhmyuiTable`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `List<OhmyuiTableColumn<T>>` | Required | Columns, in order. |
| `rows` | `List<T>` | Required | Rows, in the order that they have without a `sort`. |
| `rowKey` | `Object Function(T row)?` | `null` | Key of a row, different for each one, for the selection. When null, the row itself. |
| `rowLabel` | `String Function(T row)?` | `null` | Name of a row in the label of its checkbox. When null, the text of its first cell. |
| `caption` | `String` | `''` | Title above the table. |
| `semanticLabel` | `String` | `''` | Name of the table that screen readers read. When empty, the `caption`, or the one of the language. |
| `sort` | `OhmyuiTableSort?` | `null` | Column that sorts the rows, and its direction. When null, the rows keep their order. |
| `manualSort` | `bool` | `false` | Whether the application sorts the rows, such as on a server. The headers then only call `onSortChanged`. |
| `selection` | `Set<Object>` | `<Object>{}` | Keys of the selected rows. |
| `loading` | `bool` | `false` | Whether the rows are loading. |
| `loadingRows` | `int` | `5` | Rows that shimmer while the table is `loading`. |
| `empty` | `Widget?` | `null` | Widget in place of the rows when there are none, such as an `OhmyuiEmptyState`. When null, a message in the language of the application. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the selected rows, of the checkboxes and of the focus. |
| `size` | `.sm` `.md` `.lg` | `.md` | Size of the texts and of the cells. |
| `striped` | `bool` | `false` | Whether every other row has a background. |
| `maxHeight` | `double?` | `null` | Height in pixels after which the rows scroll under the headers. The cards have no limit. |
| `stackBelow` | `double` | `640` | Width in pixels below which each row is a card. With 0, never. |

| Callback | Type | Description |
| --- | --- | --- |
| `onSortChanged` | `ValueChanged<OhmyuiTableSort?>?` | Called with the new sort when the user presses a header, or with null when the sort is removed. When null, the headers are not buttons. |
| `onSelectionChanged` | `ValueChanged<Set<Object>>?` | Called with the keys of the selected rows when the user changes them. When null, the rows have no checkboxes. |

**`OhmyuiTableColumn`**: Column of an `OhmyuiTable` whose rows are of type `T`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `String` | Required | Key of the column, for the sort. |
| `label` | `String` | Required | Header of the column. |
| `value` | `Object? Function(T row)?` | `null` | Value of a cell: what the cell shows, and what sorts the rows. Numbers and dates are sorted by value, other values by their text. |
| `text` | `String Function(T row)?` | `null` | Text of a cell, in place of its `value`, such as a date in words. |
| `builder` | `Widget Function(BuildContext context, T row)?` | `null` | Widget of a cell, in place of its text. A widget that measures the space around it, such as a `LayoutBuilder`, needs a column with a `width`. |
| `compare` | `Comparator<T>?` | `null` | Order of two rows, in place of the one of their values. |
| `sortable` | `bool` | `false` | Whether the header sorts the rows. |
| `align` | `.start` `.center` `.end` | `.start` | Side of the cells where the content is. |
| `width` | `double?` | `null` | Width in pixels, with the space around the content. When null, the column is as wide as its content, and it grows to fill the table. |
| `labelHidden` | `bool` | `false` | Whether only screen readers read the `label`, as for a column of buttons. |

**`OhmyuiTableSort`**: Column that sorts the rows of an `OhmyuiTable`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `column` | `String` | Required | `OhmyuiTableColumn.id` of the column. |
| `descending` | `bool` | `false` | Whether the rows go from the last value to the first one. |

</template>
</PlatformTabs>
