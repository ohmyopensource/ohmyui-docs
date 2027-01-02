<PlatformTabs>
<template #angular>

**`KbdComponent`**, `ohmyui-kbd`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `keys` | `string[]` | `[]` | Keys of a combination, such as `['Ctrl', 'K']`. Empty for one key taken from the content. |
| `separator` | `string` | `+` | Text between the keys of a combination. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `neutral` | Color of the key caps. |
| `size` | `xs` `sm` `md` `lg` | `md` | Size of the key caps. |

</template>
<template #react>

**`OhmyuiKbd`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `keys` | `string[]` | `[]` | Keys of a combination, such as `['Ctrl', 'K']`. Empty for one key taken from the content. |
| `separator` | `string` | `+` | Text between the keys of a combination. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `neutral` | Color of the key caps. |
| `size` | `xs` `sm` `md` `lg` | `md` | Size of the key caps. |
| `children` | `ReactNode` |  | Name of the key, when `keys` is empty. |

</template>
<template #flutter>

**`OhmyuiKbd`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `keys` | `List<String>` | Required | Text on each key. |
| `separator` | `String` | `+` | Text between the keys. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.neutral` | Color of the keys. |
| `size` | `.xs` `.sm` `.md` `.lg` | `.md` | Size of the keys. |
| `semanticLabel` | `String` | `''` | Text that screen readers read in place of the keys, for the ones with a symbol: "Command K" for `⌘` and `K`. |

</template>
</PlatformTabs>
