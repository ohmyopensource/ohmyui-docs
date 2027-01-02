<PlatformTabs>
<template #angular>

**`TooltipDirective`**, `[ohmyuiTooltip]`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `ohmyuiTooltip` | `string` | `''` | Text of the tooltip. Empty for no tooltip. |
| `tooltipSide` | `top` `bottom` `left` `right` | `top` | Side of the element where the tooltip opens. |
| `tooltipVariant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `neutral` | Color of the tooltip. |
| `tooltipDisabled` | `boolean` | `false` | Whether the tooltip is turned off. |
| `tooltipShowDelay` | `number` | `300` | Delay in milliseconds before the tooltip shows on mouse over. |
| `tooltipHideDelay` | `number` | `100` | Delay in milliseconds before the tooltip hides when the mouse leaves. |

</template>
<template #react>

**`OhmyuiTooltip`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | `''` | Text of the tooltip. Empty for no tooltip. |
| `side` | `top` `bottom` `left` `right` | `top` | Side of the element where the tooltip opens. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `neutral` | Color of the tooltip. |
| `disabled` | `boolean` | `false` | Whether the tooltip is turned off. |
| `showDelay` | `number` | `300` | Delay in milliseconds before the tooltip shows on mouse over. |
| `hideDelay` | `number` | `100` | Delay in milliseconds before the tooltip hides when the mouse leaves. |
| `children` | `ReactElement` | Required | Element that the tooltip describes, such as a Button. |

</template>
<template #flutter>

**`OhmyuiTooltip`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `String` | Required | Text of the tooltip. When empty, there is no tooltip. |
| `side` | `.top` `.bottom` `.start` `.end` | `.top` | Side of the control where the text is. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.neutral` | Color of the tooltip. |
| `disabled` | `bool` | `false` | Whether the tooltip is turned off. |
| `showDelay` | `Duration` | `Duration(milliseconds: 300)` | Time before the text shows when the mouse goes on the control. |
| `hideDelay` | `Duration` | `Duration(milliseconds: 100)` | Time before the text goes away when the mouse leaves. |
| `child` | `Widget` | Required | Control that the text describes. |

</template>
</PlatformTabs>
