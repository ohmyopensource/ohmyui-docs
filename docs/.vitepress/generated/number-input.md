<PlatformTabs>
<template #angular>

**`NumberInputComponent`**, `ohmyui-number-input`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `''` | Text above the field. |
| `ariaLabel` | `string` | `''` | Accessible name of the field when it has no label. |
| `placeholder` | `string` | `''` | Text shown while the field is empty. |
| `hint` | `string` | `''` | Help text below the field. |
| `errorMessage` | `string` | `''` | Error message below the field; it sets the error state. |
| `successMessage` | `string` | `''` | Success message below the field; it sets the success state. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` | `primary` | Color of the focused field. |
| `appearance` | `outline` `filled` `ghost` | `outline` | Look of the field. |
| `size` | `xs` `sm` `md` `lg` `xl` | `md` | Size of the field. |
| `controls` | `sides` `end` `none` | `sides` | Place of the buttons that decrease and increase the value. |
| `min` | `number \| null` | `null` | Lowest value, or null for none. |
| `max` | `number \| null` | `null` | Highest value, or null for none. |
| `step` | `number` | `1` | Amount added or removed by the buttons and the arrow keys. |
| `precision` | `number \| null` | `null` | Number of decimals: the value is rounded to it and always shown with it. Null keeps the typed decimals and shows at least those of `step`. |
| `prefix` | `string` | `''` | Text before the number, such as a currency. |
| `suffix` | `string` | `''` | Text after the number, such as a unit. |
| `disabled` | `boolean` | `false` | Whether the field is disabled. |
| `readonly` | `boolean` | `false` | Whether the value can be read but not changed. |
| `required` | `boolean` | `false` | Whether the field must have a value. |
| `name` | `string` | `''` | `name` of the native input. |
| `inputId` | `string` |  | Id of the native input, unique on the page. |
| `value` | `number \| null` | `null` | Current value, or null when the field is empty. |

| Output | Type | Description |
| --- | --- | --- |
| `valueChange` | `number \| null` | Emitted when the value changes. |

</template>
<template #react>

**`OhmyuiNumberInput`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `''` | Text above the field. |
| `ariaLabel` | `string` | `''` | Accessible name of the field when it has no label. |
| `placeholder` | `string` | `''` | Text shown while the field is empty. |
| `hint` | `string` | `''` | Help text below the field. |
| `errorMessage` | `string` | `''` | Error message below the field; it sets the error state. |
| `successMessage` | `string` | `''` | Success message below the field; it sets the success state. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` | `primary` | Color of the focused field. |
| `appearance` | `outline` `filled` `ghost` | `outline` | Look of the field. |
| `size` | `xs` `sm` `md` `lg` `xl` | `md` | Size of the field. |
| `controls` | `sides` `end` `none` | `sides` | Place of the buttons that decrease and increase the value. |
| `min` | `number \| null` | `null` | Lowest value, or null for none. |
| `max` | `number \| null` | `null` | Highest value, or null for none. |
| `step` | `number` | `1` | Amount added or removed by the buttons and the arrow keys. |
| `precision` | `number \| null` | `null` | Number of decimals: the value is rounded to it and always shown with it. Null keeps the typed decimals and shows at least those of `step`. |
| `prefix` | `string` | `''` | Text before the number, such as a currency. |
| `suffix` | `string` | `''` | Text after the number, such as a unit. |
| `disabled` | `boolean` | `false` | Whether the field is disabled. |
| `readonly` | `boolean` | `false` | Whether the value can be read but not changed. |
| `required` | `boolean` | `false` | Whether the field must have a value. |
| `name` | `string` | `''` | Key of the value in the form data, where the number always has a point as the decimal separator. |
| `inputId` | `string` | `''` | Id of the native input. When empty, an id unique on the page is used. |
| `value` | `number \| null` |  | Current value, or null for an empty field, set by the application together with `onValueChange`. Leave it out to let the field keep its value. |
| `defaultValue` | `number \| null` | `null` | Starting value when `value` is left out. The reset of the form brings the field back to it. |
| `ref` | `Ref<HTMLInputElement>` |  | Native input. |

| Callback | Type | Description |
| --- | --- | --- |
| `onValueChange` | `(value: number \| null) => void` | Called with the value, or null for an empty field, when it changes. |

</template>
<template #flutter>

**`OhmyuiNumberInput`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `String` | `''` | Text above the field. |
| `semanticLabel` | `String` | `''` | Name that screen readers read without a `label`. |
| `placeholder` | `String` | `''` | Text shown in the empty field. |
| `hint` | `String` | `''` | Help text below the field. An error or success message replaces it. |
| `errorMessage` | `String` | `''` | Error message below the field. When set, the field is in the error state. |
| `successMessage` | `String` | `''` | Success message below the field. When set without an error message, the field is in the success state. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` | `.primary` | Color of the border and of the focus ring when the field has the focus. |
| `appearance` | `.outline` `.filled` `.ghost` | `.outline` | Look of the field. |
| `size` | `.xs` `.sm` `.md` `.lg` `.xl` | `.md` | Size of the field. |
| `controls` | `.sides` `.end` `.none` | `.sides` | Place of the buttons that decrease and increase the value. |
| `min` | `num?` | `null` | Lowest value. |
| `max` | `num?` | `null` | Highest value. |
| `step` | `num` | `1` | Amount that the buttons and the arrows add or take away. |
| `precision` | `int?` | `null` | Number of decimals of the value, which is rounded to it. When null, the field keeps the decimals that the user types, and shows at least the ones of the `step`. |
| `prefix` | `String` | `''` | Text before the number, such as a currency. |
| `suffix` | `String` | `''` | Text after the number, such as a unit. |
| `disabled` | `bool` | `false` | Whether the field is disabled. It is also disabled when its group is, or without `onChanged`. |
| `readOnly` | `bool` | `false` | Whether the value can be selected but not changed. |
| `required` | `bool` | `false` | Whether the field is required. |
| `focusNode` | `FocusNode?` | `null` | Focus of the field. |
| `autofocus` | `bool` | `false` | Whether the field takes the focus when it appears. |
| `value` | `num?` | Required | Current value, or null when the field is empty. |

| Callback | Type | Description |
| --- | --- | --- |
| `onChanged` | `ValueChanged<num?>?` | Called with the value when the user changes it. |

</template>
</PlatformTabs>
