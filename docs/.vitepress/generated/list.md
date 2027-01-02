<PlatformTabs>
<template #angular>

**`ListComponent`**, `ohmyui-list`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `T[]` | `[]` | Rows, in order. |
| `clickable` | `boolean` | `false` | Whether the rows without `href` are buttons that emit `clicked`. |
| `selectable` | `boolean` | `false` | Whether the rows can be chosen, as the options of a listbox; `href` and `clickable` are then ignored. |
| `multiple` | `boolean` | `false` | Whether more than one row can be chosen. |
| `selection` | `ListKey[]` | `[]` | Keys of the chosen rows. |
| `current` | `ListKey \| null` | `null` | Key of the row of the current page or of the open item. |
| `loading` | `boolean` | `false` | Whether the rows are loading. |
| `loadingItems` | `number` | `3` | Rows that shimmer while loading. |
| `emptyTitle` | `string` | `''` | Title of the empty state. |
| `emptyDescription` | `string` | `''` | Text of the empty state. |
| `emptyIcon` | `LucideIconData \| null` | `LucideInbox.icon` | Icon of the empty state, or `null` for none. |
| `appearance` | `plain` `divided` `cards` | `divided` | Look of the rows. |
| `framed` | `boolean` | `false` | Whether the list is in a frame like a card. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the chosen and current rows, of the icons and of the focus. |
| `size` | `sm` `md` `lg` | `md` | Size of the rows, of the text and of the avatars. |
| `itemTemplate` | `TemplateRef<ListItemContext<T>> \| null` | `null` | Content of each row, in place of its avatar, texts and badge. |
| `ariaLabel` | `string` | `''` | Name of the list for screen readers; a listbox has the text of the current language without it. |

| Output | Type | Description |
| --- | --- | --- |
| `clicked` | `ListItemEvent<T>` | Emitted when a link or a button of a row is used. |
| `selectionChange` | `ListKey[]` | Emitted with the keys of the chosen rows. |

**`ListItem`**: A row of the list.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `ListKey` |  | Key of the row, for the choice and the current row; its index without. |
| `title` | `string` | Required | Title of the row. |
| `description` | `string` |  | Text under the title. |
| `meta` | `string` |  | Short text at the end of the row, as a time. |
| `icon` | `LucideIconData \| null` |  | Icon in a tile at the start of the row. |
| `avatar` | `ListItemAvatar` |  | Avatar at the start of the row, in place of the icon. |
| `badge` | `string \| number` |  | Text of a badge at the end of the row. |
| `badgeVariant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `ghost` `outline` `flat` `neutral` |  | Color of the badge. |
| `href` | `string` |  | Destination: a router path, with an optional query string and fragment, or an address with `external`. |
| `external` | `boolean` |  | Whether `href` is an address outside the router. |
| `disabled` | `boolean` |  | Whether the row cannot be used. |

**`ListItemAvatar`**: Avatar at the start of a row.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` |  | Address of the image. |
| `name` | `string` |  | Name for the initials. |
| `status` | `online` `offline` `busy` `away` `none` |  | Presence dot, read after the title. |

**`ListItemContext`**: Context of the template of a row.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `$implicit` | `T` | Required | The row. |
| `index` | `number` | Required | Position of the row, from 0. |
| `selected` | `boolean` | Required | Whether the row is chosen. |

**`ListItemEvent`**: A row used by the user, and its position.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `item` | `T` | Required | The row. |
| `index` | `number` | Required | Position of the row, from 0. |

</template>
<template #react>

**`OhmyuiList`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly T[]` | `[]` | Rows, in order. |
| `clickable` | `boolean` | `false` | Whether the rows without `href` are buttons that call `onClicked`. |
| `selectable` | `boolean` | `false` | Whether the rows can be chosen, as the options of a listbox; `href` and `clickable` are then ignored. |
| `multiple` | `boolean` | `false` | Whether more than one row can be chosen. |
| `selection` | `readonly OhmyuiListKey[]` |  | Keys of the chosen rows, set by the application together with `onSelectionChange`. Leave it out to let the list keep them. |
| `defaultSelection` | `readonly OhmyuiListKey[]` | `[]` | Keys of the rows chosen at the start when `selection` is left out. |
| `current` | `OhmyuiListKey \| null` | `null` | Key of the row of the current page or of the open item. |
| `loading` | `boolean` | `false` | Whether the rows are loading. |
| `loadingItems` | `number` | `3` | Rows that shimmer while loading. |
| `emptyTitle` | `string` | `''` | Title of the empty state. |
| `emptyDescription` | `string` | `''` | Text of the empty state. |
| `emptyIcon` | `ReactNode` | `<Inbox />` | Icon of the empty state, an inbox by default, or `null` for none. |
| `emptyActions` | `ReactNode` |  | Actions of the empty state, such as a Button. |
| `appearance` | `plain` `divided` `cards` | `divided` | Look of the rows. |
| `framed` | `boolean` | `false` | Whether the list is in a frame like a card. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the chosen and current rows, of the icons and of the focus. |
| `size` | `sm` `md` `lg` | `md` | Size of the rows, of the text and of the avatars. |
| `renderItem` | `(item: T, index: number, selected: boolean) => ReactNode` |  | Content of a row, in place of its avatar, texts and badge. The link, the button or the option around it stays. |
| `ariaLabel` | `string` | `''` | Name of the list for screen readers; a listbox has the text of the current language without it. |
| `ref` | `Ref<HTMLDivElement>` |  | Element around the rows, inside the host element. |

| Callback | Type | Description |
| --- | --- | --- |
| `onClicked` | `(click: OhmyuiListItemEvent<T>) => void` | Called when a link or a button of a row is clicked. |
| `onSelectionChange` | `(keys: OhmyuiListKey[]) => void` | Called with the keys of the chosen rows when the user changes them. |

**`OhmyuiListItem`**: A row of the list.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `OhmyuiListKey` |  | Key of the row, for the choice and the current row; its index without. |
| `title` | `string` | Required | Title of the row. |
| `description` | `string` |  | Text under the title. |
| `meta` | `string` |  | Short text at the end of the row, as a time. |
| `icon` | `ReactNode` |  | Icon in a tile at the start of the row, such as `<Bell />` from lucide-react. |
| `avatar` | `OhmyuiListItemAvatar` |  | Avatar at the start of the row, in place of the icon. |
| `badge` | `string \| number` |  | Text of a badge at the end of the row. |
| `badgeVariant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `ghost` `outline` `flat` `neutral` |  | Color of the badge. |
| `href` | `string` |  | Destination: a path of the application, with an optional query string and fragment, or a URL with `external`. |
| `external` | `boolean` |  | Whether `href` is a URL outside the application, opened by the browser. |
| `disabled` | `boolean` |  | Whether the row cannot be used. |

