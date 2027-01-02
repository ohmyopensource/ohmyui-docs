<PlatformTabs>
<template #angular>

**`ComboboxComponent`**, `ohmyui-combobox`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `ComboboxOption[] \| null \| undefined` | `[]` | Options, in the order of the list; grouped options gather in groups. |
| `value` | `ComboboxValue \| null \| undefined` | `null` | Chosen value: the value of an option, or the typed text with `allowCustom`. `null` when nothing is chosen. |
| `filter` | `contains` `startsWith` `none` | `contains` | How the typed text filters the options. |
| `label` | `string` | `''` | Label above the field. |
| `ariaLabel` | `string` | `''` | Accessible name of the field when it has no label. |
| `placeholder` | `string` | `''` | Text of the empty field. |
| `hint` | `string` | `''` | Help text below the field. |
| `errorMessage` | `string` | `''` | Error message below the field; it sets the error state. |
| `successMessage` | `string` | `''` | Success message below the field; it sets the success state. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` | `primary` | Color of the focused field and of the check of the chosen option. |
| `appearance` | `outline` `filled` `ghost` | `outline` | Look of the field. |
| `size` | `xs` `sm` `md` `lg` `xl` | `md` | Size of the field and of the list. |
| `allowCustom` | `boolean` | `false` | Whether a text that matches no option becomes the value. |
| `clearable` | `boolean` | `false` | Whether a button clears the value and the text. |
| `disabled` | `boolean` | `false` | Whether the combobox is disabled. |
| `required` | `boolean` | `false` | Whether a value is required; it adds a mark to the label. |
| `loading` | `boolean` | `false` | Whether the options are loading: the list shows a loading row. |
| `minLength` | `number` | `0` | Number of typed characters before the list opens while typing. |
| `debounce` | `number` | `300` | Pause in milliseconds after the last key before `searchChange`. |
| `maxHeight` | `number` | `280` | Maximum height of the list in pixels. |
| `comboboxId` | `string` |  | Id of the field, for the label and the messages. |

| Output | Type | Description |
| --- | --- | --- |
| `valueChange` | `ComboboxValue \| null` | Emits the value when the user changes it. |
| `optionChange` | `ComboboxOption \| null` | Emits the chosen option, or null for free text or no value. |
| `searchChange` | `string` | Emits the typed text after a pause, to load the options from a server. |
| `cleared` |  | Emits when the clear button or Escape clears the value. |
| `opened` |  | Emits when the list opens. |
| `closed` |  | Emits when the list closes. |

**`ComboboxOption`**: Option of a combobox.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | Required | Text of the option, shown in the field once chosen. |
| `value` | `ComboboxValue` | Required | Value of the option, emitted with its type. |
| `description` | `string` |  | Second line of the option, in a smaller and lighter text. |
| `disabled` | `boolean` |  | Whether the option cannot be chosen. |
| `group` | `string` |  | Name of the group of the option. |

</template>
<template #react>

**`OhmyuiCombobox`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `OhmyuiComboboxOption[]` | `[]` | Options, in the order of the list; grouped options gather in groups. |
| `value` | `OhmyuiComboboxValue \| null` |  | Chosen value, the value of an option or the typed text with `allowCustom`, or `null` when nothing is chosen, set by the application together with `onValueChange`. Leave it out to let the combobox keep its value. |
| `defaultValue` | `OhmyuiComboboxValue \| null` | `null` | Value chosen at the start when `value` is left out. The reset of the form brings the combobox back to it. |
| `filter` | `contains` `startsWith` `none` | `contains` | How the typed text filters the options. |
| `label` | `string` | `''` | Label above the field. |
| `ariaLabel` | `string` | `''` | Accessible name of the field when it has no label. |
| `placeholder` | `string` | `''` | Text of the empty field. |
| `hint` | `string` | `''` | Help text below the field. |
| `errorMessage` | `string` | `''` | Error message below the field; it sets the error state. |
| `successMessage` | `string` | `''` | Success message below the field; it sets the success state. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` | `primary` | Color of the focused field and of the check of the chosen option. |
| `appearance` | `outline` `filled` `ghost` | `outline` | Look of the field. |
| `size` | `xs` `sm` `md` `lg` `xl` | `md` | Size of the field and of the list. |
| `allowCustom` | `boolean` | `false` | Whether a text that matches no option becomes the value. |
| `clearable` | `boolean` | `false` | Whether a button clears the value and the text. |
| `disabled` | `boolean` | `false` | Whether the combobox is disabled. |
| `required` | `boolean` | `false` | Whether a value is required; it adds a mark to the label. |
| `loading` | `boolean` | `false` | Whether the options are loading: the list shows a loading row. |
| `minLength` | `number` | `0` | Number of typed characters before the list opens while typing. |
| `debounce` | `number` | `300` | Pause in milliseconds after the last key before `onSearchChange`. |
| `maxHeight` | `number` | `280` | Maximum height of the list in pixels. |
| `comboboxId` | `string` | `''` | Id of the field. When empty, an id unique on the page is used. |
| `name` | `string` | `''` | Key of the value in the form data, left out when nothing is chosen. |
| `ref` | `Ref<HTMLInputElement>` |  | Native input. |

