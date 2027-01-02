<PlatformTabs>
<template #angular>

**`InputComponent`**, `ohmyui-input`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `text` `email` `password` `tel` `number` `url` `search` `textarea` `select` | `text` | Kind of field. |
| `label` | `string` | `''` | Text of the label above the field. |
| `placeholder` | `string` | `''` | Text shown in the empty field. |
| `hint` | `string` | `''` | Help text below the field. An error or success message replaces it. |
| `errorMessage` | `string` | `''` | Error message below the field. When set, the field is in the error state. |
| `successMessage` | `string` | `''` | Success message below the field. When set without an error message, the field is in the success state. |
| `options` | `InputSelectOption[]` | `[]` | Options of a select. |
| `selectPlaceholder` | `string` | `''` | Text of the empty first option of a select. When empty, the text of the current language is used. |
| `variant` | `primary` `secondary` `success` `warning` `error` `info` | `primary` | Color of the border and the focus ring when focused. |
| `size` | `sm` `md` `lg` | `md` | Size of the field. |
| `fullWidth` | `boolean` | `true` | Whether the field fills the width of its container. |
| `iconLeft` | `LucideIconData \| null` | `null` | Lucide icon shown before the value. |
| `iconRight` | `LucideIconData \| null` | `null` | Lucide icon shown after the value, in place of the status icon. The password toggle and the clear button hide it. |
| `prefix` | `string` | `''` | Text shown before the value, such as `https://`. |
| `suffix` | `string` | `''` | Text shown after the value, such as `kg`. |
| `clearable` | `boolean` | `false` | Whether a clear button is shown when the field has a value. |
| `disabled` | `boolean` | `false` | Whether the field is disabled. |
| `readonly` | `boolean` | `false` | Whether the field is read-only. |
| `required` | `boolean` | `false` | Whether the field is required in its form. |
| `rows` | `number` | `4` | Number of visible lines of a textarea. |
| `autocomplete` | `string` | `off` | `autocomplete` of the native field. |
| `inputId` | `string` |  | Id of the native field, unique on the page by default. |
| `min` | `string \| number` | `''` | `min` of the native input. When empty, the attribute is left out. |
| `max` | `string \| number` | `''` | `max` of the native input. When empty, the attribute is left out. |
| `minLength` | `number` | `0` | Minimum number of characters. 0 sets no minimum. |
| `maxLength` | `number` | `0` | Maximum number of characters. 0 sets no maximum. |
| `pattern` | `string` | `''` | `pattern` of the native input. When empty, the attribute is left out. |

| Output | Type | Description |
| --- | --- | --- |
| `inputChange` | `string \| number` | Emitted with the new value when the user changes it, also with an empty value when the clear button is clicked. |
| `inputFocus` | `FocusEvent` | Emitted when the field receives focus. |
| `inputBlur` | `FocusEvent` | Emitted when the field loses focus. |
| `inputEnter` | `KeyboardEvent` | Emitted when Enter is pressed in a native input. |
| `cleared` |  | Emitted when the clear button is clicked. |

**`InputSelectOption`**: Option of an input of type `select`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | Required | Text of the option. |
| `value` | `string \| number` | Required | Value of the option. |
| `disabled` | `boolean` |  | Whether the option is disabled. |

</template>
<template #react>

**`OhmyuiInput`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `text` `email` `password` `tel` `number` `url` `search` `textarea` `select` | `text` | Kind of field. |
| `label` | `string` | `''` | Text of the label above the field. |
| `placeholder` | `string` | `''` | Text shown in the empty field. |
| `hint` | `string` | `''` | Help text below the field. An error or success message replaces it. |
| `errorMessage` | `string` | `''` | Error message below the field. When set, the field is in the error state. |
| `successMessage` | `string` | `''` | Success message below the field. When set without an error message, the field is in the success state. |
| `options` | `OhmyuiInputSelectOption[]` | `[]` | Options of a select. |
| `selectPlaceholder` | `string` | `''` | Text of the empty first option of a select. When empty, the text of the current language is used. |
| `variant` | `primary` `secondary` `success` `warning` `error` `info` | `primary` | Color of the border and the focus ring when focused. |
| `size` | `sm` `md` `lg` | `md` | Size of the field. |
| `fullWidth` | `boolean` | `true` | Whether the field fills the width of its container. |
| `iconLeft` | `ReactNode` | `null` | Icon shown before the value, such as `<Search />` from lucide-react. |
| `iconRight` | `ReactNode` | `null` | Icon shown after the value, in place of the status icon. The password toggle and the clear button hide it. |
| `prefix` | `string` | `''` | Text shown before the value, such as `https://`. |
| `suffix` | `string` | `''` | Text shown after the value, such as `kg`. |
| `clearable` | `boolean` | `false` | Whether a clear button is shown when the field has a value. |
| `disabled` | `boolean` | `false` | Whether the field is disabled. |
| `readonly` | `boolean` | `false` | Whether the field is read-only. |
| `required` | `boolean` | `false` | Whether the field is required in its form. |
| `rows` | `number` | `4` | Number of visible lines of a textarea. |
| `autocomplete` | `string` | `off` | `autocomplete` of the native field. |
| `inputId` | `string` | `''` | Id of the native field. When empty, an id unique on the page is used. |
| `min` | `string \| number` | `''` | `min` of the native input. When empty, the attribute is left out. |
| `max` | `string \| number` | `''` | `max` of the native input. When empty, the attribute is left out. |
| `minLength` | `number` | `0` | Minimum number of characters. 0 sets no minimum. |
| `maxLength` | `number` | `0` | Maximum number of characters. 0 sets no maximum. |
| `pattern` | `string` | `''` | `pattern` of the native input. When empty, the attribute is left out. |
| `value` | `string \| number` |  | Value of the field, set by the application together with `onInputChange`. Leave it out to let the field keep its value. |
| `defaultValue` | `string \| number` | `''` | Starting value of the field when `value` is left out. The reset of the form brings the field back to this value. |
| `name` | `string` | `''` | `name` of the native field, the key of the value in the form data. |
| `ref` | `Ref<FieldElement>` |  | Native input, textarea or select. |

