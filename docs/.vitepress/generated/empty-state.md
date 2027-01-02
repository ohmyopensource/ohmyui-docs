<PlatformTabs>
<template #angular>

**`EmptyStateComponent`**, `ohmyui-empty-state`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `LucideIconData \| null` | `LucideInbox.icon` | Icon in the tile, or `null` for no tile. |
| `title` | `string` | `''` | Title of the message. |
| `description` | `string` | `''` | Text under the title. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the icon tile. |
| `size` | `sm` `md` `lg` | `md` | Size of the tile and of the text. |
| `appearance` | `plain` `dashed` | `plain` | Look of the area. |
| `headingLevel` | `number` | `3` | Level of the heading of the title, from 1 to 6. |

</template>
<template #react>

**`OhmyuiEmptyState`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `ReactNode` | `<Inbox />` | Icon in the tile, such as `<SearchX />` from lucide-react, an inbox by default. `null` leaves the tile out. |
| `title` | `string` | `''` | Title of the message. |
| `description` | `string` | `''` | Text under the title. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the icon tile. |
| `size` | `sm` `md` `lg` | `md` | Size of the tile and of the text. |
| `appearance` | `plain` `dashed` | `plain` | Look of the area. |
| `headingLevel` | `number` | `3` | Level of the heading of the title, from 1 to 6. |
| `actions` | `ReactNode` |  | Actions in a row at the end, such as a Button. |
| `children` | `ReactNode` |  | More content, between the description and the actions. |
| `ref` | `Ref<HTMLDivElement>` |  | Area inside the host element. |

</template>
<template #flutter>

**`OhmyuiEmptyState`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `Widget?` | `Icon(OhmyuiIcons.inbox)` | Icon in the colored square, usually an `Icon`. When null, there is no square. |
| `title` | `String` | `''` | Title of the message. |
| `description` | `String` | `''` | Text under the title. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the icon. |
| `size` | `.sm` `.md` `.lg` | `.md` | Size of the icon and of the texts. |
| `appearance` | `.plain` `.dashed` | `.plain` | Look of the area. |
| `headingLevel` | `int` | `3` | Level of the title for screen readers, from 1 to 6. |
| `actions` | `List<Widget>` | `<Widget>[]` | Actions in a row at the end, such as an `OhmyuiButton`. Each one is as wide as its content. |
| `child` | `Widget?` | `null` | More content, between the description and the actions. |

</template>
</PlatformTabs>
