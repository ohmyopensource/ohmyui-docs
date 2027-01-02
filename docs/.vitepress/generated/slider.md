<PlatformTabs>
<template #angular>

**`SliderComponent`**, `ohmyui-slider`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `''` | Name of the value, above the track. |
| `ariaLabel` | `string` | `''` | Accessible name of the slider when it has no label. |
| `hint` | `string` | `''` | Help text below the slider. |
| `errorMessage` | `string` | `''` | Error message below the slider; it sets the error state. |
| `successMessage` | `string` | `''` | Success message below the slider; it sets the success state. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the filled part of the track and of the thumbs. |
| `size` | `xs` `sm` `md` `lg` | `md` | Size of the track and of the thumbs. |
| `min` | `number` | `0` | Lowest value. |
| `max` | `number` | `100` | Highest value. |
| `step` | `number` | `1` | Distance between two values the slider can take. |
| `range` | `boolean` | `false` | Whether the slider has two thumbs, for the start and the end of a range. |
| `value` | `SliderValue` | `0` | Current value: a number, or `[start, end]` with `range`. A value outside the limits or between two steps moves to the nearest allowed value. |
| `marks` | `SliderMark[]` | `[]` | Marks on the track, with an optional text below each one. |
| `showValue` | `boolean` | `false` | Whether the current value appears above the track, next to the label. |
| `formatValue` | `((value: number) => string) \| null` | `null` | Text of a value, such as `(value) => value + ' €'`. It is shown with `showValue` and read by screen readers. |
| `disabled` | `boolean` | `false` | Whether the slider is disabled. |
| `name` | `string` | `''` | `name` of the native input; with `range`, the inputs are named `<name>-start` and `<name>-end`. |

| Output | Type | Description |
| --- | --- | --- |
| `valueChange` | `SliderValue` | Emitted while the user moves a thumb. |
| `committed` | `SliderValue` | Emitted when the user releases a thumb or changes the value with a key. |

**`SliderMark`**: Mark on the track, with an optional text below it.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | Required | Value where the mark sits. |
| `label` | `string` |  | Text below the mark. |

</template>
<template #react>

**`OhmyuiSlider`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `''` | Name of the value, above the track. |
| `ariaLabel` | `string` | `''` | Accessible name of the slider when it has no label. |
| `hint` | `string` | `''` | Help text below the slider. |
| `errorMessage` | `string` | `''` | Error message below the slider; it sets the error state. |
| `successMessage` | `string` | `''` | Success message below the slider; it sets the success state. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the filled part of the track and of the thumbs. |
| `size` | `xs` `sm` `md` `lg` | `md` | Size of the track and of the thumbs. |
| `min` | `number` | `0` | Lowest value. |
| `max` | `number` | `100` | Highest value. |
| `step` | `number` | `1` | Distance between two values the slider can take. |
| `marks` | `OhmyuiSliderMark[]` | `[]` | Marks on the track, with an optional text below each one. |
| `showValue` | `boolean` | `false` | Whether the current value appears above the track, next to the label. |
| `formatValue` | `(value: number) => string` |  | Text of a value, such as `(value) => value + ' €'`. It is shown with `showValue` and read by screen readers. |
| `disabled` | `boolean` | `false` | Whether the slider is disabled. |
| `name` | `string` | `''` | `name` of the native input; with `range`, the inputs are named `<name>-start` and `<name>-end`. |
| `ref` | `Ref<HTMLInputElement>` |  | Native input, the one of the start with `range`. |
| `range` | `boolean` | `false` | Whether the slider has two thumbs, for the start and the end of a range. |
| `value` | `number \| [number, number]` |  | Current value, set by the application together with `onValueChange`. A value outside the limits or between two steps moves to the nearest allowed one. Leave it out to let the slider keep its value. |
| `defaultValue` | `number \| [number, number]` |  | Starting value when `value` is left out, 0 by default. The reset of the form brings the slider back to it. |

| Callback | Type | Description |
| --- | --- | --- |
| `onValueChange` | `((value: number) => void) \| ((value: [number, number]) => void)` | Called with the value while the user moves the thumb. |
| `onCommitted` | `((value: number) => void) \| ((value: [number, number]) => void)` | Called with the value when the user releases the thumb or changes the value with a key. |

**`OhmyuiSliderMark`**: Mark on the track, with an optional text below it.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | Required | Value where the mark sits. |
| `label` | `string` |  | Text below the mark. |

</template>
<template #flutter>

**`OhmyuiSlider`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `String` | `''` | Name of the value, above the track. |
| `semanticLabel` | `String` | `''` | Name that screen readers read without a `label`. |
| `hint` | `String` | `''` | Help text below the slider. An error or success message replaces it. |
| `errorMessage` | `String` | `''` | Error message below the slider. When set, the slider is in the error state. |
| `successMessage` | `String` | `''` | Success message below the slider. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the filled part of the track and of the thumbs. |
| `size` | `.xs` `.sm` `.md` `.lg` | `.md` | Size of the track and of the thumbs. |
| `min` | `double` | `0` | Lowest value. |
| `max` | `double` | `100` | Highest value. |
| `step` | `double` | `1` | Distance between two values. |
| `marks` | `List<OhmyuiSliderMark>` | `<OhmyuiSliderMark>[]` | Marks on the track. |
| `showValue` | `bool` | `false` | Whether the current value is above the track, next to the label. |
| `formatValue` | `String Function(double value)?` | `null` | Text of a value, such as `(double value) => '$value €'`, also for screen readers. When null, the number. |
| `disabled` | `bool` | `false` | Whether the slider is disabled. It is also disabled when its group is, or without the function to call when the value changes. |
| `value` | `double?` | Required | Current value of a slider with one. |

| Callback | Type | Description |
| --- | --- | --- |
| `onChanged` | `ValueChanged<double>?` | Called with the new value while the user moves the thumb. |
| `onChangeEnd` | `ValueChanged<double>?` | Called with the new value when the user releases the thumb, or changes it with the keyboard. |

**`OhmyuiSliderMark`**: Mark on the track of an `OhmyuiSlider`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `double` | Required | Value where the mark is. |
| `label` | `String` | `''` | Text below the mark. |

</template>
</PlatformTabs>
