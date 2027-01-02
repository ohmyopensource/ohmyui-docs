<PlatformTabs>
<template #angular>

**`DatePickerComponent`**, `ohmyui-date-picker`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `DatePickerValue \| undefined` | `null` | Chosen day as `YYYY-MM-DD`, or `{ start, end }` with `range`; null when nothing is chosen. |
| `range` | `boolean` | `false` | Whether the date picker chooses a range of days. |
| `min` | `CalendarDate \| null` | `null` | Earliest day that can be chosen. |
| `max` | `CalendarDate \| null` | `null` | Latest day that can be chosen. |
| `isDateDisabled` | `((date: CalendarDate) => boolean) \| null` | `null` | Function that tells which days cannot be chosen, such as holidays. |
| `firstDayOfWeek` | `0` `1` `2` `3` `4` `5` `6` `null` | `null` | Day on which the weeks of the calendar start, from 0 for Sunday; null for the day of the current language. |
| `showWeekNumbers` | `boolean` | `false` | Whether the calendar shows the week numbers. |
| `defaultMonth` | `CalendarDate \| null` | `null` | Month that the calendar shows when no day is chosen. |
| `label` | `string` | `''` | Label above the field. |
| `ariaLabel` | `string` | `''` | Accessible name of the field when it has no label. |
| `placeholder` | `string` | `''` | Text of the empty field; the date format of the language by default. |
| `hint` | `string` | `''` | Help text below the field. |
| `errorMessage` | `string` | `''` | Error message below the field; it sets the error state. |
| `successMessage` | `string` | `''` | Success message below the field; it sets the success state. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` | `primary` | Color of the focused field and of the chosen days. |
| `appearance` | `outline` `filled` `ghost` | `outline` | Look of the field. |
| `size` | `xs` `sm` `md` `lg` `xl` | `md` | Size of the field and of the calendar. |
| `clearable` | `boolean` | `false` | Whether a button clears the value and the text. |
| `disabled` | `boolean` | `false` | Whether the date picker is disabled. |
| `required` | `boolean` | `false` | Whether a value is required; it adds a mark to the label. |
| `inputId` | `string` |  | Id of the field, for the label and the messages. |

| Output | Type | Description |
| --- | --- | --- |
| `valueChange` | `DatePickerValue` | Emits the value when the user changes it. |
| `cleared` |  | Emits when the clear button clears the value. |
| `opened` |  | Emits when the dialog opens. |
| `closed` |  | Emits when the dialog closes. |

**`CalendarRange`**: Range of days, with no end while the second day is not chosen yet.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `start` | `CalendarDate \| null` | Required | First day of the range. |
| `end` | `CalendarDate \| null` | Required | Last day of the range. |

</template>
<template #react>

**`OhmyuiDatePicker`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `min` | `OhmyuiCalendarDate \| null` | `null` | Earliest day that can be chosen, as `YYYY-MM-DD`. |
| `max` | `OhmyuiCalendarDate \| null` | `null` | Latest day that can be chosen, as `YYYY-MM-DD`. |
| `isDateDisabled` | `((date: OhmyuiCalendarDate) => boolean) \| null` | `null` | Function that tells which days cannot be chosen, such as holidays. |
| `firstDayOfWeek` | `0` `1` `2` `3` `4` `5` `6` `null` |  | Day on which the weeks of the calendar start, from 0 for Sunday; the day of the current language when left out. |
| `showWeekNumbers` | `boolean` |  | Whether the calendar shows the week numbers. |
| `defaultMonth` | `OhmyuiCalendarDate \| null` |  | Month that the calendar shows when no day is chosen. |
| `name` | `string` | `''` | Key of the chosen day in the form data, as `YYYY-MM-DD` in every language; with `range`, the days are sent as `<name>-start` and `<name>-end`. Nothing is sent without a value. |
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
| `range` | `boolean` | `false` | Whether the date picker chooses a range of days. |
| `value` | `OhmyuiCalendarDate \| null \| OhmyuiCalendarRange \| null` |  | Chosen day as `YYYY-MM-DD`, or `null` when none is chosen, set by the application together with `onValueChange`. Leave it out to let the date picker keep its value. |
| `defaultValue` | `OhmyuiCalendarDate \| null \| OhmyuiCalendarRange \| null` | `null` | Day chosen at the start when `value` is left out. The reset of the form brings the date picker back to it. |

| Callback | Type | Description |
| --- | --- | --- |
| `onCleared` | `() => void` | Called when the clear button clears the value. |
| `onOpened` | `() => void` | Called when the dialog opens. |
| `onClosed` | `() => void` | Called when the dialog closes. |
| `onValueChange` | `((value: OhmyuiCalendarDate \| null) => void) \| ((value: OhmyuiCalendarRange \| null) => void)` | Called with the day when the user changes it, or `null`. |

</template>
<template #flutter>

**`OhmyuiDatePicker`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `min` | `DateTime?` | `null` | Earliest day that can be chosen. |
| `max` | `DateTime?` | `null` | Latest day that can be chosen. |
| `isDateDisabled` | `bool Function(DateTime date)?` | `null` | Tells which days cannot be chosen, such as the holidays. |
| `initialMonth` | `DateTime?` | `null` | Month that the calendar shows when no day is chosen. When null, the current one. |
| `firstDayOfWeek` | `int?` | `null` | Day on which the weeks start, such as `DateTime.monday`. When null, the one of the language: Sunday in English, Monday in Italian. |
| `showWeekNumbers` | `bool` | `false` | Whether each week of the calendar has its number of the year (ISO 8601). |
| `label` | `String` | `''` | Text above the field. |
| `semanticLabel` | `String` | `''` | Name that screen readers read without a `label`. When empty, "Choose date" in the language of the application. |
| `placeholder` | `String` | `''` | Text shown in the empty field. When empty, the format of the date. |
| `hint` | `String` | `''` | Help text below the field. An error or success message replaces it. |
| `errorMessage` | `String` | `''` | Error message below the field. When set, the field is in the error state. |
| `successMessage` | `String` | `''` | Success message below the field. When set without an error message, the field is in the success state. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` | `.primary` | Color of the focused field and of the chosen days. |
| `appearance` | `.outline` `.filled` `.ghost` | `.outline` | Look of the field. |
| `size` | `.xs` `.sm` `.md` `.lg` `.xl` | `.md` | Size of the field and of the calendar. |
| `clearable` | `bool` | `false` | Whether a button clears the value. |
| `disabled` | `bool` | `false` | Whether the field is disabled. It is also disabled when its group is, or without the function to call when the value changes. |
| `required` | `bool` | `false` | Whether a value is required. |
| `focusNode` | `FocusNode?` | `null` | Focus of the field. |
| `value` | `DateTime?` | Required | Chosen day, or null when there is none. |

| Callback | Type | Description |
| --- | --- | --- |
| `onChanged` | `ValueChanged<DateTime?>?` | Called with the day when the user changes it, or with null when the user clears the field. |

</template>
</PlatformTabs>
