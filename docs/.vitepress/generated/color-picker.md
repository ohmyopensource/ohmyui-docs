<PlatformTabs>
<template #angular>

**`ColorPickerComponent`**, `ohmyui-color-picker`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `ColorPickerValue \| undefined` | `null` | Chosen color as a CSS color, or null. |
| `format` | `hex` `rgb` `hsl` | `hex` | Form of the written color and of the value. |
| `alpha` | `boolean` | `false` | Whether the color has an opacity, with its slider. |
| `swatches` | `readonly ColorPickerSwatch[]` | `[]` | Suggested colors, shown below the sliders. |
| `eyeDropper` | `boolean` | `true` | Whether a button picks a color from the screen, where it can. |
| `label` | `string` | `''` | Label above the field. |
| `ariaLabel` | `string` | `''` | Accessible name of the field when it has no label. |
| `placeholder` | `string` | `''` | Text of the empty field; an example of the form by default. |
| `hint` | `string` | `''` | Help text below the field. |
| `errorMessage` | `string` | `''` | Error message below the field; it sets the error state. |
| `successMessage` | `string` | `''` | Success message below the field; it sets the success state. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` | `primary` | Color of the focused field and of the focus rings. |
| `appearance` | `outline` `filled` `ghost` | `outline` | Look of the field. |
| `size` | `xs` `sm` `md` `lg` `xl` | `md` | Size of the field and of the dialog. |
| `clearable` | `boolean` | `false` | Whether a button clears the value and the text. |
| `disabled` | `boolean` | `false` | Whether the color picker is disabled. |
| `required` | `boolean` | `false` | Whether a value is required; it adds a mark to the label. |
| `inputId` | `string` |  | Id of the field, for the label and the messages. |

| Output | Type | Description |
| --- | --- | --- |
| `valueChange` | `ColorPickerValue` | Emits the value when the user changes it. |
| `cleared` |  | Emits when the clear button clears the value. |
| `opened` |  | Emits when the dialog opens. |
| `closed` |  | Emits when the dialog closes. |

</template>
<template #react>

**`OhmyuiColorPicker`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `OhmyuiColorPickerValue` |  | Chosen color as a CSS color, or `null` when none is chosen, set by the application together with `onValueChange`. Leave it out to let the color picker keep its value. |
| `defaultValue` | `OhmyuiColorPickerValue` | `null` | Color chosen at the start when `value` is left out. The reset of the form brings the color picker back to it. |
| `format` | `hex` `rgb` `hsl` | `hex` | Form of the written color and of the value. |
| `alpha` | `boolean` | `false` | Whether the color has an opacity, with its slider. |
| `swatches` | `readonly OhmyuiColorPickerSwatch[]` | `[]` | Suggested colors, shown below the sliders. |
| `eyeDropper` | `boolean` | `true` | Whether a button picks a color from the screen, where it can. |
| `name` | `string` | `''` | Key of the color in the form data, written in `format`. Nothing is sent without a value. |
| `label` | `string` |  | Label above the field. |
| `ariaLabel` | `string` |  | Accessible name of the field when it has no label. |
| `placeholder` | `string` |  | Text of the empty field; what can be typed by default. |
| `hint` | `string` |  | Help text below the field. |
| `errorMessage` | `string` |  | Error message below the field; it sets the error state. |
| `successMessage` | `string` |  | Success message below the field; it sets the success state. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` |  | Color of the focused field and of what is chosen in the dialog. |
| `appearance` | `outline` `filled` `ghost` |  | Look of the field. |
| `size` | `xs` `sm` `md` `lg` `xl` |  | Size of the field, which the dialog follows. |
| `clearable` | `boolean` |  | Whether a button clears the value and the text. |
| `disabled` | `boolean` |  | Whether the picker is disabled. |
| `required` | `boolean` |  | Whether a value is required; it adds a mark to the label. |
| `inputId` | `string` |  | Id of the native input. When empty, an id unique on the page is used. |
| `ref` | `Ref<HTMLInputElement>` |  | Native input. |

| Callback | Type | Description |
| --- | --- | --- |
| `onValueChange` | `(value: OhmyuiColorPickerValue) => void` | Called with the color when the user changes it, or `null`. |
| `onCleared` | `() => void` | Called when the clear button clears the value. |
| `onOpened` | `() => void` | Called when the dialog opens. |
| `onClosed` | `() => void` | Called when the dialog closes. |

</template>
<template #flutter>

**`OhmyuiColorPicker`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `format` | `.hex` `.rgb` `.hsl` | `.hex` | Form of the written color. |
| `alpha` | `bool` | `false` | Whether the color has an opacity, with its slider. Without it, every color is opaque. |
| `swatches` | `List<OhmyuiColorSwatch>` | `<OhmyuiColorSwatch>[]` | Suggested colors, below the sliders. |
| `pickFromScreen` | `Future<Color?> Function()?` | `null` | Lets the user pick a color from the screen, with a plugin of the application, and returns it, or null. When null, there is no button for it. |
| `label` | `String` | `''` | Text above the field. |
| `semanticLabel` | `String` | `''` | Name that screen readers read without a `label`. When empty, "Choose color" in the language of the application. |
| `placeholder` | `String` | `''` | Text shown in the empty field. When empty, an example of the `format`. |
| `hint` | `String` | `''` | Help text below the field. An error or success message replaces it. |
| `errorMessage` | `String` | `''` | Error message below the field. When set, the field is in the error state. |
| `successMessage` | `String` | `''` | Success message below the field. When set without an error message, the field is in the success state. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` | `.primary` | Color of the focused field and of the focus in the dialog. |
| `appearance` | `.outline` `.filled` `.ghost` | `.outline` | Look of the field. |
| `size` | `.xs` `.sm` `.md` `.lg` `.xl` | `.md` | Size of the field and of the dialog. |
| `clearable` | `bool` | `false` | Whether a button clears the value. |
| `disabled` | `bool` | `false` | Whether the field is disabled. It is also disabled when its group is, or without `onChanged`. |
| `required` | `bool` | `false` | Whether a value is required. |
| `focusNode` | `FocusNode?` | `null` | Focus of the field. |
| `value` | `Color?` | Required | Chosen color, or null when there is none. |

| Callback | Type | Description |
| --- | --- | --- |
| `onChanged` | `ValueChanged<Color?>?` | Called with the color when the user changes it, or with null when the user clears the field. |

**`OhmyuiColorSwatch`**: Suggested color of an `OhmyuiColorPicker`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `Color` | Required | The color. |
| `label` | `String` | `''` | Name that screen readers read. When empty, the written color. |

</template>
</PlatformTabs>
