<PlatformTabs>
<template #angular>

**`CopyButtonComponent`**, `ohmyui-copy-button`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `''` | Text to copy. |
| `label` | `string` | `''` | Text of the button; the text of the current language without it. |
| `copiedLabel` | `string` | `''` | Text of the button after a copy; the current language without it. |
| `showLabel` | `boolean` | `false` | Whether the text of the button is visible next to the icon. |
| `appearance` | `ghost` `outline` `filled` | `ghost` | Look of the button. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `neutral` | Color of the button. |
| `size` | `xs` `sm` `md` `lg` | `sm` | Size of the button. |
| `timeout` | `number` | `2000` | Time during which the button shows the result, in milliseconds. |
| `disabled` | `boolean` | `false` | Whether the button cannot be used. |

| Output | Type | Description |
| --- | --- | --- |
| `copied` | `string` | Emitted with the text copied. |
| `failed` | `unknown` | Emitted with the error when the copy fails. |

</template>
<template #react>

**`OhmyuiCopyButton`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `''` | Text to copy. |
| `label` | `string` | `''` | Text of the button; "Copy" by default. |
| `copiedLabel` | `string` | `''` | Text of the button after a copy; "Copied" by default. |
| `showLabel` | `boolean` | `false` | Whether the text of the button is visible next to the icon. |
| `appearance` | `ghost` `outline` `filled` | `ghost` | Look of the button. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `neutral` | Color of the button. |
| `size` | `xs` `sm` `md` `lg` | `sm` | Size of the button. |
| `timeout` | `number` | `2000` | Time during which the button shows the result, in milliseconds. |
| `disabled` | `boolean` | `false` | Whether the button cannot be used. |
| `className` | `string` |  | CSS class of the host element, for the layout around the button. |
| `ref` | `Ref<HTMLButtonElement>` |  | Native button. |

| Callback | Type | Description |
| --- | --- | --- |
| `onCopied` | `(value: string) => void` | Called with the text copied. |
| `onFailed` | `(error: unknown) => void` | Called with the error when the copy fails. |

</template>
<template #flutter>

**`OhmyuiCopyButton`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `String` | Required | Text to copy. |
| `label` | `String` | `''` | Text of the button, or its name for screen readers without `showLabel`. When empty, "Copy" in the language of the application. |
| `copiedLabel` | `String` | `''` | Text of the button after a copy. When empty, "Copied" in the language of the application. |
| `showLabel` | `bool` | `false` | Whether the text of the button is visible next to the icon. |
| `appearance` | `.ghost` `.outline` `.filled` | `.ghost` | Look of the button. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.neutral` | Color of the button. |
| `size` | `.xs` `.sm` `.md` `.lg` | `.sm` | Size of the button. |
| `timeout` | `Duration` | `Duration(seconds: 2)` | Time during which the button shows the result. |
| `disabled` | `bool` | `false` | Whether the button is disabled. |
| `focusNode` | `FocusNode?` | `null` | Focus of the button. |

| Callback | Type | Description |
| --- | --- | --- |
| `onCopied` | `ValueChanged<String>?` | Called with the text after it has been copied. |
| `onFailed` | `ValueChanged<Object>?` | Called with the error when the copy fails. |

</template>
</PlatformTabs>
