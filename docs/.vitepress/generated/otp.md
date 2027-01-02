<PlatformTabs>
<template #angular>

**`OtpComponent`**, `ohmyui-otp`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null \| undefined` | `''` | The code typed so far. |
| `length` | `number` | `6` | Number of characters of the code. |
| `groupSize` | `number` | `0` | Number of boxes in a group, with a dash between the groups (3 shows `123-456`); 0 for no groups. |
| `mode` | `numeric` `alphanumeric` | `numeric` | Characters that the code accepts. |
| `masked` | `boolean` | `false` | Whether the characters are hidden, as in a password. |
| `label` | `string` | `''` | Label above the boxes. |
| `ariaLabel` | `string` | `''` | Accessible name of the field when it has no label. |
| `hint` | `string` | `''` | Help text below the boxes. |
| `errorMessage` | `string` | `''` | Error message below the boxes; it sets the error state. |
| `successMessage` | `string` | `''` | Success message below the boxes; it sets the success state. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` | `primary` | Color of the box with the focus. |
| `appearance` | `outline` `filled` `ghost` | `outline` | Look of the boxes. |
| `size` | `xs` `sm` `md` `lg` `xl` | `md` | Size of the boxes. |
| `disabled` | `boolean` | `false` | Whether the field is disabled. |
| `required` | `boolean` | `false` | Whether a code is required; it adds a mark to the label. |
| `inputId` | `string` |  | Id of the native input, for the label and the messages. |

| Output | Type | Description |
| --- | --- | --- |
| `valueChange` | `string` | Emits the code when the user changes it. |
| `completed` | `string` | Emits the code when its last character is typed or pasted. |

</template>
<template #react>

**`OhmyuiOtp`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` |  | The code typed so far, set by the application together with `onValueChange`. Leave it out to let the field keep its code. |
| `defaultValue` | `string` | `''` | Code at the start when `value` is left out. The reset of the form brings the field back to it. |
| `length` | `number` | `6` | Number of characters of the code. |
| `groupSize` | `number` | `0` | Number of boxes in a group, with a dash between the groups (3 shows `123-456`); 0 for no groups. |
| `mode` | `numeric` `alphanumeric` | `numeric` | Characters that the code accepts. |
| `masked` | `boolean` | `false` | Whether the characters are hidden, as in a password. |
| `label` | `string` | `''` | Label above the boxes. |
| `ariaLabel` | `string` | `''` | Accessible name of the field when it has no label. |
| `hint` | `string` | `''` | Help text below the boxes. |
| `errorMessage` | `string` | `''` | Error message below the boxes; it sets the error state. |
| `successMessage` | `string` | `''` | Success message below the boxes; it sets the success state. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` | `primary` | Color of the box with the focus. |
| `appearance` | `outline` `filled` `ghost` | `outline` | Look of the boxes. |
| `size` | `xs` `sm` `md` `lg` `xl` | `md` | Size of the boxes. |
| `disabled` | `boolean` | `false` | Whether the field is disabled. |
| `required` | `boolean` | `false` | Whether a code is required; it adds a mark to the label. |
| `inputId` | `string` | `''` | Id of the native input. When empty, an id unique on the page is used. |
| `name` | `string` | `''` | `name` of the native input, the key of the code in the form data. |
| `ref` | `Ref<HTMLInputElement>` |  | Native input. |

| Callback | Type | Description |
| --- | --- | --- |
| `onValueChange` | `(value: string) => void` | Called with the code when the user changes it. |
| `onCompleted` | `(code: string) => void` | Called with the code when its last character is typed or pasted. |

</template>
<template #flutter>

**`OhmyuiOtp`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `String` | Required | Code typed so far. |
| `length` | `int` | `6` | Number of characters of the code. |
| `groupSize` | `int` | `0` | Number of boxes in a group, with a dash between the groups. With 0 there are no groups. |
| `mode` | `.numeric` `.alphanumeric` | `.numeric` | Characters that the code accepts. |
| `masked` | `bool` | `false` | Whether the characters are hidden, as in a password. |
| `label` | `String` | `''` | Text above the boxes. |
| `semanticLabel` | `String` | `''` | Name that screen readers read without a `label`. When empty, "Verification code" in the language of the application. |
| `hint` | `String` | `''` | Help text below the boxes. An error or success message replaces it. |
| `errorMessage` | `String` | `''` | Error message below the boxes. When set, the field is in the error state. |
| `successMessage` | `String` | `''` | Success message below the boxes. When set without an error message, the field is in the success state. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` | `.primary` | Color of the box with the focus. |
| `appearance` | `.outline` `.filled` `.ghost` | `.outline` | Look of the boxes. |
| `size` | `.xs` `.sm` `.md` `.lg` `.xl` | `.md` | Size of the boxes. |
| `required` | `bool` | `false` | Whether the code is required. |
| `disabled` | `bool` | `false` | Whether the field is disabled. It is also disabled when its group is, or without `onChanged`. |
| `focusNode` | `FocusNode?` | `null` | Focus of the field. |
| `autofocus` | `bool` | `false` | Whether the field takes the focus when it appears. |

| Callback | Type | Description |
| --- | --- | --- |
| `onChanged` | `ValueChanged<String>?` | Called with the code when the user changes it. |
| `onCompleted` | `ValueChanged<String>?` | Called with the code when it has all its characters. |

</template>
</PlatformTabs>
