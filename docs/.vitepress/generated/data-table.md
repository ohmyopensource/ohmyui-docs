<PlatformTabs>
<template #angular>

**`DataTableComponent`**, `ohmyui-data-table`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `TableColumn<T>[]` | `[]` | Columns, in order. |
| `rows` | `T[]` | `[]` | All the rows. |
| `rowKey` | `string \| ((row: T) => unknown)` | `id` | Property, or function, that gives the key of a row. |
| `rowLabel` | `string` | `''` | Key of the column that names each row for the checkboxes. |
| `caption` | `string` | `''` | Title shown above the filters, which names the table. |
| `ariaLabel` | `string` | `''` | Name of the table for screen readers, when there is no caption. |
| `searchable` | `boolean` | `true` | Whether there is a search field. |
| `searchPlaceholder` | `string` | `''` | Placeholder of the search field. |
| `searchKeys` | `string[]` | `[]` | Keys of the columns searched; all the columns by default. |
| `selects` | `FilterSelectConfig[]` | `[]` | Select filters, by property of the rows. |
| `chips` | `FilterChipConfig[]` | `[]` | Chip filters, by property of the rows. |
| `sort` | `TableSort \| null` | `null` | Column and direction of the sort. |
| `pageSize` | `number` | `10` | Rows in a page. |
| `pageSizeOptions` | `number[]` | `[10, 25, 50, 100]` | Choices of rows in a page. |
| `selectable` | `boolean` | `false` | Whether each row has a checkbox. |
| `selection` | `unknown[]` | `[]` | Keys of the selected rows. |
| `loading` | `boolean` | `false` | Whether the rows are loading. |
| `loadingRows` | `number` | `5` | Rows that shimmer while loading. |
| `emptyTitle` | `string` | `''` | Title of the empty state when there are no rows at all. |
| `emptyDescription` | `string` | `''` | Text of the empty state when there are no rows at all. |
| `emptyIcon` | `LucideIconData \| null` | `LucideInbox.icon` | Icon of the empty state when there are no rows at all. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the table, of the filters and of the pages. |
| `size` | `sm` `md` `lg` | `md` | Density of the table and size of the filters and of the pages. |
| `striped` | `boolean` | `false` | Whether every other row has a darker background. |
| `maxHeight` | `string` | `''` | CSS height after which the rows scroll under the headers. |
| `stackBelow` | `number` | `640` | Width in pixels below which rows become cards; 0 never. |

| Output | Type | Description |
| --- | --- | --- |
| `filterChange` | `FilterState` | Emitted with the state of the filters when they change. |
| `sortChange` | `TableSort \| null` | Emitted with the new sort, or `null` when the sort is removed. |
| `pageChange` | `DataTablePage` | Emitted with the page and the rows in a page when they change. |
| `selectionChange` | `unknown[]` | Emitted with the keys of the selected rows. |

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

**`FilterSelectConfig`**: A select filter.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `key` | `string` | Required | Key of the filter in the state. |
| `label` | `string` | Required | Label above the select. |
| `placeholder` | `string` |  | Text of the option that clears the filter. "All" when not set. |
| `options` | `FilterSelectOption[]` | Required | Options. |

**`FilterSelectOption`**: Option of a select or chip filter.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | Required | Text of the option. |
| `value` | `string \| number` | Required | Value of the option, emitted with its type. |
| `disabled` | `boolean` |  | Whether the option cannot be chosen. |

**`FilterChipConfig`**: A group of chip filters.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `key` | `string` | Required | Key of the group in the state. |
| `label` | `string` | Required | Label above the chips. |
| `options` | `FilterSelectOption[]` | Required | Options, one chip each. |
| `multiple` | `boolean` |  | Whether more than one chip can be on. |

**`TableSort`**: Column and direction of the sort of the rows.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `key` | `string` | Required | Key of the sorted column. |
| `direction` | `asc` `desc` | Required | Direction of the sort. |

**`FilterState`**: State of the filters.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `search` | `string` | Required | Search text, trimmed. |
| `selects` | `Record<string, string \| number \| null>` | Required | Value of each select filter; `null` when it is not set. |
| `chips` | `Record<string, (string \| number)[]>` | Required | Values of the chips that are on, for each group. |

**`DataTablePage`**: Page shown and number of rows in a page.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `page` | `number` | Required | Page shown, from 1. |
| `pageSize` | `number` | Required | Rows in a page. |

</template>
<template #react>

