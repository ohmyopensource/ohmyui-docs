<PlatformTabs>
<template #angular>

**`ProgressComponent`**, `ohmyui-progress`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number \| null` | `0` | Amount of work done, from 0 to `max`. Null when the amount is unknown: the indicator moves without showing a value. |
| `max` | `number` | `100` | Amount of work of the whole task. |
| `shape` | `bar` `circle` | `bar` | Shape of the indicator. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the completed part. |
| `size` | `xs` `sm` `md` `lg` | `md` | Size of the indicator and of its texts. |
| `label` | `string` | `''` | Visible label, which names the progress bar. |
| `showValue` | `boolean` | `false` | Whether the percentage is shown: next to the label of a bar, inside a circle. |
| `valueText` | `string` | `''` | Value read by screen readers in place of the percentage, such as "3 of 10 files". |
| `ariaLabel` | `string` | `''` | Name for screen readers when there is no label, in place of the default one. |

</template>
<template #react>

**`OhmyuiProgress`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number \| null` | `0` | Amount of work done, from 0 to `max`. Null when the amount is unknown: the indicator moves without showing a value. |
| `max` | `number` | `100` | Amount of work of the whole task. |
| `shape` | `bar` `circle` | `bar` | Shape of the indicator. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the completed part. |
| `size` | `xs` `sm` `md` `lg` | `md` | Size of the indicator and of its texts. |
| `label` | `string` | `''` | Visible label, which names the progress bar. |
| `showValue` | `boolean` | `false` | Whether the percentage is shown: next to the label of a bar, inside a circle. |
| `valueText` | `string` | `''` | Value read by screen readers in place of the percentage, such as "3 of 10 files". |
| `ariaLabel` | `string` | `''` | Name for screen readers when there is no label, in place of the default one. |

</template>
<template #flutter>

**`OhmyuiProgress`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `double?` | Required | How much is done, from 0 to `max`. Null when nobody knows it. |
| `max` | `double` | `100` | The whole task. |
| `shape` | `.bar` `.circle` | `.bar` | Shape. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the part that is done. |
| `size` | `.xs` `.sm` `.md` `.lg` | `.md` | Size of the shape and of its texts. |
| `label` | `String` | `''` | Text above the bar or below the circle. |
| `showValue` | `bool` | `false` | Whether the percentage is shown: next to the label of a bar, inside a circle. |
| `valueText` | `String` | `''` | Value that screen readers read in place of the percentage, such as "3 of 10 files". |
| `semanticLabel` | `String` | `''` | Name that screen readers read without a `label`. When empty, "Progress" in the language of the application. |

</template>
</PlatformTabs>
