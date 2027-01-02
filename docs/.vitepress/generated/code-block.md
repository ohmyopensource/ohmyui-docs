<PlatformTabs>
<template #angular>

**`CodeBlockComponent`**, `ohmyui-code-block`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `code` | `string` | `''` | Code to show. |
| `language` | `string` | `''` | Language of the code, as `ts`, `html` or `bash`. |
| `filename` | `string` | `''` | Name of the file shown in the header. |
| `label` | `string` | `''` | Name of the block for screen readers when it scrolls; "Code: " and the file or the language without it. |
| `lineNumbers` | `boolean` | `false` | Whether the lines show their numbers. |
| `startLine` | `number` | `1` | Number of the first line. |
| `highlight` | `readonly number[]` | `[]` | Numbers of the highlighted lines, counted from `startLine`. |
| `wrap` | `boolean` | `false` | Whether long lines wrap instead of scrolling sideways. |
| `maxHeight` | `string` | `''` | CSS height after which the code scrolls, as `320px`. |
| `copyable` | `boolean` | `true` | Whether the header shows the copy button. |

| Output | Type | Description |
| --- | --- | --- |
| `copied` | `string` | Emitted with the code copied by the button. |

</template>
<template #react>

**`OhmyuiCodeBlock`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `code` | `string` | `''` | Code to show. |
| `language` | `string` | `''` | Language of the code, as `ts`, `html` or `bash`. |
| `filename` | `string` | `''` | Name of the file shown in the header. |
| `label` | `string` | `''` | Name of the block for screen readers when it scrolls; "Code: " and the file or the language without it. |
| `lineNumbers` | `boolean` | `false` | Whether the lines show their numbers. |
| `startLine` | `number` | `1` | Number of the first line. |
| `highlight` | `readonly number[]` | `[]` | Numbers of the highlighted lines, counted from `startLine`. |
| `wrap` | `boolean` | `false` | Whether long lines wrap instead of scrolling sideways. |
| `maxHeight` | `string` | `''` | CSS height after which the code scrolls, as `320px`. |
| `copyable` | `boolean` | `true` | Whether the header shows the copy button. |
| `ref` | `Ref<HTMLDivElement>` |  | Element around the header and the code, inside the host element. |

| Callback | Type | Description |
| --- | --- | --- |
| `onCopied` | `(code: string) => void` | Called with the code copied by the button. |

</template>
<template #flutter>

**`OhmyuiCodeBlock`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `code` | `String` | Required | Code to show. The last line break is left out. |
| `language` | `String` | `''` | Language of the code, such as `ts`, `html` or `bash`. |
| `filename` | `String` | `''` | Name of the file in the header. |
| `semanticLabel` | `String` | `''` | Name of the block for screen readers. When empty, "Code: " in the language of the application, with the file or the language. |
| `lineNumbers` | `bool` | `false` | Whether the lines show their numbers. |
| `startLine` | `int` | `1` | Number of the first line. |
| `highlight` | `Set<int>` | `<int>{}` | Numbers of the highlighted lines, counted from `startLine`. |
| `wrap` | `bool` | `false` | Whether the long lines wrap, instead of scrolling sideways. |
| `maxHeight` | `double?` | `null` | Height after which the code scrolls, without the header. |
| `copyable` | `bool` | `true` | Whether the header shows the copy button. |

| Callback | Type | Description |
| --- | --- | --- |
| `onCopied` | `ValueChanged<String>?` | Called with the code after the button has copied it. |

</template>
</PlatformTabs>
