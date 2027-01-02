<PlatformTabs>
<template #angular>

**`PaginationComponent`**, `ohmyui-pagination`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `totalItems` | `number` | `0` | Total number of items. |
| `pageSize` | `number` | `10` | Number of items per page. |
| `currentPage` | `number` | `1` | Current page, starting from 1. |
| `pageSizeOptions` | `number[]` | `[10, 25, 50, 100]` | Choices of the page size selector. |
| `maxVisiblePages` | `number` | `5` | Highest number of page buttons, first and last page included. Ellipses replace the other pages. |
| `showPageSizeSelector` | `boolean` | `true` | Whether the page size selector is shown. |
| `showInfo` | `boolean` | `true` | Whether the range summary is shown. |
| `showFirstLast` | `boolean` | `true` | Whether the first and last page buttons are shown. |
| `showJumpToPage` | `boolean` | `false` | Whether the jump-to-page field is shown. |
| `disabled` | `boolean` | `false` | Whether every control is disabled. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` | `primary` | Color of the current page. |
| `size` | `xs` `sm` `md` `lg` | `md` | Size of the pagination. |
| `emphasis` | `filled` `soft` `minimal` | `filled` | Emphasis of the current page. |
| `showFirstLastOnMobile` | `boolean` | `false` | Whether the first and last page buttons are also shown on small screens. |
| `ariaLabel` | `string` | `''` | Name of the navigation for screen readers; "Pagination" by default. |

| Output | Type | Description |
| --- | --- | --- |
| `pageChange` | `number` | Emitted with the page to show: the chosen page, 1 after a page size change, or the last page when `currentPage` is past it. |
| `pageSizeChange` | `number` | Emitted with the page size chosen in the selector. |

</template>
<template #react>

**`OhmyuiPagination`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `totalItems` | `number` | `0` | Total number of items. |
| `pageSize` | `number` |  | Number of items per page, set by the application together with `onPageSizeChange`. Leave it out to let the pagination keep it. |
| `defaultPageSize` | `number` | `10` | Number of items per page at the start when `pageSize` is left out. |
| `currentPage` | `number` |  | Current page, starting from 1, set by the application together with `onPageChange`. Leave it out to let the pagination keep it. |
| `defaultCurrentPage` | `number` | `1` | Page at the start when `currentPage` is left out. |
| `pageSizeOptions` | `number[]` | `[10, 25, 50, 100]` | Choices of the page size selector. |
| `maxVisiblePages` | `number` | `5` | Highest number of page buttons, first and last page included. Ellipses replace the other pages. |
| `showPageSizeSelector` | `boolean` | `true` | Whether the page size selector is shown. |
| `showInfo` | `boolean` | `true` | Whether the range summary is shown. |
| `showFirstLast` | `boolean` | `true` | Whether the first and last page buttons are shown. |
| `showJumpToPage` | `boolean` | `false` | Whether the jump-to-page field is shown. |
| `disabled` | `boolean` | `false` | Whether every control is disabled. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` | `primary` | Color of the current page. |
| `size` | `xs` `sm` `md` `lg` | `md` | Size of the pagination. |
| `emphasis` | `filled` `soft` `minimal` | `filled` | Emphasis of the current page. |
| `showFirstLastOnMobile` | `boolean` | `false` | Whether the first and last page buttons are also shown on small screens. |
| `ariaLabel` | `string` | `''` | Name of the navigation for screen readers; "Pagination" by default. |
| `ref` | `Ref<HTMLElement>` |  | Navigation element. |

| Callback | Type | Description |
| --- | --- | --- |
| `onPageChange` | `(page: number) => void` | Called with the page to show: the chosen page, 1 after a page size change, or the last page when the current page is past it. |
| `onPageSizeChange` | `(pageSize: number) => void` | Called with the page size chosen in the selector. |

</template>
<template #flutter>

**`OhmyuiPagination`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `totalItems` | `int` | Required | Number of items of the list. |
| `pageSize` | `int` | `10` | Number of items per page. |
| `currentPage` | `int` | `1` | Current page, starting from 1. |
| `pageSizeOptions` | `List<int>` | `<int>[10, 25, 50, 100]` | Numbers of items per page to choose from. |
| `maxVisiblePages` | `int` | `5` | Highest number of page buttons, the first and the last page included. Ellipses take the place of the other pages. |
| `showPageSizeSelector` | `bool` | `true` | Whether the user can choose the number of items per page. |
| `showInfo` | `bool` | `true` | Whether the range of the items is shown. |
| `showFirstLast` | `bool` | `true` | Whether there are the buttons of the first and of the last page. |
| `showFirstLastOnMobile` | `bool` | `false` | Whether the buttons of the first and of the last page are also on a screen up to 480 pixels wide. |
| `showJumpToPage` | `bool` | `false` | Whether there is a field to write the page to go to. |
| `disabled` | `bool` | `false` | Whether the pagination is disabled. It is also disabled when `onPageChanged` is null. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` | `.primary` | Color of the current page. |
| `size` | `.xs` `.sm` `.md` `.lg` | `.md` | Size of the pagination. |
| `emphasis` | `.filled` `.soft` `.minimal` | `.filled` | Emphasis of the current page. |
| `semanticLabel` | `String` | `''` | Name of the navigation that screen readers read. When empty, the one of the language. |

| Callback | Type | Description |
| --- | --- | --- |
| `onPageChanged` | `ValueChanged<int>?` | Called with the page to show: the one that the user chooses, 1 after a change of the items per page, or the last page when `currentPage` is past it. |
| `onPageSizeChanged` | `ValueChanged<int>?` | Called with the number of items per page that the user chooses. |

</template>
</PlatformTabs>
