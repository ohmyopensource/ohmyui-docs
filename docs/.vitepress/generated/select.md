<PlatformTabs>
<template #angular>

**`SelectComponent`**, `ohmyui-select`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `SelectOption[] \| null \| undefined` | `[]` | Options, in the order of the list; grouped options gather in groups. |
| `value` | `SelectValue \| SelectValue[] \| null \| undefined` |  | Chosen value: one value, or an array with `multiple`. `null` or an empty array when nothing is chosen. |
| `label` | `string` | `''` | Label above the field. |
| `ariaLabel` | `string` | `''` | Accessible name of the field when it has no label. |
| `placeholder` | `string` | `''` | Text of the field when nothing is chosen. "Select an option" when empty. |
| `hint` | `string` | `''` | Help text below the field. |
| `errorMessage` | `string` | `''` | Error message below the field; it sets the error state. |
| `successMessage` | `string` | `''` | Success message below the field; it sets the success state. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` | `primary` | Color of the focused field and of the check of the chosen options. |
| `appearance` | `outline` `filled` `ghost` | `outline` | Look of the field. |
| `size` | `xs` `sm` `md` `lg` `xl` | `md` | Size of the field and of the list. |
| `multiple` | `boolean` | `false` | Whether more than one option can be chosen. |
| `searchable` | `boolean` | `false` | Whether the list has a search field. |
| `searchPlaceholder` | `string` | `''` | Placeholder of the search field. "Search…" when empty. |
| `clearable` | `boolean` | `false` | Whether a button clears the chosen value. |
| `disabled` | `boolean` | `false` | Whether the select is disabled. |
| `required` | `boolean` | `false` | Whether a value is required; it adds a mark to the label. |
| `loading` | `boolean` | `false` | Whether the options are loading: a spinner shows and the list stays closed. |
| `maxHeight` | `number` | `260` | Maximum height of the list in pixels. |
| `selectId` | `string` |  | Id of the field, for the label and the messages. |

| Output | Type | Description |
| --- | --- | --- |
| `valueChange` | `SelectValue \| SelectValue[] \| null` | Emits the value when the user changes it. |
| `selectChange` | `SelectOption \| SelectOption[] \| null` | Emits the chosen option, or the chosen options with `multiple`. |
| `cleared` |  | Emits when the clear button clears the value. |
| `opened` |  | Emits when the list opens. |
| `closed` |  | Emits when the list closes. |

**`SelectOption`**: Option of a select.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | Required | Text of the option. |
| `value` | `SelectValue` | Required | Value of the option, emitted with its type. |
| `description` | `string` |  | Second line of the option, in a smaller and lighter text. |
| `disabled` | `boolean` |  | Whether the option cannot be chosen. |
| `group` | `string` |  | Name of the group of the option. |

</template>
<template #react>

**`OhmyuiSelect`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `OhmyuiSelectOption[]` | `[]` | Options, in the order of the list; grouped options gather in groups. |
| `label` | `string` | `''` | Label above the field. |
| `ariaLabel` | `string` | `''` | Accessible name of the field when it has no label. |
| `placeholder` | `string` | `''` | Text of the field when nothing is chosen. "Select an option" when empty. |
| `hint` | `string` | `''` | Help text below the field. |
| `errorMessage` | `string` | `''` | Error message below the field; it sets the error state. |
| `successMessage` | `string` | `''` | Success message below the field; it sets the success state. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` | `primary` | Color of the focused field and of the check of the chosen options. |
| `appearance` | `outline` `filled` `ghost` | `outline` | Look of the field. |
| `size` | `xs` `sm` `md` `lg` `xl` | `md` | Size of the field and of the list. |
| `searchable` | `boolean` | `false` | Whether the list has a search field. |
| `searchPlaceholder` | `string` | `''` | Placeholder of the search field. "Search…" when empty. |
| `clearable` | `boolean` | `false` | Whether a button clears the chosen value. |
| `disabled` | `boolean` | `false` | Whether the select is disabled. |
| `required` | `boolean` | `false` | Whether a value is required; it adds a mark to the label. |
| `loading` | `boolean` | `false` | Whether the options are loading: a spinner shows and the list stays closed. |
| `maxHeight` | `number` | `260` | Maximum height of the list in pixels. |
| `selectId` | `string` | `''` | Id of the field. When empty, an id unique on the page is used. |
| `name` | `string` | `''` | Key of the value in the form data. With `multiple` the data has one entry for each chosen value. |
| `ref` | `Ref<HTMLButtonElement>` |  | Button of the field. |
| `multiple` | `boolean` | `false` | Whether more than one option can be chosen. |
| `value` | `OhmyuiSelectValue \| null \| OhmyuiSelectValue[]` |  | Chosen value, or `null` when nothing is chosen, set by the application together with `onValueChange`. Leave it out to let the select keep its value. |
| `defaultValue` | `OhmyuiSelectValue \| null \| OhmyuiSelectValue[]` | `null` | Value chosen at the start when `value` is left out. The reset of the form brings the select back to it. |

