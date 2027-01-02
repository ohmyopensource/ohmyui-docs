<PlatformTabs>
<template #angular>

**`TypingIndicatorComponent`**, `ohmyui-typing-indicator`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `active` | `boolean` | `true` | Whether someone is writing. |
| `names` | `readonly string[]` | `[]` | Names of the people who are writing. |
| `showText` | `boolean` | `true` | Whether the text is visible next to the dots; screen readers read it. |
| `appearance` | `bubble` `plain` | `bubble` | Look of the indicator. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the dots. |
| `size` | `sm` `md` `lg` | `md` | Size of the dots and of the text. |

</template>
<template #react>

**`OhmyuiTypingIndicator`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `active` | `boolean` | `true` | Whether someone is writing. |
| `names` | `readonly string[]` | `[]` | Names of the people who are writing. |
| `showText` | `boolean` | `true` | Whether the text is visible next to the dots; screen readers read it. |
| `appearance` | `bubble` `plain` | `bubble` | Look of the indicator. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the dots. |
| `size` | `sm` `md` `lg` | `md` | Size of the dots and of the text. |
| `ref` | `Ref<HTMLDivElement>` |  | Live region with the dots and the text. |

</template>
<template #flutter>

**`OhmyuiTypingIndicator`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `active` | `bool` | `true` | Whether someone is writing. Without anyone the widget takes no space. |
| `names` | `List<String>` | `<String>[]` | Names of the people who are writing. |
| `showText` | `bool` | `true` | Whether the text is next to the dots. Screen readers always read it. |
| `appearance` | `.bubble` `.plain` | `.bubble` | Look of the dots. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the dots. |
| `size` | `.sm` `.md` `.lg` | `.md` | Size of the dots and of the text. |

</template>
</PlatformTabs>
