<PlatformTabs>
<template #angular>

**`BadgeComponent`**, `ohmyui-badge`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `''` | Text of the badge. |
| `count` | `number` | `0` | Number shown instead of the label when greater than zero. |
| `maxCount` | `number` | `99` | Highest number shown: a larger count appears as `maxCount+`. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `ghost` `outline` `flat` `neutral` | `primary` | Color variant. |
| `size` | `xs` `sm` `md` `lg` | `md` | Size of the badge. |
| `shape` | `pill` `rounded` `square` | `pill` | Shape of the badge. |
| `icon` | `LucideIconData \| null` | `null` | Lucide icon shown next to the content. |
| `iconPosition` | `left` `right` | `left` | Side of the content where the icon sits. |
| `dot` | `boolean` | `false` | Whether a status dot is shown. Without label and count, the badge is only the dot. |
| `removable` | `boolean` | `false` | Whether the badge has a remove button. |
| `ariaLabel` | `string` | `''` | Accessible label. When empty, the label is used: set it for a badge without text, such as a dot or a counter. With `ariaLabel` the badge is an image named by it. |

| Output | Type | Description |
| --- | --- | --- |
| `removed` |  | Emitted when the remove button is clicked. |

</template>
<template #react>

**`OhmyuiBadge`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `''` | Text of the badge. |
| `count` | `number` | `0` | Counter shown instead of the label when greater than 0. |
| `maxCount` | `number` | `99` | Highest counter shown: a higher one is shown as `maxCount+`. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `ghost` `outline` `flat` `neutral` | `primary` | Color variant. |
| `size` | `xs` `sm` `md` `lg` | `md` | Size of the badge. |
| `shape` | `pill` `rounded` `square` | `pill` | Shape of the badge. |
| `icon` | `ReactNode` |  | Icon shown next to the label: a lucide-react icon, such as `<Star />`. |
| `iconPosition` | `left` `right` | `left` | Side of the label where the icon sits. |
| `dot` | `boolean` | `false` | Whether the badge shows a status dot. Without a label and a counter the badge is only the dot: set `ariaLabel` too. |
| `removable` | `boolean` | `false` | Whether the badge has a button that removes it. |
| `ariaLabel` | `string` | `''` | Accessible label. When set, the badge is an image named by it, or a status when it is removable. |
| `ref` | `Ref<HTMLSpanElement>` |  | Element of the badge inside the host element. |

| Callback | Type | Description |
| --- | --- | --- |
| `onRemoved` | `() => void` | Called when the remove button is clicked. |

</template>
<template #flutter>

**`OhmyuiBadge`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `String` | `''` | Text of the badge. |
| `count` | `int` | `0` | Number shown instead of the label when greater than zero. |
| `maxCount` | `int` | `99` | Highest number shown: a larger count appears as `maxCount+`. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.ghost` `.outline` `.flat` `.neutral` | `.primary` | Color variant. |
| `size` | `.xs` `.sm` `.md` `.lg` | `.md` | Size of the badge. |
| `shape` | `.pill` `.rounded` `.square` | `.pill` | Shape of the badge. |
| `icon` | `Widget?` | `null` | Icon next to the label, usually an `Icon`. The badge gives it its size and its color. |
| `iconPosition` | `.start` `.end` | `.start` | Side of the label where the icon is. |
| `dot` | `bool` | `false` | Whether a status dot is shown. Without a label and a count, the badge is only the dot. |
| `semanticLabel` | `String` | `''` | Name that screen readers read. When empty, the visible text: set it for a badge without text, such as a dot, or for a counter. |

| Callback | Type | Description |
| --- | --- | --- |
| `onRemoved` | `VoidCallback?` | Called when the remove button is pressed. When null, there is no button. |

</template>
</PlatformTabs>