**`OhmyuiDataTable`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `searchable` | `boolean` | `true` | Whether there is a search field. |
| `searchPlaceholder` | `string` | `''` | Placeholder of the search field. "Search…" when empty. |
| `searchKeys` | `readonly string[]` | `[]` | Keys of the columns searched; all the columns by default. |
| `selects` | `OhmyuiFilterSelectConfig[]` | `[]` | Select filters, by property of the rows. |
| `chips` | `OhmyuiFilterChipConfig[]` | `[]` | Chip filters, by property of the rows. |
| `pageSize` | `number` |  | Rows in a page, set by the application together with `onPageChange`. Leave it out to let the table keep the number. |
| `defaultPageSize` | `number` | `10` | Rows in a page at the start when `pageSize` is left out. |
| `pageSizeOptions` | `number[]` | `[10, 25, 50, 100]` | Choices of rows in a page. |
| `ref` | `Ref<HTMLDivElement>` |  | Element around the filters, the table and the pages. |
| `columns` | `readonly OhmyuiTableColumn<T>[]` | `[]` | Columns, in order. |
| `rows` | `readonly T[]` | `[]` | Rows. |
| `rowKey` | `string \| ((row: T) => OhmyuiTableKey)` |  | Property, or function, that gives the key of a row. |
| `rowLabel` | `string` |  | Key of the column that names each row for the checkboxes ("Select Ada"); the first column by default. |
| `caption` | `string` | `''` | Title shown above the table, which names it. |
| `ariaLabel` | `string` | `''` | Name of the table for screen readers, when there is no caption. |
| `sort` | `OhmyuiTableSort \| null` |  | Column and direction of the sort, or `null` for the given order, set by the application together with `onSortChange`. Leave it out to let the table keep its sort. |
| `defaultSort` | `OhmyuiTableSort \| null` | `null` | Sort at the start when `sort` is left out. |
| `selectable` | `boolean` |  | Whether each row has a checkbox. |
| `selection` | `readonly OhmyuiTableKey[]` |  | Keys of the selected rows, set by the application together with `onSelectionChange`. Leave it out to let the table keep them. |
| `defaultSelection` | `readonly OhmyuiTableKey[]` |  | Keys of the rows selected at the start when `selection` is left out. |
| `loading` | `boolean` | `false` | Whether the rows are loading. |
| `loadingRows` | `number` |  | Rows that shimmer while loading. |
| `emptyTitle` | `string` | `''` | Title of the empty state. |
| `emptyDescription` | `string` | `''` | Text of the empty state. |
| `emptyIcon` | `ReactNode` | `<Inbox />` | Icon of the empty state, an inbox by default, or `null` for none. |
| `emptyActions` | `ReactNode` |  | Actions of the empty state, such as a Button. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the selected rows, of the sort icons and of the focus. |
| `size` | `sm` `md` `lg` | `md` | Density of the cells and size of the text. |
| `striped` | `boolean` |  | Whether every other row has a darker background. |
| `maxHeight` | `string` |  | CSS height after which the rows scroll under the headers. |
| `stackBelow` | `number` |  | Width in pixels below which rows become cards; 0 never. |

| Callback | Type | Description |
| --- | --- | --- |
| `onFilterChange` | `(state: OhmyuiFilterState) => void` | Called with the state of the filters when they change. |
| `onPageChange` | `(page: OhmyuiDataTablePage) => void` | Called with the page and the rows in a page when the user changes them. |
| `onSortChange` | `(sort: OhmyuiTableSort \| null) => void` | Called with the new sort, or `null` when the sort is removed. |
| `onSelectionChange` | `(keys: OhmyuiTableKey[]) => void` | Called with the keys of the selected rows when the user changes them. |

**`OhmyuiFilterSelectConfig`**: A select filter.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `key` | `string` | Required | Key of the filter in the state. |
| `label` | `string` | Required | Label above the select. |
| `placeholder` | `string` |  | Text of the option that clears the filter. "All" when not set. |
| `options` | `OhmyuiFilterSelectOption[]` | Required | Options. |

**`OhmyuiFilterSelectOption`**: Option of a select or chip filter.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | Required | Text of the option. |
| `value` | `string \| number` | Required | Value of the option, kept with its type. |
| `disabled` | `boolean` |  | Whether the option cannot be chosen. |

**`OhmyuiFilterChipConfig`**: A group of chip filters.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `key` | `string` | Required | Key of the group in the state. |
| `label` | `string` | Required | Label above the chips. |
| `options` | `OhmyuiFilterSelectOption[]` | Required | Options, one chip each. |
| `multiple` | `boolean` |  | Whether more than one chip can be on. |

**`OhmyuiFilterState`**: State of the filters.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `search` | `string` | Required | Search text, trimmed. |
| `selects` | `Record<string, string \| number \| null>` | Required | Value of each select filter; `null` when it is not set. |
| `chips` | `Record<string, (string \| number)[]>` | Required | Values of the chips that are on, for each group. |

**`OhmyuiDataTablePage`**: Page shown and number of rows in a page.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `page` | `number` | Required | Page shown, from 1. |
| `pageSize` | `number` | Required | Rows in a page. |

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

