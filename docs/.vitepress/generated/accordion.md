<PlatformTabs>
<template #angular>

**`AccordionComponent`**, `ohmyui-accordion`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `AccordionItem[]` | `[]` | Items of the accordion. |
| `defaultOpenIndex` | `number \| readonly number[]` | `-1` | Position of the item open at start, or of the items in multiple mode. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Accent color of an open item. |
| `size` | `sm` `md` `lg` | `md` | Size of the headers and panels. |
| `radius` | `sm` `md` `lg` | `md` | Corner radius of each item. |
| `multiple` | `boolean` | `false` | Whether several items can be open at a time. |
| `headingLevel` | `number` | `3` | Level of the headings that hold the header buttons, from 2 to 6. |
| `contentTemplate` | `TemplateRef<AccordionContentContext> \| null` | `null` | Template of the panels, in place of the `content` text of the items. |

| Output | Type | Description |
| --- | --- | --- |
| `toggled` | `AccordionToggle` | Emitted when the user opens or closes an item. |

**`AccordionItem`**: Item of an accordion: a header title and the content of its panel.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | Required | Text of the header. |
| `content` | `string` | Required | Text of the panel, unless `contentTemplate` is set. |
| `disabled` | `boolean` |  | Whether the item cannot be opened or closed. |
| `badge` | `string` |  | Text of a badge next to the title. |
| `badgeVariant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `ghost` `outline` `flat` `neutral` |  | Variant of the badge. |

**`AccordionContentContext`**: Context of the template of a panel.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `$implicit` | `AccordionItem` | Required | Item of the panel. |
| `index` | `number` | Required | Position of the item. |

**`AccordionToggle`**: Item opened or closed by the user.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `index` | `number` | Required | Position of the item. |
| `open` | `boolean` | Required | Whether the item is now open. |

</template>
<template #react>

**`OhmyuiAccordion`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `OhmyuiAccordionItem[]` | `[]` | Items of the accordion. |
| `defaultOpenIndex` | `number \| readonly number[]` | `-1` | Position of the item open at start, or of the items in multiple mode. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Accent color of an open item. |
| `size` | `sm` `md` `lg` | `md` | Size of the headers and panels. |
| `radius` | `sm` `md` `lg` | `md` | Corner radius of each item. |
| `multiple` | `boolean` | `false` | Whether several items can be open at a time. |
| `headingLevel` | `number` | `3` | Level of the headings that hold the header buttons, from 2 to 6. |
| `ref` | `Ref<HTMLDivElement>` |  | List of the items inside the host element. |

| Callback | Type | Description |
| --- | --- | --- |
| `onToggled` | `(toggle: OhmyuiAccordionToggle) => void` | Called when the user opens or closes an item. |

**`OhmyuiAccordionItem`**: Item of an accordion: a header title and the content of its panel.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | Required | Text of the header. |
| `content` | `ReactNode` | Required | Content of the panel: a text, or elements shown as they are. |
| `disabled` | `boolean` |  | Whether the item cannot be opened or closed. |
| `badge` | `string` |  | Text of a badge next to the title. |
| `badgeVariant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `ghost` `outline` `flat` `neutral` |  | Variant of the badge. |

**`OhmyuiAccordionToggle`**: Item opened or closed by the user.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `index` | `number` | Required | Position of the item. |
| `open` | `boolean` | Required | Whether the item is now open. |

</template>
<template #flutter>

**`OhmyuiAccordion`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `List<OhmyuiAccordionItem>` | Required | Items of the list. |
| `initialOpenIndexes` | `List<int>` | `<int>[]` | Positions of the items that are open at the start: only the first one is used, unless `multiple` is true. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Accent color of the open items. |
| `size` | `.sm` `.md` `.lg` | `.md` | Size of the items. |
| `radius` | `.sm` `.md` `.lg` | `.md` | Corner radius of the items. |
| `multiple` | `bool` | `false` | Whether more items can be open together. |

| Callback | Type | Description |
| --- | --- | --- |
| `onToggled` | `void Function(int index, bool isOpen)?` | Called with the position of the item that the user opens or closes, and whether it is now open. |

**`OhmyuiAccordionItem`**: Item of an `OhmyuiAccordion`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `String` | Required | Title, always visible. |
| `body` | `String` | `''` | Text of the open item. |
| `child` | `Widget?` | `null` | Content of the open item, below the `body`. |
| `disabled` | `bool` | `false` | Whether the item cannot be opened or closed. |
| `badge` | `String` | `''` | Text of the badge next to the title. |
| `badgeVariant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.ghost` `.outline` `.flat` `.neutral` | `.neutral` | Variant of the badge. |

</template>
</PlatformTabs>