**`OhmyuiListItemAvatar`**: Avatar at the start of a row.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` |  | Address of the image. |
| `name` | `string` |  | Name for the initials; the title of the row without it. |
| `status` | `online` `offline` `busy` `away` `none` |  | Presence dot, read after the title. |

**`OhmyuiListItemEvent`**: Click on a link or a button of a row.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `item` | `T` | Required | The row. |
| `index` | `number` | Required | Position of the row, from 0. |
| `event` | `MouseEvent<HTMLElement>` | Required | The click event. |

</template>
<template #flutter>

**`OhmyuiList`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `List<OhmyuiListItem>` | Required | Rows, in order. |
| `selection` | `Set<Object>` | `<Object>{}` | Keys of the chosen rows. |
| `multiple` | `bool` | `false` | Whether the user can choose more than one row. |
| `current` | `Object?` | `null` | Key of the row of the current page, or of the open item. |
| `loading` | `bool` | `false` | Whether the rows are loading. |
| `loadingItems` | `int` | `3` | Rows that shimmer while the list is `loading`. |
| `empty` | `Widget?` | `null` | Widget in place of the rows when there are none, such as an `OhmyuiEmptyState`. When null, a message in the language of the application. |
| `appearance` | `.plain` `.divided` `.cards` | `.divided` | Look of the rows. |
| `framed` | `bool` | `false` | Whether the list is in a frame like a card. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the chosen and of the current rows, of the icons and of the focus. |
| `size` | `.sm` `.md` `.lg` | `.md` | Size of the rows, of the texts and of the avatars. |
| `semanticLabel` | `String` | `''` | Name of the list that screen readers read. When empty, a list to choose from has the one of the language. |

| Callback | Type | Description |
| --- | --- | --- |
| `onSelectionChanged` | `ValueChanged<Set<Object>>?` | Called with the keys of the chosen rows when the user changes them. When null, the rows are not to choose. Otherwise they are not links and buttons. |

**`OhmyuiListItem`**: Row of an `OhmyuiList`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `Object?` | `null` | Key of the row, for the selection and for the current row. When null, the position of the row, from 0. |
| `title` | `String` | Required | Title of the row. The user can type its first letters to go to the row. |
| `description` | `String` | `''` | Text under the title, on two lines at most. |
| `meta` | `String` | `''` | Short text at the end of the row, such as a time. |
| `icon` | `Widget?` | `null` | Icon in a colored square at the start of the row, usually an `Icon`. The list gives it its size and its color. |
| `avatar` | `OhmyuiListItemAvatar?` | `null` | Avatar at the start of the row, in place of the `icon`. |
| `badge` | `String` | `''` | Text of a badge at the end of the row. |
| `badgeVariant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.ghost` `.outline` `.flat` `.neutral` | `null` | Color of the badge. When null, the one of the list. |
| `href` | `String` | `''` | Where the row leads: a path of the application, or an address when the `linkMode` is external. |
| `linkMode` | `.internal` `.external` | `.internal` | Whether `href` is a path of the application or an address. |
| `disabled` | `bool` | `false` | Whether the row cannot be used. |
| `onPressed` | `VoidCallback?` | `null` | Called when the row is pressed, also before it opens its `href`. |
| `child` | `Widget?` | `null` | Content of the row, in place of its avatar, its texts and its badge. |

**`OhmyuiListItemAvatar`**: Avatar at the start of a row of an `OhmyuiList`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `image` | `ImageProvider<Object>?` | `null` | Image, such as a `NetworkImage` or an `AssetImage`. |
| `name` | `String` | `''` | Name for the initials. When empty, the title of the row. |
| `status` | `.none` `.online` `.offline` `.busy` `.away` | `.none` | Presence that the dot shows. Screen readers read it after the title. |

</template>
</PlatformTabs>
