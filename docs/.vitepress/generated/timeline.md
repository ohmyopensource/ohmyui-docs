<PlatformTabs>
<template #angular>

**`TimelineComponent`**, `ohmyui-timeline`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `TimelineItem[]` | `[]` | Events, from the first. |
| `orientation` | `vertical` `horizontal` | `vertical` | Direction of the line. |
| `align` | `start` `alternate` | `start` | Side of the events in a vertical timeline. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the markers and of the lines. |
| `size` | `sm` `md` `lg` | `md` | Size of the markers and of the text. |
| `itemTemplate` | `TemplateRef<TimelineItemContext> \| null` | `null` | Content of each event, in place of its title, date and text. |
| `ariaLabel` | `string` | `''` | Accessible name of the list, in place of the text of the current language. |

**`TimelineItem`**: An event of the timeline.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | Required | Title of the event. |
| `description` | `string` |  | Text under the title. |
| `date` | `string` |  | Date of the event, as `YYYY-MM-DD` or an ISO 8601 date and time. It is written in the language of the page and set as `datetime`. |
| `dateLabel` | `string` |  | Text of the date, in place of the written `date`. |
| `icon` | `LucideIconData \| null` |  | Icon in the marker, in place of a dot. |
| `status` | `done` `current` `upcoming` |  | State of the event, for a process. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` |  | Color of this event, in place of the color of the timeline. |

**`TimelineItemContext`**: Context of the template of an event.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `$implicit` | `TimelineItem` | Required | The event. |
| `index` | `number` | Required | Index of the event. |

</template>
<template #react>

**`OhmyuiTimeline`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly OhmyuiTimelineItem[]` | `[]` | Events, from the first. |
| `orientation` | `vertical` `horizontal` | `vertical` | Direction of the line. |
| `align` | `start` `alternate` | `start` | Side of the events in a vertical timeline. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the markers and of the lines. |
| `size` | `sm` `md` `lg` | `md` | Size of the markers and of the text. |
| `renderItem` | `(item: OhmyuiTimelineItem, index: number) => ReactNode` |  | Content of an event, in place of its title, date and text. |
| `ariaLabel` | `string` | `''` | Accessible name of the list, in place of the text of the current language. |
| `ref` | `Ref<HTMLOListElement>` |  | List of the events. |

**`OhmyuiTimelineItem`**: An event of the timeline.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | Required | Title of the event. |
| `description` | `string` |  | Text under the title. |
| `date` | `string` |  | Date of the event, as `YYYY-MM-DD` or an ISO 8601 date and time. It is written in the language of the page and set as `datetime`. |
| `dateLabel` | `string` |  | Text of the date, in place of the written `date`. |
| `icon` | `ReactNode` |  | Icon in the marker, such as `<Truck />` from lucide-react, in place of a dot. |
| `status` | `done` `current` `upcoming` |  | State of the event, for a process. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` |  | Color of this event, in place of the color of the timeline. |

</template>
<template #flutter>

**`OhmyuiTimeline`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `List<OhmyuiTimelineItem>` | Required | Events, from the first one. |
| `orientation` | `Axis` | `Axis.vertical` | Direction of the line. A horizontal timeline scrolls when its events do not fit. |
| `align` | `.start` `.alternate` | `.start` | Side of the line where the events of a vertical timeline are. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the markers and of the lines. |
| `size` | `.sm` `.md` `.lg` | `.md` | Size of the markers and of the texts. |
| `semanticLabel` | `String` | `''` | Name of the list that screen readers read. When empty, the one of the language. |

**`OhmyuiTimelineItem`**: Event of an `OhmyuiTimeline`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `String` | `''` | Title of the event. |
| `description` | `String` | `''` | Text under the title. |
| `date` | `DateTime?` | `null` | Date of the event, written in the language of the application. |
| `showTime` | `bool` | `false` | Whether the time is after the `date`. |
| `dateLabel` | `String` | `''` | Text in place of the `date`, such as "Yesterday". |
| `icon` | `Widget?` | `null` | Icon in the marker, usually an `Icon`, in place of a dot. The timeline gives it its size and its color. |
| `status` | `.done` `.current` `.upcoming` | `null` | State of the event, for a process. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `null` | Color of this event, in place of the one of the timeline. |
| `child` | `Widget?` | `null` | Content of the event, in place of its title, its date and its description. |

</template>
</PlatformTabs>
