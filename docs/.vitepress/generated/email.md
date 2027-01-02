<PlatformTabs>
<template #angular>

**`EmailComponent`**, `ohmyui-email`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `email` | `string` | Required | Email address of the link, also shown when `label` is empty. |
| `label` | `string` | `''` | Text shown instead of the address. |
| `subject` | `string` | `''` | Subject prefilled in the email. |
| `body` | `string` | `''` | Body prefilled in the email. |
| `variant` | `primary` `secondary` `neutral` `ghost` | `primary` | Color variant. |
| `size` | `sm` `md` `lg` | `md` | Size of the text and the icon. |
| `showIcon` | `boolean` | `true` | Whether the envelope icon is shown. |
| `underline` | `boolean` | `true` | Whether the text is underlined on hover. |

</template>
<template #react>

**`OhmyuiEmail`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `email` | `string` | Required | Email address of the link, also shown when `label` is empty. |
| `label` | `string` | `''` | Text shown instead of the address. |
| `subject` | `string` | `''` | Subject prefilled in the email. |
| `body` | `string` | `''` | Body prefilled in the email. |
| `variant` | `primary` `secondary` `neutral` `ghost` | `primary` | Color variant. |
| `size` | `sm` `md` `lg` | `md` | Size of the text and the icon. |
| `showIcon` | `boolean` | `true` | Whether the envelope icon is shown. |
| `underline` | `boolean` | `true` | Whether the text is underlined on hover. |
| `ref` | `Ref<HTMLAnchorElement>` |  | Link element inside the host element. |

</template>
<template #flutter>

**`OhmyuiEmail`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `email` | `String` | Required | Address, also shown when `label` is empty. |
| `label` | `String` | `''` | Text shown instead of the address. |
| `subject` | `String` | `''` | Subject of the email. |
| `body` | `String` | `''` | Body of the email. |
| `variant` | `.primary` `.secondary` `.neutral` `.ghost` | `.primary` | Color variant. |
| `size` | `.sm` `.md` `.lg` | `.md` | Size of the text and of the icon. |
| `showIcon` | `bool` | `true` | Whether the envelope icon is shown. |
| `underline` | `bool` | `true` | Whether the text is underlined under the mouse. |

</template>
</PlatformTabs>
