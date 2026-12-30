<PlatformTabs>
<template #angular>

**`ToggleGroupComponent`**, `ohmyui-toggle-group`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `ToggleGroupOption[]` | `[]` | Options, in order. |
| `value` | `ToggleGroupValue \| ToggleGroupValue[] \| null \| undefined` |  | Chosen option: its value, or `null` when none is chosen; with `multiple`, the list of the chosen values. |
| `multiple` | `boolean` | `false` | Whether several options can be chosen, each on or off. |
| `iconOnly` | `boolean` | `false` | Whether the options show only their icons; screen readers still read their text. |
| `fullWidth` | `boolean` | `false` | Whether the options share the whole width of the container. |
| `label` | `string` | `''` | Name of the group, shown above the options. |
| `ariaLabel` | `string` | `''` | Accessible name of the group when it has no label. |
| `hint` | `string` | `''` | Help text below the options. |
| `errorMessage` | `string` | `''` | Error message below the options; it sets the error state. |
| `successMessage` | `string` | `''` | Success message below the options; it sets the success state. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the chosen options. |
| `appearance` | `filled` `outline` `ghost` | `filled` | Look of the group. |
| `size` | `xs` `sm` `md` `lg` | `md` | Size of the options. |
| `required` | `boolean` | `false` | Whether a choice is required; it adds a mark to the label. |
| `disabled` | `boolean` | `false` | Whether every option is disabled. |
| `name` | `string` | `''` | `name` of the native inputs. A unique name when empty. |

| Output | Type | Description |
| --- | --- | --- |
| `valueChange` | `ToggleGroupValue \| ToggleGroupValue[] \| null` | Emits the value when the user chooses an option or turns one off. |

**`ToggleGroupOption`**: Option of a toggle group.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | Required | Text of the option; with `iconOnly`, read only by screen readers. |
| `value` | `ToggleGroupValue` | Required | Value of the option, emitted with its type. |
| `icon` | `LucideIconData \| null` |  | Icon before the text. |
| `disabled` | `boolean` |  | Whether the option cannot be chosen. |

</template>
<template #react>

**`ToggleGroup`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `ToggleGroupOption[]` |  | Options, in order. |
| `iconOnly` | `boolean` |  | Whether the options show only their icons; screen readers still read their text. |
| `fullWidth` | `boolean` |  | Whether the options share the whole width of the container. |
| `label` | `string` |  | Name of the group, shown above the options. |
| `ariaLabel` | `string` |  | Accessible name of the group when it has no label. |
| `hint` | `string` |  | Help text below the options. |
| `errorMessage` | `string` |  | Error message below the options; it sets the error state. |
| `successMessage` | `string` |  | Success message below the options; it sets the success state. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` |  | Color of the chosen options. |
| `appearance` | `filled` `outline` `ghost` |  | Look of the group. |
| `size` | `xs` `sm` `md` `lg` |  | Size of the options. |
| `required` | `boolean` |  | Whether a choice is required; it adds a mark to the label. |
| `disabled` | `boolean` |  | Whether every option is disabled. |
| `name` | `string` |  | `name` of the native inputs, the key of the chosen values in the form data. A unique name when empty. |
| `ref` | `Ref<HTMLFieldSetElement>` |  | Native fieldset. |
| `multiple` | `false` |  | Whether several options can be chosen, each on or off. |
| `value` | `ToggleGroupValue \| null` |  | Chosen value, or `null` when none is chosen, set by the application together with `onValueChange`. Leave it out to let the group keep its value. Chosen values, set by the application together with `onValueChange`. Leave them out to let the group keep its values. |
| `defaultValue` | `ToggleGroupValue \| null` |  | Value chosen at the start when `value` is left out. The reset of the form brings the group back to it. Values chosen at the start when `value` is left out. The reset of the form brings the group back to them. |

| Callback | Type | Description |
| --- | --- | --- |
| `onValueChange` | `(value: ToggleGroupValue) => void` | Called with the value when the user chooses an option. Called with the chosen values, in the order of the options, when the user turns an option on or off. |

**`ToggleGroupOption`**: Option of a toggle group.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | Required | Text of the option; with `iconOnly`, read only by screen readers. |
| `value` | `ToggleGroupValue` | Required | Value of the option, passed to `onValueChange` with its type. |
| `icon` | `ReactNode` |  | Icon before the text, such as `<List />`. |
| `disabled` | `boolean` |  | Whether the option cannot be chosen. |

</template>
<template #flutter>

**`OhmyuiToggleGroup`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `List<OhmyuiToggleOption<T>>` | Required | Options, in order. Their values are all different. |
| `value` | `T?` | Required | Value of the chosen option, or null when nothing is chosen. |
| `iconOnly` | `bool` | `false` | Whether the options with an icon show only it. Screen readers still read their text. |
| `fullWidth` | `bool` | `false` | Whether the options share the width of the container. |
| `label` | `String` | `''` | Text above the options, also the name of the group. |
| `semanticLabel` | `String` | `''` | Name that screen readers read. When empty, the `label`. |
| `hint` | `String` | `''` | Help text below the options. An error or success message replaces it. |
| `errorMessage` | `String` | `''` | Error message below the options. When set, the group is in the error state. |
| `successMessage` | `String` | `''` | Success message below the options. When set without an error message, the group is in the success state. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the chosen options. |
| `appearance` | `.filled` `.outline` `.ghost` | `.filled` | Look of the group. |
| `size` | `.xs` `.sm` `.md` `.lg` | `.md` | Size of the options. |
| `required` | `bool` | `false` | Whether a choice is required. |
| `disabled` | `bool` | `false` | Whether every option is disabled. They are also disabled when the group around them is, or without the function to call when the choice changes. |

| Callback | Type | Description |
| --- | --- | --- |
| `onChanged` | `ValueChanged<T>?` | Called with the value of the option that the user chooses. |

**`OhmyuiToggleOption`**: Option of an `OhmyuiToggleGroup`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `T` | Required | Value that the group passes to the application. |
| `label` | `String` | Required | Text of the option. |
| `icon` | `Widget?` | `null` | Icon before the text, usually an `Icon`. The option gives it its size and its color. |
| `disabled` | `bool` | `false` | Whether the option cannot be chosen. |

</template>
</PlatformTabs>