| Callback | Type | Description |
| --- | --- | --- |
| `onInputChange` | `(value: string) => void` | Called with the new value when the user changes it, also with an empty value when the clear button is clicked. |
| `onInputFocus` | `(event: FocusEvent<FieldElement>) => void` | Called when the field receives focus. |
| `onInputBlur` | `(event: FocusEvent<FieldElement>) => void` | Called when the field loses focus. |
| `onInputEnter` | `(event: KeyboardEvent<HTMLInputElement>) => void` | Called when Enter is pressed in a native input. |
| `onCleared` | `() => void` | Called when the clear button is clicked. |

**`OhmyuiInputSelectOption`**: Option of an input of type `select`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | Required | Text of the option. |
| `value` | `string \| number` | Required | Value of the option. |
| `disabled` | `boolean` |  | Whether the option is disabled. |

</template>
<template #flutter>

**`OhmyuiInput`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `.text` `.email` `.password` `.tel` `.number` `.url` `.search` `.textarea` | `.text` | Kind of text. |
| `label` | `String` | `''` | Text above the field. |
| `placeholder` | `String` | `''` | Text shown in the empty field. Without a `label`, it is also the name that screen readers read. |
| `hint` | `String` | `''` | Help text below the field. An error or success message replaces it. |
| `errorMessage` | `String` | `''` | Error message below the field. When set, the field is in the error state. |
| `successMessage` | `String` | `''` | Success message below the field. When set without an error message, the field is in the success state. |
| `variant` | `.primary` `.secondary` `.success` `.warning` `.error` `.info` | `.primary` | Color of the border and of the focus ring when the field has the focus. |
| `size` | `.sm` `.md` `.lg` | `.md` | Size of the field. |
| `iconStart` | `Widget?` | `null` | Icon before the text, usually an `Icon`. The field gives it its size and its color. |
| `iconEnd` | `Widget?` | `null` | Icon after the text, in place of the one of the validation state. The password toggle and the clear button hide it. |
| `prefix` | `String` | `''` | Text before the value, such as `https://`. |
| `suffix` | `String` | `''` | Text after the value, such as `kg`. |
| `clearable` | `bool` | `false` | Whether a button clears the field when it has a value. |
| `disabled` | `bool` | `false` | Whether the field is disabled. It is also disabled when its group is. |
| `readOnly` | `bool` | `false` | Whether the text can be selected but not changed. |
| `required` | `bool` | `false` | Whether the field is required. |
| `rows` | `int` | `4` | Number of visible lines of a `OhmyuiInputType.textarea`. |
| `maxLength` | `int?` | `null` | Highest number of characters. |
| `inputFormatters` | `List<TextInputFormatter>` | `<TextInputFormatter>[]` | Rules that change the text while the user writes it. |
| `autofillHints` | `Iterable<String>?` | `null` | What the field asks for, for the password manager and the address book: some of the `AutofillHints`. |
| `textCapitalization` | `TextCapitalization` | `TextCapitalization.none` | Letters that the keyboard of a phone writes in uppercase. |
| `textInputAction` | `TextInputAction?` | `null` | Button of the keyboard of a phone that confirms the text. |
| `value` | `String?` | `null` | Text of the field. The field shows it when it changes, and keeps what the user writes after. |
| `controller` | `TextEditingController?` | `null` | Text and selection of the field. |
| `focusNode` | `FocusNode?` | `null` | Focus of the field. |
| `autofocus` | `bool` | `false` | Whether the field takes the focus when it appears. |

| Callback | Type | Description |
| --- | --- | --- |
| `onChanged` | `ValueChanged<String>?` | Called with the text when the user changes it, also with an empty one when the clear button is pressed. |
| `onSubmitted` | `ValueChanged<String>?` | Called with the text when the user confirms it with Enter or with the button of the keyboard. |
| `onCleared` | `VoidCallback?` | Called when the clear button is pressed. |

</template>
</PlatformTabs>
