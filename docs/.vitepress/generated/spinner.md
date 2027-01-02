<PlatformTabs>
<template #angular>

**`SpinnerComponent`**, `ohmyui-spinner`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` `current` | `primary` | Color of the ring. |
| `size` | `xs` `sm` `md` `lg` `xl` | `md` | Size of the ring and of the label. |
| `label` | `string` | `''` | Visible text next to the ring. Empty for the ring alone. |
| `labelPosition` | `end` `bottom` | `end` | Side of the ring where the label sits. |
| `ariaLabel` | `string` | `''` | Loading message for screen readers, in place of the default one. Read only when there is no label. |
| `decorative` | `boolean` | `false` | Whether the spinner is hidden from screen readers. Set it when an element around the spinner already announces the loading state. |

</template>
<template #react>

**`OhmyuiSpinner`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` `current` | `primary` | Color of the ring. |
| `size` | `xs` `sm` `md` `lg` `xl` | `md` | Size of the ring and of the label. |
| `label` | `string` | `''` | Visible text next to the ring. Empty for the ring alone. |
| `labelPosition` | `end` `bottom` | `end` | Side of the ring where the label sits. |
| `ariaLabel` | `string` | `''` | Loading message for screen readers, in place of the default one. Read only when there is no label. |
| `decorative` | `boolean` | `false` | Whether the spinner is hidden from screen readers. Set it when an element around the spinner already announces the loading state. |
| `className` | `string` |  | CSS class of the host element, for the layout around the spinner. |

</template>
<template #flutter>

**`OhmyuiSpinner`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` `.current` | `.primary` | Color of the ring. |
| `size` | `.xs` `.sm` `.md` `.lg` `.xl` | `.md` | Size of the ring and of the label. |
| `label` | `String` | `''` | Text next to the ring. |
| `labelPosition` | `.end` `.bottom` | `.end` | Side of the ring where the label is. |
| `semanticLabel` | `String` | `''` | Loading message that screen readers read without a `label`. When empty, the one of the language. |

</template>
</PlatformTabs>
