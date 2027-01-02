<PlatformTabs>
<template #angular>

**`RelativeTimeComponent`**, `ohmyui-relative-time`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `datetime` | `RelativeTimeValue \| null` | `null` | The instant: an ISO 8601 text, milliseconds or a `Date`. |
| `format` | `long` `short` `narrow` | `long` | Length of the text: "5 minutes ago", "5 min. ago" or "5m ago". |
| `threshold` | `number \| null` | `30` | Days after which the date is written instead of the time passed or left; null to always write the time. |
| `live` | `boolean` | `true` | Whether the text updates itself as time passes. |

</template>
<template #react>

**`OhmyuiRelativeTime`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `datetime` | `OhmyuiRelativeTimeValue \| null` | `null` | The instant: an ISO 8601 text, milliseconds or a `Date`. |
| `format` | `long` `short` `narrow` | `long` | Length of the text: "5 minutes ago", "5 min. ago" or "5m ago". |
| `threshold` | `number \| null` | `30` | Days after which the date is written instead of the time passed or left; null to always write the time. |
| `live` | `boolean` | `true` | Whether the text updates itself as time passes. |
| `ref` | `Ref<HTMLTimeElement>` |  | Native `time` element. |

</template>
<template #flutter>

**`OhmyuiRelativeTime`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `time` | `DateTime` | Required | The instant. |
| `format` | `.long` `.short` `.narrow` | `.long` | Length of the text. |
| `threshold` | `int?` | `30` | Days after which the date is written in place of the time passed or left. When null, the time is always written. |
| `live` | `bool` | `true` | Whether the text updates itself. |
| `style` | `TextStyle?` | `null` | Style of the text, over the one of the place where it is. |

</template>
</PlatformTabs>
