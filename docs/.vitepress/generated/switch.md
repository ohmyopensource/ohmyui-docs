<PlatformTabs>
<template #angular>

**`SwitchComponent`**, `ohmyui-switch`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `''` | Name of the setting, next to the switch. |
| `labelOn` | `string` | `''` | Text next to the label while the switch is on, such as "On". |
| `labelOff` | `string` | `''` | Text next to the label while the switch is off, such as "Off". |
| `ariaLabel` | `string` | `''` | Accessible name of the switch when it has no label. |
| `hint` | `string` | `''` | Help text below the switch. |
| `errorMessage` | `string` | `''` | Error message below the switch; it sets the error state. |
| `successMessage` | `string` | `''` | Success message below the switch; it sets the success state. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the switch when it is on. |
| `size` | `xs` `sm` `md` `lg` | `md` | Size of the switch and of its label. |
| `labelPosition` | `left` `right` | `right` | Side of the switch where the label sits. |
| `disabled` | `boolean` | `false` | Whether the switch is disabled. |
| `name` | `string` | `''` | `name` of the native input. |
| `checked` | `boolean` | `false` | Whether the switch is on. |

| Output | Type | Description |
| --- | --- | --- |
| `checkedChange` | `boolean` | Emits when the user turns the switch on or off. |

</template>
<template #react>

**`OhmyuiSwitch`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `''` | Name of the setting, next to the switch. |
| `labelOn` | `string` | `''` | Text next to the label while the switch is on, such as "On". |
| `labelOff` | `string` | `''` | Text next to the label while the switch is off, such as "Off". |
| `ariaLabel` | `string` | `''` | Accessible name of the switch when it has no label. |
| `hint` | `string` | `''` | Help text below the switch. |
| `errorMessage` | `string` | `''` | Error message below the switch; it sets the error state. |
| `successMessage` | `string` | `''` | Success message below the switch; it sets the success state. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the switch when it is on. |
| `size` | `xs` `sm` `md` `lg` | `md` | Size of the switch and of its label. |
| `labelPosition` | `left` `right` | `right` | Side of the switch where the label sits. |
| `disabled` | `boolean` | `false` | Whether the switch is disabled. |
| `name` | `string` | `''` | `name` of the native input, the key of the value in the form data. |
| `checked` | `boolean` |  | Whether the switch is on, set by the application together with `onCheckedChange`. Leave it out to let the switch keep its state. |
| `defaultChecked` | `boolean` | `false` | Whether the switch starts on when `checked` is left out. The reset of the form brings it back to this state. |
| `ref` | `Ref<HTMLInputElement>` |  | Native input. |

| Callback | Type | Description |
| --- | --- | --- |
| `onCheckedChange` | `(checked: boolean) => void` | Called with the new state when the user turns the switch on or off. |

</template>
<template #flutter>

**`OhmyuiSwitch`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `String` | `''` | Name of the setting, next to the track. |
| `labelOn` | `String` | `''` | Text next to the label while the switch is on, such as "On". Screen readers already say the state: they read it only without another name. |
| `labelOff` | `String` | `''` | Text next to the label while the switch is off, such as "Off". |
| `hint` | `String` | `''` | Help below the switch. |
| `errorMessage` | `String` | `''` | Message below the switch, which shows the error state. |
| `successMessage` | `String` | `''` | Message below the switch when the setting is right. |
| `checked` | `bool` | Required | Whether the switch is on. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the switch when it is on. |
| `size` | `.xs` `.sm` `.md` `.lg` | `.md` | Size of the track and of the label. |
| `labelPosition` | `.start` `.end` | `.end` | Side of the track where the label is. |
| `disabled` | `bool` | `false` | Whether the switch is disabled. It is also disabled when `onChanged` is null. |
| `semanticLabel` | `String` | `''` | Name that screen readers read. When empty, the label. |
| `focusNode` | `FocusNode?` | `null` | Focus of the switch. |
| `autofocus` | `bool` | `false` | Whether the switch takes the focus when it appears. |

| Callback | Type | Description |
| --- | --- | --- |
| `onChanged` | `ValueChanged<bool>?` | Called with the new state when the user presses the switch. |

</template>
</PlatformTabs>
