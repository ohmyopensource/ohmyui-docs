<PlatformTabs>
<template #angular>

**`VirtualListComponent`**, `ohmyui-virtual-list`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly T[]` | `[]` | Items, in order. |
| `itemKey` | `string \| ((item: T, index: number) => unknown)` | `id` | Property, or function, that gives the key of an item, so that a row keeps its height when items are added before it; its index without. |
| `itemSize` | `number` | `48` | Height of the rows before any is measured, in pixels; then the rows not measured yet take the average height of the measured ones. |
| `height` | `string` | `24rem` | CSS height of the list. |
| `overscan` | `number` | `4` | Rows drawn on each side of the view. |
| `threshold` | `number` | `5` | Rows from the start or the end within which the events are emitted. |
| `stickToEnd` | `boolean` | `false` | Whether the list starts at the end and stays there as rows come. |
| `loading` | `boolean` | `false` | Whether more rows are loading, shown after the last one. |
| `emptyTitle` | `string` | `''` | Title of the empty state. |
| `emptyDescription` | `string` | `''` | Text of the empty state. |
| `emptyIcon` | `LucideIconData \| null` | `LucideInbox.icon` | Icon of the empty state, or `null` for none. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the focus, of the spinner and of the empty state. |
| `framed` | `boolean` | `false` | Whether the list is in a frame like a card. |
| `itemTemplate` | `TemplateRef<VirtualItemContext<T>> \| null` | `null` | Template of the rows, in place of the one marked in the content. |
| `ariaLabel` | `string` | `''` | Name of the list for screen readers. |

| Output | Type | Description |
| --- | --- | --- |
| `rangeChange` | `VirtualListRange` | Emitted with the rows in view when they change. |
| `startReached` |  | Emitted when the view comes near the start, after leaving it. |
| `endReached` |  | Emitted when the view comes near the end, once for each length. |

**`VirtualItemDirective`**, `ng-template[ohmyuiVirtualItem]`

**`VirtualItemContext`**: Context of the template of a row.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `$implicit` | `T` | Required | Item of the row. |
| `index` | `number` | Required | Position of the item, from 0. |
| `count` | `number` | Required | Number of items. |

**`VirtualListRange`**: Rows from `start` to `end`, `end` excluded.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `start` | `number` | Required | Index of the first row. |
| `end` | `number` | Required | Index after the last row. |

</template>
<template #react>

**`OhmyuiVirtualList`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly T[]` | `[]` | Items, in order. |
| `itemKey` | `string \| ((item: T, index: number) => string \| number)` | `id` | Property, or function, that gives the key of an item, so that a row keeps its height when items are added before it; its index without. Define a function outside the component, or keep it with `useCallback`. |
| `itemSize` | `number` | `48` | Height of the rows before any is measured, in pixels; then the rows not measured yet take the average height of the measured ones. |
| `height` | `string` | `24rem` | CSS height of the list. |
| `overscan` | `number` | `4` | Rows drawn on each side of the view. |
| `threshold` | `number` | `5` | Rows from the start or the end within which the callbacks are called. |
| `stickToEnd` | `boolean` | `false` | Whether the list starts at the end and stays there as rows come. |
| `loading` | `boolean` | `false` | Whether more rows are loading, shown after the last one. |
| `emptyTitle` | `string` | `''` | Title of the empty state. |
| `emptyDescription` | `string` | `''` | Text of the empty state. |
| `emptyIcon` | `ReactNode` | `<Inbox />` | Icon of the empty state, an inbox by default, or `null` for none. |
| `emptyActions` | `ReactNode` |  | Actions of the empty state, such as a Button. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the focus, of the spinner and of the empty state. |
| `framed` | `boolean` | `false` | Whether the list is in a frame like a card. |
| `renderItem` | `(item: T, index: number) => ReactNode` |  | Content of a row, from its item and its position; without it, the `title` or the `label` of the item, or the item itself. |
| `ariaLabel` | `string` | `''` | Name of the list for screen readers; "List" by default. |
| `handleRef` | `Ref<OhmyuiVirtualListHandle>` |  | Receives the functions that scroll the list. |
| `ref` | `Ref<HTMLDivElement>` |  | Element that scrolls, there when the list is not empty. |