| Callback | Type | Description |
| --- | --- | --- |
| `onCleared` | `() => void` | Called when the clear button clears the value. |
| `onOpened` | `() => void` | Called when the list opens. |
| `onClosed` | `() => void` | Called when the list closes. |
| `onValueChange` | `((value: OhmyuiSelectValue \| null) => void) \| ((values: OhmyuiSelectValue[]) => void)` | Called with the value when the user changes it. |
| `onSelectChange` | `((option: OhmyuiSelectOption \| null) => void) \| ((options: OhmyuiSelectOption[]) => void)` | Called with the chosen option when the user changes it. |

**`OhmyuiSelectOption`**: Option of a select.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | Required | Text of the option. |
| `value` | `OhmyuiSelectValue` | Required | Value of the option, passed to `onValueChange` with its type. |
| `description` | `string` |  | Second line of the option, in a smaller and lighter text. |
| `disabled` | `boolean` |  | Whether the option cannot be chosen. |
| `group` | `string` |  | Name of the group of the option. |

</template>
<template #flutter>

**`OhmyuiSelect`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `List<OhmyuiSelectOption<T>>` | Required | Options, in the order of the list. The ones of a group go together. |
| `value` | `T?` | Required | Chosen value, or null when nothing is chosen. |
| `label` | `String` | `''` | Text above the field. |
| `semanticLabel` | `String` | `''` | Name that screen readers read without a `label`. |
| `placeholder` | `String` | `''` | Text of the field when nothing is chosen. When empty, "Select an option" in the language of the application. |
| `hint` | `String` | `''` | Help text below the field. An error or success message replaces it. |
| `errorMessage` | `String` | `''` | Error message below the field. When set, the field is in the error state. |
| `successMessage` | `String` | `''` | Success message below the field. When set without an error message, the field is in the success state. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` | `.primary` | Color of the focused field and of the chosen options. |
| `appearance` | `.outline` `.filled` `.ghost` | `.outline` | Look of the field. |
| `size` | `.xs` `.sm` `.md` `.lg` `.xl` | `.md` | Size of the field and of the list. |
| `searchable` | `bool` | `false` | Whether the list has a search field. The search ignores case and accents. |
| `searchPlaceholder` | `String` | `''` | Text of the empty search field. When empty, "Search…" in the language of the application. |
| `clearable` | `bool` | `false` | Whether a button clears the choice. |
| `disabled` | `bool` | `false` | Whether the select is disabled. It is also disabled when its group is, or without the function to call when the choice changes. |
| `required` | `bool` | `false` | Whether a choice is required. |
| `loading` | `bool` | `false` | Whether the options are loading: a loader shows and the list stays closed. |
| `maxHeight` | `double` | `260` | Highest height of the list, without the search field. |
| `focusNode` | `FocusNode?` | `null` | Focus of the field. |

| Callback | Type | Description |
| --- | --- | --- |
| `onChanged` | `ValueChanged<T?>?` | Called with the value that the user chooses, or with null when the clear button is pressed. |

**`OhmyuiSelectOption`**: Option of an `OhmyuiSelect`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `T` | Required | Value that the select passes to the application. |
| `label` | `String` | Required | Text of the option. |
| `description` | `String` | `''` | Second line of the option. |
| `group` | `String` | `''` | Name of the group of the option. |
| `disabled` | `bool` | `false` | Whether the option cannot be chosen. |

</template>
</PlatformTabs>
