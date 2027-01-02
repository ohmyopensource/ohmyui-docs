<PlatformTabs>
<template #angular>

**`DateTimePickerComponent`**, `ohmyui-date-time-picker`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `DateTimePickerValue \| undefined` | `null` | Chosen day and time as `YYYY-MM-DDTHH:mm`, or `YYYY-MM-DDTHH:mm:ss` with `showSeconds`; or null. |
| `min` | `string \| null` | `null` | Earliest day and time that can be chosen. |
| `max` | `string \| null` | `null` | Latest day and time that can be chosen. |
| `isDateDisabled` | `((date: CalendarDate) => boolean) \| null` | `null` | Function that tells which days cannot be chosen, such as holidays. |
| `firstDayOfWeek` | `0` `1` `2` `3` `4` `5` `6` `null` | `null` | Day on which the weeks of the calendar start, from 0 for Sunday; null for the day of the current language. |
| `showWeekNumbers` | `boolean` | `false` | Whether the calendar shows the week numbers. |
| `defaultMonth` | `CalendarDate \| null` | `null` | Month that the calendar shows when no day is chosen. |
| `minuteStep` | `number` | `1` | Minutes between two times that can be chosen, counted from `:00`. |
| `secondStep` | `number` | `1` | Seconds between two times that can be chosen, with `showSeconds`. |
| `showSeconds` | `boolean` | `false` | Whether the time has seconds. |
| `hourCycle` | `12` `24` `null` | `null` | Hours of the clock; null for those of the current language. |
| `defaultTime` | `ClockTime \| null` | `null` | Time given to a day chosen before any time, as `HH:mm`; null for the current time. |
| `label` | `string` | `''` | Label above the field. |
| `ariaLabel` | `string` | `''` | Accessible name of the field when it has no label. |
| `placeholder` | `string` | `''` | Text of the empty field; the format of the language by default. |
| `hint` | `string` | `''` | Help text below the field. |
| `errorMessage` | `string` | `''` | Error message below the field; it sets the error state. |
| `successMessage` | `string` | `''` | Success message below the field; it sets the success state. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` | `primary` | Color of the focused field, of the chosen day and time. |
| `appearance` | `outline` `filled` `ghost` | `outline` | Look of the field. |
| `size` | `xs` `sm` `md` `lg` `xl` | `md` | Size of the field, of the calendar and of the columns. |
| `clearable` | `boolean` | `false` | Whether a button clears the value and the text. |
| `disabled` | `boolean` | `false` | Whether the date time picker is disabled. |
| `required` | `boolean` | `false` | Whether a value is required; it adds a mark to the label. |
| `inputId` | `string` |  | Id of the field, for the label and the messages. |

| Output | Type | Description |
| --- | --- | --- |
| `valueChange` | `DateTimePickerValue` | Emits the value when the user changes it. |
| `cleared` |  | Emits when the clear button clears the value. |
| `opened` |  | Emits when the dialog opens. |
| `closed` |  | Emits when the dialog closes. |

</template>
<template #react>

**`OhmyuiDateTimePicker`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `OhmyuiDateTimePickerValue` |  | Chosen day and time as `YYYY-MM-DDTHH:mm`, or `YYYY-MM-DDTHH:mm:ss` with `showSeconds`; `null` when none is chosen. The application sets it together with `onValueChange`. Leave it out to let the date time picker keep its value. |
| `defaultValue` | `OhmyuiDateTimePickerValue` | `null` | Day and time chosen at the start when `value` is left out. The reset of the form brings the date time picker back to them. |
| `min` | `string \| null` | `null` | Earliest day and time that can be chosen. |
| `max` | `string \| null` | `null` | Latest day and time that can be chosen. |
| `isDateDisabled` | `((date: OhmyuiCalendarDate) => boolean) \| null` | `null` | Function that tells which days cannot be chosen, such as holidays. |
| `firstDayOfWeek` | `0` `1` `2` `3` `4` `5` `6` `null` |  | Day on which the weeks of the calendar start, from 0 for Sunday; the day of the current language when left out. |
| `showWeekNumbers` | `boolean` |  | Whether the calendar shows the week numbers. |
| `defaultMonth` | `OhmyuiCalendarDate \| null` |  | Month that the calendar shows when no day is chosen. |
| `minuteStep` | `number` | `1` | Minutes between two times that can be chosen, counted from `:00`. |
| `secondStep` | `number` | `1` | Seconds between two times that can be chosen, with `showSeconds`. |
| `showSeconds` | `boolean` | `false` | Whether the time has seconds. |
| `hourCycle` | `12` `24` `null` | `null` | Hours of the clock; those of the current language when left out. |
| `defaultTime` | `OhmyuiClockTime \| null` | `null` | Time given to a day chosen before any time, as `HH:mm`; the current time when left out. |
| `name` | `string` | `''` | Key of the day and the time in the form data, written as the value in every language. Nothing is sent without a value. |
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
| `onValueChange` | `(value: OhmyuiDateTimePickerValue) => void` | Called with the day and the time when the user changes them, or `null`. |
| `onCleared` | `() => void` | Called when the clear button clears the value. |
| `onOpened` | `() => void` | Called when the dialog opens. |
| `onClosed` | `() => void` | Called when the dialog closes. |

</template>
<template #flutter>

**`OhmyuiDateTimePicker`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `min` | `DateTime?` | `null` | Earliest date and time that can be chosen. |
| `max` | `DateTime?` | `null` | Latest date and time that can be chosen. |
| `isDateDisabled` | `bool Function(DateTime date)?` | `null` | Tells which days cannot be chosen, such as the holidays. |
| `initialMonth` | `DateTime?` | `null` | Month that the calendar shows when no day is chosen. When null, the current one. |
| `firstDayOfWeek` | `int?` | `null` | Day on which the weeks start, such as `DateTime.monday`. When null, the one of the language: Sunday in English, Monday in Italian. |
| `showWeekNumbers` | `bool` | `false` | Whether each week of the calendar has its number of the year (ISO 8601). |
| `minuteStep` | `int` | `1` | Minutes between two times that can be chosen, from the start of the hour. |
| `secondStep` | `int` | `1` | Seconds between two times that can be chosen, with `showSeconds`. |
| `showSeconds` | `bool` | `false` | Whether the time has the seconds. |
| `hourCycle` | `.h12` `.h24` | `null` | Hours of the clock. When null, 24 on a phone that is set to them, or else the ones of the language: 12 in English, 24 in Italian. |
| `initialTime` | `OhmyuiTime?` | `null` | Time of a day that is chosen before any time. When null, the current one. |
| `label` | `String` | `''` | Text above the field. |
| `semanticLabel` | `String` | `''` | Name that screen readers read without a `label`. When empty, "Choose date and time" in the language of the application. |
| `placeholder` | `String` | `''` | Text shown in the empty field. When empty, the format of the value. |
| `hint` | `String` | `''` | Help text below the field. An error or success message replaces it. |
| `errorMessage` | `String` | `''` | Error message below the field. When set, the field is in the error state. |
| `successMessage` | `String` | `''` | Success message below the field. When set without an error message, the field is in the success state. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` | `.primary` | Color of the focused field, of the chosen day and of the chosen time. |
| `appearance` | `.outline` `.filled` `.ghost` | `.outline` | Look of the field. |
| `size` | `.xs` `.sm` `.md` `.lg` `.xl` | `.md` | Size of the field and of the dialog. |
| `clearable` | `bool` | `false` | Whether a button clears the value. |
| `disabled` | `bool` | `false` | Whether the field is disabled. It is also disabled when its group is, or without `onChanged`. |
| `required` | `bool` | `false` | Whether a value is required. |
| `focusNode` | `FocusNode?` | `null` | Focus of the field. |
| `value` | `DateTime?` | Required | Chosen date and time, or null when there are none. |

| Callback | Type | Description |
| --- | --- | --- |
| `onChanged` | `ValueChanged<DateTime?>?` | Called with the date and the time when the user changes them, or with null when the user clears the field. |

**`OhmyuiTime`**: Time of the day, without a date.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `hour` | `int` | Required | Hour, from 0 to 23. |
| `minute` | `int` | Required | Minute, from 0 to 59. |
| `second` | `int` | `0` | Second, from 0 to 59. |

</template>
</PlatformTabs>
