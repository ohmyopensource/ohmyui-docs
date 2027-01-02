<PlatformTabs>
<template #angular>

**`CheckboxComponent`**, `ohmyui-checkbox`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `''` | Text next to the box. |
| `description` | `string` | `''` | Help text below the label. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color when checked or indeterminate. |
| `size` | `xs` `sm` `md` `lg` | `md` | Size of the checkbox. |
| `labelPosition` | `left` `right` | `right` | Side of the box where the label sits. |
| `required` | `boolean` | `false` | Whether the checkbox is required in its form. |
| `disabled` | `boolean` | `false` | Whether the checkbox is disabled. |
| `error` | `boolean` | `false` | Whether the checkbox shows the error state. |
| `errorMessage` | `string` | `''` | Message shown below the checkbox when `error` is true. |
| `name` | `string` | `''` | `name` of the native input. |
| `value` | `string` | `''` | `value` of the native input. |
| `ariaLabel` | `string` | `''` | Accessible label. When empty, the label is used. |
| `checked` | `boolean` | `false` | Whether the checkbox is checked. |
| `indeterminate` | `boolean` | `false` | Whether the checkbox is indeterminate, as a "select all" checkbox when only some options are checked. It changes only the look, not `checked`. |

| Output | Type | Description |
| --- | --- | --- |
| `checkedChange` | `boolean` | Emitted when the user checks or unchecks the checkbox. |

**`CheckboxGroupComponent`**, `ohmyui-checkbox-group`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `''` | Name of the group, shown in the `<legend>`. |
| `description` | `string` | `''` | Help text below the name of the group. |
| `orientation` | `vertical` `horizontal` | `vertical` | Direction of the checkboxes. |
| `required` | `boolean` | `false` | Whether the group is required in its form. |
| `disabled` | `boolean` | `false` | Whether every checkbox in the group is disabled. |
| `error` | `boolean` | `false` | Whether the group shows the error state. |
| `errorMessage` | `string` | `''` | Message shown below the group when `error` is true. |

</template>
<template #react>

**`OhmyuiCheckbox`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `''` | Text next to the box. |
| `description` | `string` | `''` | Help text below the label. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color when checked or indeterminate. |
| `size` | `xs` `sm` `md` `lg` | `md` | Size of the checkbox. |
| `labelPosition` | `left` `right` | `right` | Side of the box where the label sits. |
| `required` | `boolean` | `false` | Whether the checkbox is required in its form. |
| `disabled` | `boolean` | `false` | Whether the checkbox is disabled. |
| `error` | `boolean` | `false` | Whether the checkbox shows the error state. |
| `errorMessage` | `string` | `''` | Message shown below the checkbox when `error` is true. |
| `name` | `string` | `''` | `name` of the native input, the key of the value in the form data. |
| `value` | `string` | `''` | `value` of the native input, sent with the form when checked. |
| `ariaLabel` | `string` | `''` | Accessible label. When empty, the label is used. |
| `checked` | `boolean` |  | Whether the checkbox is checked, set by the application together with `onCheckedChange`. Leave it out to let the checkbox keep its state. |
| `defaultChecked` | `boolean` | `false` | Whether the checkbox starts checked when `checked` is left out. The reset of the form brings it back to this state. |
| `indeterminate` | `boolean` | `false` | Whether the checkbox is indeterminate, as a "select all" checkbox when only some options are checked. It changes only the look, not `checked`. |
| `ref` | `Ref<HTMLInputElement>` |  | Native input. |

| Callback | Type | Description |
| --- | --- | --- |
| `onCheckedChange` | `(checked: boolean) => void` | Called with the new state when the user checks or unchecks the checkbox. |

**`OhmyuiCheckboxGroup`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `''` | Name of the group, shown in the `<legend>`. |
| `description` | `string` | `''` | Help text below the name of the group. |
| `orientation` | `vertical` `horizontal` | `vertical` | Direction of the checkboxes. |
| `required` | `boolean` | `false` | Whether the group is required in its form. |
| `disabled` | `boolean` | `false` | Whether every checkbox in the group is disabled. |
| `error` | `boolean` | `false` | Whether the group shows the error state. |
| `errorMessage` | `string` | `''` | Message shown below the group when `error` is true. |
| `children` | `ReactNode` |  | Checkboxes of the group. |
| `ref` | `Ref<HTMLFieldSetElement>` |  | Native fieldset. |

</template>
<template #flutter>

**`OhmyuiCheckbox`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `String` | `''` | Text next to the box. |
| `description` | `String` | `''` | Help text below the label. |
| `checked` | `bool` | Required | Whether the checkbox is checked. |
| `indeterminate` | `bool` | `false` | Whether the checkbox is indeterminate, as one that selects all when only some options are checked. It changes only the look. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the box when it is checked or indeterminate. |
| `size` | `.xs` `.sm` `.md` `.lg` | `.md` | Size of the checkbox. |
| `labelPosition` | `.start` `.end` | `.end` | Side of the box where the label is. |
| `required` | `bool` | `false` | Whether the checkbox is required. |
| `disabled` | `bool` | `false` | Whether the checkbox is disabled. It is also disabled when `onChanged` is null or its group is disabled. |
| `error` | `bool` | `false` | Whether the checkbox shows the error state. |
| `errorMessage` | `String` | `''` | Message below the checkbox in the error state. |
| `semanticLabel` | `String` | `''` | Name that screen readers read. When empty, the label. |
| `focusNode` | `FocusNode?` | `null` | Focus of the checkbox. |
| `autofocus` | `bool` | `false` | Whether the checkbox takes the focus when it appears. |

| Callback | Type | Description |
| --- | --- | --- |
| `onChanged` | `ValueChanged<bool>?` | Called with the new state when the user presses the checkbox. |

**`OhmyuiCheckboxGroup`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `String` | `''` | Text above the checkboxes, also the name of the group. |
| `description` | `String` | `''` | Help text below the label. |
| `orientation` | `Axis` | `Axis.vertical` | Whether the checkboxes are one below the other or side by side. |
| `required` | `bool` | `false` | Whether the user has to choose something in the group. |
| `disabled` | `bool` | `false` | Whether every checkbox of the group is disabled. |
| `error` | `bool` | `false` | Whether the group shows the error state. |
| `errorMessage` | `String` | `''` | Message below the checkboxes in the error state. |
| `children` | `List<Widget>` | Required | Checkboxes of the group. |

</template>
</PlatformTabs>
