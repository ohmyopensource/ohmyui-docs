<PlatformTabs>
<template #angular>

**`CalendarComponent`**, `ohmyui-calendar`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `CalendarValue \| undefined` | `null` | Chosen day as `YYYY-MM-DD`, or `{ start, end }` with `range`; null when nothing is chosen. |
| `range` | `boolean` | `false` | Whether the calendar chooses a range of days. |
| `min` | `CalendarDate \| null \| undefined` | `null` | Earliest day that can be chosen. |
| `max` | `CalendarDate \| null \| undefined` | `null` | Latest day that can be chosen. |
| `isDateDisabled` | `((date: CalendarDate) => boolean) \| null \| undefined` | `null` | Function that tells which days cannot be chosen, such as holidays. |
| `firstDayOfWeek` | `CalendarWeekday \| null \| undefined` | `null` | Day on which the weeks start, from 0 for Sunday; null for the day of the current language. |
| `showWeekNumbers` | `boolean` | `false` | Whether the weeks show their number of the year (ISO 8601). |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` | `primary` | Color of the chosen days and of the focus ring. |
| `size` | `sm` `md` `lg` | `md` | Size of the days. |
| `bordered` | `boolean` | `false` | Whether the calendar has a border and a background of its own. |
| `disabled` | `boolean` | `false` | Whether no day can be chosen. |
| `ariaLabel` | `string` | `''` | Name of the calendar for screen readers, such as "Delivery date". |
| `defaultMonth` | `CalendarDate \| null` | `null` | Month shown when no day is chosen; the current month when null. |

| Output | Type | Description |
| --- | --- | --- |
| `valueChange` | `CalendarValue` | Emits the value when the user chooses a day. |
| `monthChange` | `CalendarDate` | Emits the first day of the month shown after the user moves. |

**`CalendarRange`**: Range of days, with no end while the second day is not chosen yet.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `start` | `CalendarDate \| null` | Required | First day of the range. |
| `end` | `CalendarDate \| null` | Required | Last day of the range. |

</template>
<template #react>

**`OhmyuiCalendar`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `min` | `OhmyuiCalendarDate \| null` |  | Earliest day that can be chosen, as `YYYY-MM-DD`. |
| `max` | `OhmyuiCalendarDate \| null` |  | Latest day that can be chosen, as `YYYY-MM-DD`. |
| `isDateDisabled` | `((date: OhmyuiCalendarDate) => boolean) \| null` |  | Function that tells which days cannot be chosen, such as holidays. |
| `firstDayOfWeek` | `0` `1` `2` `3` `4` `5` `6` `null` |  | Day on which the weeks start, from 0 for Sunday; the day of the current language when left out. |
| `showWeekNumbers` | `boolean` |  | Whether the weeks show their number of the year (ISO 8601). |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` |  | Color of the chosen days and of the focus ring. |
| `size` | `sm` `md` `lg` |  | Size of the days. |
| `bordered` | `boolean` |  | Whether the calendar has a border and a background of its own. |
| `disabled` | `boolean` | `false` | Whether no day can be chosen. |
| `ariaLabel` | `string` |  | Name of the calendar for screen readers, such as "Delivery date". |
| `defaultMonth` | `OhmyuiCalendarDate \| null` |  | Month shown when no day is chosen; the current month when left out. |
| `name` | `string` | `''` | Key of the chosen day in the form data, as `YYYY-MM-DD`; with `range`, the days are sent as `<name>-start` and `<name>-end`. Nothing is sent without a value. |
| `ref` | `Ref<HTMLDivElement>` |  | Group of the calendar. |
| `range` | `boolean` | `false` | Whether the calendar chooses a range of days. |
| `value` | `OhmyuiCalendarDate \| null \| OhmyuiCalendarRange \| null` |  | Chosen day as `YYYY-MM-DD`, or `null` when none is chosen, set by the application together with `onValueChange`. Leave it out to let the calendar keep its value. |
| `defaultValue` | `OhmyuiCalendarDate \| null \| OhmyuiCalendarRange \| null` | `null` | Day chosen at the start when `value` is left out. The reset of the form brings the calendar back to it. |

| Callback | Type | Description |
| --- | --- | --- |
| `onMonthChange` | `(month: OhmyuiCalendarDate) => void` | Called with the first day of the month shown after the user moves. |
| `onValueChange` | `((value: OhmyuiCalendarDate) => void) \| ((value: OhmyuiCalendarRange) => void)` | Called with the day that the user chooses. |

</template>
<template #flutter>

**`OhmyuiCalendar`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `min` | `DateTime?` | `null` | Earliest day that can be chosen. |
| `max` | `DateTime?` | `null` | Latest day that can be chosen. |
| `isDateDisabled` | `bool Function(DateTime date)?` | `null` | Tells which days cannot be chosen, such as the holidays. |
| `initialMonth` | `DateTime?` | `null` | Month shown when no day is chosen. When null, the current one. |
| `firstDayOfWeek` | `int?` | `null` | Day on which the weeks start, such as `DateTime.monday`. When null, the one of the language: Sunday in English, Monday in Italian. |
| `showWeekNumbers` | `bool` | `false` | Whether each week has its number of the year (ISO 8601). |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` | `.primary` | Color of the chosen days. |
| `size` | `.sm` `.md` `.lg` | `.md` | Size of the days. |
| `bordered` | `bool` | `false` | Whether the calendar has a border and a background of its own. |
| `disabled` | `bool` | `false` | Whether no day can be chosen. The calendar is also disabled when its group is, or without the function to call when the value changes. |
| `semanticLabel` | `String` | `''` | Name that screen readers read, such as "Exam date". |
| `value` | `DateTime?` | Required | Chosen day, or null when there is none. |

| Callback | Type | Description |
| --- | --- | --- |
| `onChanged` | `ValueChanged<DateTime>?` | Called with the day that the user chooses. |
| `onMonthChanged` | `ValueChanged<DateTime>?` | Called with the first day of the month shown when the user changes it. |

</template>
</PlatformTabs>