| Callback | Type | Description |
| --- | --- | --- |
| `onValueChange` | `(value: OhmyuiComboboxValue \| null) => void` | Called with the value when the user changes it. |
| `onOptionChange` | `(option: OhmyuiComboboxOption \| null) => void` | Called with the chosen option, or null for free text or no value. |
| `onSearchChange` | `(text: string) => void` | Called with the typed text after a pause, to load the options from a server. |
| `onCleared` | `() => void` | Called when the clear button or Escape clears the value. |
| `onOpened` | `() => void` | Called when the list opens. |
| `onClosed` | `() => void` | Called when the list closes. |

**`OhmyuiComboboxOption`**: Option of a combobox.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | Required | Text of the option, shown in the field once chosen. |
| `value` | `OhmyuiComboboxValue` | Required | Value of the option, passed to `onValueChange` with its type. |
| `description` | `string` |  | Second line of the option, in a smaller and lighter text. |
| `disabled` | `boolean` |  | Whether the option cannot be chosen. |
| `group` | `string` |  | Name of the group of the option. |

</template>
<template #flutter>

**`OhmyuiCombobox`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `List<OhmyuiComboboxOption<T>>` | Required | Options, in the order of the list. The ones of a group go together. |
| `value` | `T?` | Required | Chosen value, or null when nothing is chosen. |
| `filter` | `.contains` `.startsWith` `.none` | `.contains` | How the typed text filters the options. |
| `label` | `String` | `''` | Text above the field. |
| `semanticLabel` | `String` | `''` | Name that screen readers read without a `label`. |
| `placeholder` | `String` | `''` | Text shown in the empty field. |
| `hint` | `String` | `''` | Help text below the field. An error or success message replaces it. |
| `errorMessage` | `String` | `''` | Error message below the field. When set, the field is in the error state. |
| `successMessage` | `String` | `''` | Success message below the field. When set without an error message, the field is in the success state. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` | `.primary` | Color of the focused field and of the chosen option. |
| `appearance` | `.outline` `.filled` `.ghost` | `.outline` | Look of the field. |
| `size` | `.xs` `.sm` `.md` `.lg` `.xl` | `.md` | Size of the field and of the list. |
| `createValue` | `T Function(String text)?` | `null` | Makes a value of a text that is not an option. The field shows that value as its `toString`. When null, only the options can be chosen. |
| `clearable` | `bool` | `false` | Whether a button clears the value and the text. |
| `disabled` | `bool` | `false` | Whether the combobox is disabled. It is also disabled when its group is, or without `onChanged`. |
| `required` | `bool` | `false` | Whether a value is required. |
| `loading` | `bool` | `false` | Whether other options are loading: the list tells it. |
| `minLength` | `int` | `0` | Number of typed letters from which the list opens. |
| `searchDebounce` | `Duration` | `Duration(milliseconds: 300)` | Pause after the last letter before `onSearchChanged`. |
| `maxHeight` | `double` | `280` | Highest height of the list. |
| `focusNode` | `FocusNode?` | `null` | Focus of the field. |

| Callback | Type | Description |
| --- | --- | --- |
| `onChanged` | `ValueChanged<T?>?` | Called with the value that the user chooses, or with null when the user clears the field. |
| `onSearchChanged` | `ValueChanged<String>?` | Called with the typed text after a pause, to load the options from a server. |

**`OhmyuiComboboxOption`**: Option of an `OhmyuiCombobox`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `T` | Required | Value that the combobox passes to the application. |
| `label` | `String` | Required | Text of the option. |
| `description` | `String` | `''` | Second line of the option. |
| `group` | `String` | `''` | Name of the group of the option. |
| `disabled` | `bool` | `false` | Whether the option cannot be chosen. |

</template>
</PlatformTabs>
