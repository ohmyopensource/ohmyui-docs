<PlatformTabs>
<template #angular>

**`RadioGroupComponent`**, `ohmyui-radio-group`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `RadioOption[]` | `[]` | Options, in order. |
| `value` | `RadioValue \| null \| undefined` | `null` | Chosen value, or `null` when nothing is chosen. |
| `label` | `string` | `''` | Name of the group, shown in the legend. |
| `ariaLabel` | `string` | `''` | Accessible name of the group when it has no label. |
| `hint` | `string` | `''` | Help text below the options. |
| `errorMessage` | `string` | `''` | Error message below the options; it sets the error state. |
| `successMessage` | `string` | `''` | Success message below the options; it sets the success state. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the chosen option. |
| `size` | `xs` `sm` `md` `lg` | `md` | Size of the radio buttons and of their labels. |
| `orientation` | `vertical` `horizontal` | `vertical` | Direction of the options. |
| `appearance` | `default` `card` | `default` | Look of the options. |
| `labelPosition` | `left` `right` | `right` | Side of the radio button where the label sits. |
| `required` | `boolean` | `false` | Whether a choice is required; it adds a mark to the legend. |
| `disabled` | `boolean` | `false` | Whether every option is disabled. |
| `name` | `string` | `''` | `name` of the native inputs. A unique name when empty. |

| Output | Type | Description |
| --- | --- | --- |
| `valueChange` | `RadioValue` | Emits the value when the user chooses an option. |

**`RadioOption`**: Option of a radio group.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | Required | Text of the option. |
| `value` | `RadioValue` | Required | Value of the option, emitted with its type. |
| `description` | `string` |  | Help text below the label of the option. |
| `disabled` | `boolean` |  | Whether the option cannot be chosen. |

</template>
<template #react>

**`OhmyuiRadioGroup`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `OhmyuiRadioOption[]` | `[]` | Options, in order. |
| `value` | `OhmyuiRadioValue \| null` |  | Chosen value, or `null` when nothing is chosen, set by the application together with `onValueChange`. Leave it out to let the group keep its value. |
| `defaultValue` | `OhmyuiRadioValue \| null` | `null` | Value chosen at the start when `value` is left out. The reset of the form brings the group back to it. |
| `label` | `string` | `''` | Name of the group, shown in the legend. |
| `ariaLabel` | `string` | `''` | Accessible name of the group when it has no label. |
| `hint` | `string` | `''` | Help text below the options. |
| `errorMessage` | `string` | `''` | Error message below the options; it sets the error state. |
| `successMessage` | `string` | `''` | Success message below the options; it sets the success state. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the chosen option. |
| `size` | `xs` `sm` `md` `lg` | `md` | Size of the radio buttons and of their labels. |
| `orientation` | `vertical` `horizontal` | `vertical` | Direction of the options. |
| `appearance` | `default` `card` | `default` | Look of the options. |
| `labelPosition` | `left` `right` | `right` | Side of the radio button where the label sits. |
| `required` | `boolean` | `false` | Whether a choice is required; it adds a mark to the legend. |
| `disabled` | `boolean` | `false` | Whether every option is disabled. |
| `name` | `string` | `''` | `name` of the native inputs, the key of the value in the form data. A unique name when empty. |
| `ref` | `Ref<HTMLFieldSetElement>` |  | Native fieldset. |

| Callback | Type | Description |
| --- | --- | --- |
| `onValueChange` | `(value: OhmyuiRadioValue) => void` | Called with the value when the user chooses an option. |

**`OhmyuiRadioOption`**: Option of a radio group.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | Required | Text of the option. |
| `value` | `OhmyuiRadioValue` | Required | Value of the option, passed to `onValueChange` with its type. |
| `description` | `string` |  | Help text below the label of the option. |
| `disabled` | `boolean` |  | Whether the option cannot be chosen. |

</template>
<template #flutter>

**`OhmyuiRadioGroup`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `List<OhmyuiRadioOption<T>>` | Required | Options, in order. Their values are all different. |
| `value` | `T?` | Required | Value of the chosen option, null when nothing is chosen. |
| `label` | `String` | `''` | Text above the options, also the name of the group. |
| `hint` | `String` | `''` | Help below the options. |
| `errorMessage` | `String` | `''` | Message below the options, which shows the error state. |
| `successMessage` | `String` | `''` | Message below the options when the choice is right. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the chosen option. |
| `size` | `.xs` `.sm` `.md` `.lg` | `.md` | Size of the radio buttons and of their labels. |
| `orientation` | `Axis` | `Axis.vertical` | Whether the options are one below the other or side by side. |
| `appearance` | `.standard` `.card` | `.standard` | Look of the options. |
| `labelPosition` | `.start` `.end` | `.end` | Side of the radio button where the label is. |
| `required` | `bool` | `false` | Whether the user has to choose an option. |
| `disabled` | `bool` | `false` | Whether every option is disabled. They are also disabled when `onChanged` is null. |
| `semanticLabel` | `String` | `''` | Name that screen readers read. When empty, the label. |

| Callback | Type | Description |
| --- | --- | --- |
| `onChanged` | `ValueChanged<T>?` | Called with the value of the option that the user chooses. |

**`OhmyuiRadioOption`**: Option of an `OhmyuiRadioGroup`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `T` | Required | Value that the group passes to the application. |
| `label` | `String` | Required | Text of the option. |
| `description` | `String` | `''` | Help below the label. |
| `disabled` | `bool` | `false` | Whether the option cannot be chosen. |

</template>
</PlatformTabs>
