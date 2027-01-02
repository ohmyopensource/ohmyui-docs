<PlatformTabs>
<template #angular>

**`AlertComponent`**, `ohmyui-alert`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `info` | Color of the alert, which tells the kind of message. |
| `appearance` | `soft` `outline` `filled` | `soft` | Style of the alert. |
| `title` | `string` | `''` | Title above the content. Empty for an alert without a title. |
| `icon` | `LucideIconData \| null` | `null` | Lucide icon of the tile. When null, the icon of the variant is used. |
| `hideIcon` | `boolean` | `false` | Whether the icon tile is hidden. |
| `dismissible` | `boolean` | `false` | Whether the alert has a dismiss button. |
| `visible` | `boolean` | `true` | Whether the alert is shown. Supports `[(visible)]`. |
| `live` | `auto` `assertive` `polite` `off` | `auto` | How screen readers announce the alert when it appears. |
| `closeLabel` | `string` | `''` | Label of the dismiss button, in place of the default one. |

| Output | Type | Description |
| --- | --- | --- |
| `visibleChange` | `boolean` | Emitted with the new visibility when the alert is dismissed. |
| `dismissed` |  | Emitted when the dismiss button is clicked. |

</template>
<template #react>

**`OhmyuiAlert`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `info` | Color of the alert, which tells the kind of message. |
| `appearance` | `soft` `outline` `filled` | `soft` | Style of the alert. |
| `title` | `string` | `''` | Title above the content. Empty for an alert without a title. |
| `icon` | `ReactNode` | `null` | Icon of the tile, such as `<Rocket />` from lucide-react. Without it the icon of the variant is used. |
| `hideIcon` | `boolean` | `false` | Whether the icon tile is hidden. |
| `dismissible` | `boolean` | `false` | Whether the alert has a dismiss button. |
| `visible` | `boolean` |  | Whether the alert is shown, set by the application together with `onVisibleChange`. Leave it out to let the alert hide itself when it is dismissed. |
| `live` | `auto` `assertive` `polite` `off` | `auto` | How screen readers announce the alert when it appears. |
| `closeLabel` | `string` | `''` | Label of the dismiss button, in place of the default one. |
| `actions` | `ReactNode` | `null` | Buttons or links below the content. |
| `children` | `ReactNode` |  | Text of the alert. |

| Callback | Type | Description |
| --- | --- | --- |
| `onVisibleChange` | `(visible: boolean) => void` | Called with the new visibility when the alert is dismissed. |
| `onDismissed` | `() => void` | Called when the dismiss button is clicked. |

</template>
<template #flutter>

**`OhmyuiAlert`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `String` | `''` | Title above the message. |
| `message` | `String` | `''` | Text of the alert. |
| `child` | `Widget?` | `null` | Other content, below the `message`. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.info` | Color, which tells the kind of message. |
| `appearance` | `.soft` `.outline` `.filled` | `.soft` | Look. |
| `icon` | `Widget?` | `null` | Icon, usually an `Icon`. When null, the one of the `variant`. |
| `showIcon` | `bool` | `true` | Whether the alert has an icon. |
| `actions` | `List<Widget>` | `<Widget>[]` | Buttons and links below the content, as wide as their labels. |
| `live` | `bool` | `true` | Whether screen readers read the alert as soon as it appears. Turn it off for an alert that is always in its page. |

| Callback | Type | Description |
| --- | --- | --- |
| `onDismissed` | `VoidCallback?` | Called when the dismiss button is pressed. When null, there is no button. |

</template>
</PlatformTabs>