**`OhmyuiDataTable`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `List<OhmyuiTableColumn<T>>` | Required | Columns, in order. |
| `rows` | `List<T>` | Required | All the rows, in the order that they have without a sort. |
| `rowKey` | `Object Function(T row)?` | `null` | Key of a row, different for each one, for the selection. When null, the row itself. |
| `rowLabel` | `String Function(T row)?` | `null` | Name of a row in the label of its checkbox. When null, the text of its first cell. |
| `caption` | `String` | `''` | Title above the filters. |
| `semanticLabel` | `String` | `''` | Name of the table that screen readers read, also in the names of the filters and of the pages. When empty, the `caption`, or the one of the language. |
| `searchable` | `bool` | `true` | Whether there is a search field. |
| `searchPlaceholder` | `String` | `''` | Text of the empty search field. When empty, "Search…" in the language of the application. |
| `searchText` | `String Function(T row)?` | `null` | Text of a row where the search looks. When null, the texts of its cells. |
| `selects` | `List<OhmyuiFilterSelect>` | `<OhmyuiFilterSelect>[]` | Filters with one choice, in order. |
| `chips` | `List<OhmyuiFilterChips>` | `<OhmyuiFilterChips>[]` | Filters with chips, in order. |
| `filterValue` | `Object? Function(T row, String key)?` | `null` | Value of a row for a filter whose key is not the one of a column. |
| `initialFilters` | `OhmyuiFilterState` | `OhmyuiFilterState()` | Search and filters at the start. |
| `initialSort` | `OhmyuiTableSort?` | `null` | Sort at the start. |
| `pageSize` | `int` | `10` | Rows of a page at the start. |
| `pageSizeOptions` | `List<int>` | `<int>[10, 25, 50, 100]` | Numbers of rows of a page to choose from. |
| `selection` | `Set<Object>` | `<Object>{}` | Keys of the selected rows, of any page. |
| `loading` | `bool` | `false` | Whether the rows are loading. |
| `loadingRows` | `int` | `5` | Rows that shimmer while the table is `loading`. |
| `empty` | `Widget?` | `null` | Widget in place of the rows when the application gives none, such as an `OhmyuiEmptyState`. When null, a message in the language of the application, which has another one when no row passes the filters. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the filters, of the selected rows, of the current page and of the focus. The filters and the pages have no gray, and take the primary color. |
| `size` | `.sm` `.md` `.lg` | `.md` | Size of the texts, of the fields and of the cells. |
| `striped` | `bool` | `false` | Whether every other row has a background. |
| `maxHeight` | `double?` | `null` | Height in pixels after which the rows of a page scroll under the headers. The cards have no limit. |
| `stackBelow` | `double` | `640` | Width in pixels below which each row is a card. With 0, never. |

| Callback | Type | Description |
| --- | --- | --- |
| `onFiltersChanged` | `ValueChanged<OhmyuiFilterState>?` | Called with the search and the filters when the user changes them. |
| `onSortChanged` | `ValueChanged<OhmyuiTableSort?>?` | Called with the new sort when the user presses a header, or with null when the sort is removed. |
| `onPageChanged` | `ValueChanged<int>?` | Called with the page that the user goes to, from 1. |
| `onPageSizeChanged` | `ValueChanged<int>?` | Called with the number of rows of a page that the user chooses. |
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

**`OhmyuiFilterSelect`**: Select of an `OhmyuiFilter`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `String` | Required | Text above the select. |
| `placeholder` | `String` | `''` | Text of the option that clears the select. When empty, "All" in the language of the application. |
| `options` | `List<OhmyuiFilterOption>` | Required | Options of the select. |

**`OhmyuiFilterOption`**: Option of a select or of a group of chips of an `OhmyuiFilter`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Object` | Required | Value of the option in the state of the filter. |
| `label` | `String` | Required | Text of the option. |
| `disabled` | `bool` | `false` | Whether the option cannot be chosen. |

**`OhmyuiFilterChips`**: Group of chips of an `OhmyuiFilter`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `String` | Required | Text above the chips. |
| `options` | `List<OhmyuiFilterOption>` | Required | Options of the group, one chip each. |
| `multiple` | `bool` | `false` | Whether more than one chip can be on. |

**`OhmyuiFilterState`**: What the user searched and chose in an `OhmyuiFilter`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `search` | `String` | `''` | Text of the search, without spaces at its ends. |
| `selects` | `Map<String, Object?>` | `<String, Object?>{}` | Value of each select, null when it filters nothing. |
| `chips` | `Map<String, List<Object>>` | `<String, List<Object>>{}` | Values of the chips that are on in each group. |

**`OhmyuiTableSort`**: Column that sorts the rows of an `OhmyuiTable`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `column` | `String` | Required | `OhmyuiTableColumn.id` of the column. |
| `descending` | `bool` | `false` | Whether the rows go from the last value to the first one. |

</template>
</PlatformTabs>