| Callback | Type | Description |
| --- | --- | --- |
| `onRangeChange` | `(range: OhmyuiVirtualListRange) => void` | Called with the rows in view when they change. |
| `onStartReached` | `() => void` | Called when the view comes near the start, after leaving it. |
| `onEndReached` | `() => void` | Called when the view comes near the end, once for each length. |

**`OhmyuiVirtualListRange`**: Rows from `start` to `end`, `end` excluded.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `start` | `number` | Required | Index of the first row. |
| `end` | `number` | Required | Index after the last row. |

**`OhmyuiVirtualListHandle`**: Functions that scroll a list, given by `handleRef`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `scrollToIndex` | `( index: number, align?: OhmyuiVirtualListAlign, behavior?: ScrollBehavior, ) => void` | Required | Scrolls to the row at an index: at the `start`, `center` or `end` of the view, or with the least scrolling (`auto`, by default). The row is put back in its place while the rows around it are measured or rows are added, until the user scrolls. `smooth` animates the scroll. |
| `scrollToEnd` | `(behavior?: ScrollBehavior) => void` | Required | Scrolls to the last row; `smooth` animates the scroll. |

</template>
<template #flutter>

**`OhmyuiVirtualList`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `List<T>` | Required | Items, one for each row, in order. |
| `itemKey` | `Object Function(T item)?` | `null` | Key of an item, different for each one. The rows in view stay in their place, and their widgets keep their state, when items are added or removed above them. When null, the position of the item. |
| `itemBuilder` | `Widget Function(BuildContext context, T item, int index)` | Required | Builds the row of an item, as wide as the list and as high as its content. |
| `itemSize` | `double` | `48` | Height in pixels of the rows before the first ones are measured. The rows not measured yet then take the average height of the others. |
| `height` | `double` | `384` | Height of the list in pixels. With `double.infinity` the list fills its container, such as an `Expanded`. |
| `threshold` | `int` | `5` | Rows from the start or from the end within which `onStartReached` and `onEndReached` are called. |
| `stickToEnd` | `bool` | `false` | Whether the list starts at the end, and stays there when rows are added and it is there. |
| `loading` | `bool` | `false` | Whether more rows are loading, with a message after the last row. `onStartReached` and `onEndReached` are not called in the meantime. |
| `empty` | `Widget?` | `null` | Widget in place of the list when there are no items, such as an `OhmyuiEmptyState`. When null, a message in the language of the application. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the focus, of the spinner and of the empty state. |
| `framed` | `bool` | `false` | Whether the list is in a frame like a card. |
| `semanticLabel` | `String` | `''` | Name of the list that screen readers read. When empty, "List" in the language of the application. |
| `controller` | `OhmyuiVirtualListController?` | `null` | Scrolls the list to a row. |

| Callback | Type | Description |
| --- | --- | --- |
| `onRangeChanged` | `ValueChanged<OhmyuiVirtualListRange>?` | Called with the rows in view when they change. |
| `onStartReached` | `VoidCallback?` | Called when the view comes near the first row, after it has left it, to load the rows before it. |
| `onEndReached` | `VoidCallback?` | Called when the view comes near the last row, once for each number of items, to load more of them. |

**`OhmyuiVirtualListController`**: Scrolls an `OhmyuiVirtualList` to its rows.

**`OhmyuiVirtualListRange`**: Rows in view of an `OhmyuiVirtualList`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `start` | `int` | Required | Position of the first row in view, from 0. |
| `end` | `int` | Required | Position after the last row in view. |

</template>
</PlatformTabs>
