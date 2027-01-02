<PlatformTabs>
<template #angular>

**`TimePickerComponent`**, `ohmyui-time-picker`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `TimePickerValue \| undefined` | `null` | Chosen time as `HH:mm`, or `HH:mm:ss` with `showSeconds`; or null. |
| `min` | `ClockTime \| null` | `null` | Earliest time that can be chosen. |
| `max` | `ClockTime \| null` | `null` | Latest time that can be chosen. |
| `minuteStep` | `number` | `1` | Minutes between two times that can be chosen, counted from `:00`. |
| `secondStep` | `number` | `1` | Seconds between two times that can be chosen, with `showSeconds`. |
| `showSeconds` | `boolean` | `false` | Whether the time has seconds. |
| `hourCycle` | `12` `24` `null` | `null` | Hours of the clock; null for those of the current language. |
| `defaultTime` | `ClockTime \| null` | `null` | Time that the dialog shows when no time is chosen; null for the current time. |
| `label` | `string` | `''` | Label above the field. |
| `ariaLabel` | `string` | `''` | Accessible name of the field when it has no label. |
| `placeholder` | `string` | `''` | Text of the empty field; the time format of the language by default. |
| `hint` | `string` | `''` | Help text below the field. |
| `errorMessage` | `string` | `''` | Error message below the field; it sets the error state. |
| `successMessage` | `string` | `''` | Success message below the field; it sets the success state. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` | `primary` | Color of the focused field and of the chosen options. |
| `appearance` | `outline` `filled` `ghost` | `outline` | Look of the field. |
| `size` | `xs` `sm` `md` `lg` `xl` | `md` | Size of the field and of the columns. |
| `clearable` | `boolean` | `false` | Whether a button clears the value and the text. |
| `disabled` | `boolean` | `false` | Whether the time picker is disabled. |
| `required` | `boolean` | `false` | Whether a value is required; it adds a mark to the label. |
| `inputId` | `string` |  | Id of the field, for the label and the messages. |

| Output | Type | Description |
| --- | --- | --- |
| `valueChange` | `TimePickerValue` | Emits the value when the user changes it. |
| `cleared` |  | Emits when the clear button clears the value. |
| `opened` |  | Emits when the dialog opens. |
| `closed` |  | Emits when the dialog closes. |

</template>
<template #react>

**`OhmyuiTimePicker`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `OhmyuiTimePickerValue` |  | Chosen time as `HH:mm`, or `HH:mm:ss` with `showSeconds`; `null` when none is chosen. The application sets it together with `onValueChange`. Leave it out to let the time picker keep its value. |
| `defaultValue` | `OhmyuiTimePickerValue` | `null` | Time chosen at the start when `value` is left out. The reset of the form brings the time picker back to it. |
| `min` | `OhmyuiClockTime \| null` | `null` | Earliest time that can be chosen. |
| `max` | `OhmyuiClockTime \| null` | `null` | Latest time that can be chosen. |
| `minuteStep` | `number` | `1` | Minutes between two times that can be chosen, counted from `:00`. |
| `secondStep` | `number` | `1` | Seconds between two times that can be chosen, with `showSeconds`. |
| `showSeconds` | `boolean` | `false` | Whether the time has seconds. |
| `hourCycle` | `12` `24` `null` | `null` | Hours of the clock; those of the current language when left out. |
| `defaultTime` | `OhmyuiClockTime \| null` | `null` | Time that the dialog shows when no time is chosen; the current time when left out. |
| `name` | `string` | `''` | Key of the time in the form data, in 24-hour form in every language. Nothing is sent without a value. |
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
| `onValueChange` | `(value: OhmyuiTimePickerValue) => void` | Called with the time when the user changes it, or `null`. |
| `onCleared` | `() => void` | Called when the clear button clears the value. |
| `onOpened` | `() => void` | Called when the dialog opens. |
| `onClosed` | `() => void` | Called when the dialog closes. |

</template>
<template #flutter>

**`OhmyuiTimePicker`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `min` | `OhmyuiTime?` | `null` | Earliest time that can be chosen. |
| `max` | `OhmyuiTime?` | `null` | Latest time that can be chosen. |
| `minuteStep` | `int` | `1` | Minutes between two times that can be chosen, from the start of the hour. |
| `secondStep` | `int` | `1` | Seconds between two times that can be chosen, with `showSeconds`. |
| `showSeconds` | `bool` | `false` | Whether the time has the seconds. |
| `hourCycle` | `.h12` `.h24` | `null` | Hours of the clock. When null, 24 on a phone that is set to them, or else the ones of the language: 12 in English, 24 in Italian. |
| `initialTime` | `OhmyuiTime?` | `null` | Time that the columns show when no time is chosen. When null, the current one. |
| `label` | `String` | `''` | Text above the field. |
| `semanticLabel` | `String` | `''` | Name that screen readers read without a `label`. When empty, "Choose time" in the language of the application. |
| `placeholder` | `String` | `''` | Text shown in the empty field. When empty, the format of the time. |
| `hint` | `String` | `''` | Help text below the field. An error or success message replaces it. |
| `errorMessage` | `String` | `''` | Error message below the field. When set, the field is in the error state. |
| `successMessage` | `String` | `''` | Success message below the field. When set without an error message, the field is in the success state. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` | `.primary` | Color of the focused field and of the chosen options. |
| `appearance` | `.outline` `.filled` `.ghost` | `.outline` | Look of the field. |
| `size` | `.xs` `.sm` `.md` `.lg` `.xl` | `.md` | Size of the field and of the columns. |
| `clearable` | `bool` | `false` | Whether a button clears the value. |
| `disabled` | `bool` | `false` | Whether the field is disabled. It is also disabled when its group is, or without `onChanged`. |
| `required` | `bool` | `false` | Whether a value is required. |
| `focusNode` | `FocusNode?` | `null` | Focus of the field. |
| `value` | `OhmyuiTime?` | Required | Chosen time, or null when there is none. |

| Callback | Type | Description |
| --- | --- | --- |
| `onChanged` | `ValueChanged<OhmyuiTime?>?` | Called with the time when the user changes it, or with null when the user clears the field. |

**`OhmyuiTime`**: Time of the day, without a date.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `hour` | `int` | Required | Hour, from 0 to 23. |
| `minute` | `int` | Required | Minute, from 0 to 59. |
| `second` | `int` | `0` | Second, from 0 to 59. |

</template>
</PlatformTabs>
