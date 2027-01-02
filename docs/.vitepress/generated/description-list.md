<PlatformTabs>
<template #angular>

**`DescriptionListComponent`**, `ohmyui-description-list`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `DescriptionItem[]` | `[]` | Pairs, in order. |
| `layout` | `inline` `stacked` `grid` | `inline` | Place of the values. |
| `columns` | `number` | `2` | Columns of a grid, from 1 to 6. |
| `appearance` | `plain` `divided` `striped` | `divided` | Look of the pairs. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the icon tiles. |
| `size` | `sm` `md` `lg` | `md` | Size of the text and of the space between the pairs. |
| `title` | `string` | `''` | Title above the list. |
| `subtitle` | `string` | `''` | Text under the title. |
| `headingLevel` | `number` | `3` | Level of the heading of the title, from 1 to 6. |
| `framed` | `boolean` | `false` | Whether the list is in a frame like a card. |
| `emptyText` | `string` | `''` | Text of a pair without a value, in place of a dash. |
| `stackBelow` | `number` | `480` | Width in pixels below which values beside their term go under it; 0 never. |

**`DescriptionValueDirective`**, `ng-template[ohmyuiDescriptionValue]`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `ohmyuiDescriptionValue` | `string` | Required | Key of the pairs. |

**`DescriptionItem`**: A pair of a term and its value.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `term` | `string` | Required | Term, as "Email". |
| `value` | `DescriptionValue` |  | Value; each element of an array is a value of its own. Without a value the pair shows `emptyText`, or a dash read as "Not provided". |
| `key` | `string` |  | Key of the template marked with `ohmyuiDescriptionValue`. |
| `icon` | `LucideIconData \| null` |  | Icon in a tile before the term. |
| `span` | `number` |  | Columns taken by the pair in a grid. |

</template>
<template #react>

**`OhmyuiDescriptionList`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly OhmyuiDescriptionItem[]` | `[]` | Pairs, in order. |
| `layout` | `inline` `stacked` `grid` | `inline` | Place of the values. |
| `columns` | `number` | `2` | Columns of a grid, from 1 to 6. |
| `appearance` | `plain` `divided` `striped` | `divided` | Look of the pairs. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the icon tiles. |
| `size` | `sm` `md` `lg` | `md` | Size of the text and of the space between the pairs. |
| `title` | `string` | `''` | Title above the list. |
| `subtitle` | `string` | `''` | Text under the title. |
| `headingLevel` | `number` | `3` | Level of the heading of the title, from 1 to 6. |
| `actions` | `ReactNode` |  | Actions beside the title or the subtitle, such as a Button. |
| `framed` | `boolean` | `false` | Whether the list is in a frame like a card. |
| `emptyText` | `string` | `''` | Text of a pair without a value, in place of a dash. |
| `stackBelow` | `number` | `480` | Width in pixels below which values beside their term go under it; 0 never. |
| `ref` | `Ref<HTMLDivElement>` |  | Element around the title and the list, inside the host element. |

**`OhmyuiDescriptionItem`**: A pair of a term and its value.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `term` | `string` | Required | Term, as "Email". |
| `value` | `OhmyuiDescriptionValue` |  | Value; each element of an array is a value of its own. Without a value the pair shows `emptyText`, or a dash read as "Not provided". |
| `content` | `ReactNode` |  | Elements in place of `value`, such as a Badge or a Link. |
| `icon` | `ReactNode` |  | Icon in a tile before the term, such as `<Mail />` from lucide-react. |
| `span` | `number` |  | Columns taken by the pair in a grid. |

</template>
<template #flutter>

**`OhmyuiDescriptionList`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `List<OhmyuiDescription>` | Required | Pairs, in order. |
| `layout` | `.inline` `.stacked` `.grid` | `.inline` | Place of the values. |
| `columns` | `int` | `2` | Most columns of a grid. A grid that is not wide enough has less. |
| `appearance` | `.plain` `.divided` `.striped` | `.divided` | Look of the pairs. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the icons. |
| `size` | `.sm` `.md` `.lg` | `.md` | Size of the texts and of the spaces. |
| `title` | `String` | `''` | Title above the pairs. |
| `subtitle` | `String` | `''` | Text under the title. |
| `headingLevel` | `int` | `3` | Level of the title for screen readers, from 1 to 6. |
| `actions` | `List<Widget>` | `<Widget>[]` | Actions beside the title, such as an `OhmyuiButton`. Each one is as wide as its content. |
| `framed` | `bool` | `false` | Whether the list is in a frame like a card. |
| `emptyText` | `String` | `''` | Text of a pair without a value, in place of a dash that screen readers read as "Not provided". |
| `stackBelow` | `double` | `480` | Width in pixels below which the values beside their term go under it. |

**`OhmyuiDescription`**: Pair of a term and its value in an `OhmyuiDescriptionList`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `term` | `String` | Required | Term, such as "Email". |
| `value` | `String` | `''` | Value of the term. |
| `values` | `List<String>` | `<String>[]` | Values of a term that has more than one, each on its line. |
| `icon` | `Widget?` | `null` | Icon before the term, usually an `Icon`. |
| `span` | `int` | `1` | Columns that the pair takes in a grid. |
| `child` | `Widget?` | `null` | Widget in place of the value, such as an `OhmyuiBadge`. |

</template>
</PlatformTabs>
