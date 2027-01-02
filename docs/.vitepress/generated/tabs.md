<PlatformTabs>
<template #angular>

**`TabsComponent`**, `ohmyui-tabs`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `tabs` | `TabItem[]` | `[]` | Tabs to show. |
| `activeTab` | `string` | `''` | Id of the active tab. |
| `tabStyle` | `line` `pill` `card` `underline` | `line` | Look of the tabs. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` | `primary` | Color of the active tab. |
| `size` | `sm` `md` `lg` | `md` | Size of the tabs. |
| `fullWidth` | `boolean` | `false` | Whether the tabs share the width of the container equally. |
| `vertical` | `boolean` | `false` | Whether the tabs are stacked vertically. |
| `ariaLabel` | `string` | `''` | Accessible label of the tab list. When empty, the label of the current language is used. |

| Output | Type | Description |
| --- | --- | --- |
| `tabChange` | `string` | Emitted with the id of the tab that the user selects. |

**`TabItem`**: Tab of a tab list.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | Required | Id of the tab, emitted by `tabChange`. |
| `label` | `string` | Required | Text of the tab. |
| `icon` | `LucideIconData` |  | Lucide icon shown before the label. |
| `badge` | `number \| string` |  | Value shown in a badge after the label. |
| `disabled` | `boolean` |  | Whether the tab is disabled. |

</template>
<template #react>

**`OhmyuiTabs`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tabs` | `OhmyuiTabItem[]` | `[]` | Tabs to show. |
| `activeTab` | `string` |  | Id of the active tab, set by the application together with `onTabChange`. Leave it out to let the tab list keep the active tab. |
| `defaultActiveTab` | `string` | `''` | Id of the tab active at the start when `activeTab` is left out. |
| `tabStyle` | `line` `pill` `card` `underline` | `line` | Look of the tabs. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` | `primary` | Color of the active tab. |
| `size` | `sm` `md` `lg` | `md` | Size of the tabs. |
| `fullWidth` | `boolean` | `false` | Whether the tabs share the width of the container equally. |
| `vertical` | `boolean` | `false` | Whether the tabs are stacked vertically. |
| `ariaLabel` | `string` | `''` | Accessible label of the tab list. When empty, the label of the current language is used. |
| `ref` | `Ref<HTMLDivElement>` |  | Element of the tab list. |

| Callback | Type | Description |
| --- | --- | --- |
| `onTabChange` | `(id: string) => void` | Called with the id of the tab that the user selects. |

**`OhmyuiTabItem`**: Tab of a tab list.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | Required | Id of the tab, passed to `onTabChange`. |
| `label` | `string` | Required | Text of the tab. |
| `icon` | `ReactNode` |  | Icon shown before the label, such as `<House />` from lucide-react. |
| `badge` | `number \| string` |  | Value shown in a badge after the label. |
| `disabled` | `boolean` |  | Whether the tab is disabled. |

</template>
<template #flutter>

**`OhmyuiTabs`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `tabs` | `List<OhmyuiTab>` | Required | Tabs to show, each with its own id. |
| `activeTab` | `String` | Required | Id of the active tab. |
| `tabStyle` | `.line` `.pill` `.card` `.underline` | `.line` | Look of the tabs. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` | `.primary` | Color of the active tab. |
| `size` | `.sm` `.md` `.lg` | `.md` | Size of the tabs. |
| `fullWidth` | `bool` | `false` | Whether the tabs share the width of the container. |
| `vertical` | `bool` | `false` | Whether the tabs are one below the other. |
| `semanticLabel` | `String` | `''` | Name of the list that screen readers read. When empty, the one of the language. |

| Callback | Type | Description |
| --- | --- | --- |
| `onChanged` | `ValueChanged<String>?` | Called with the id of the tab that the user chooses. When null, the tabs do not respond. |

**`OhmyuiTab`**: Tab of an `OhmyuiTabs`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `String` | Required | Id of the tab, passed to `OhmyuiTabs.onChanged`. |
| `label` | `String` | Required | Text of the tab. |
| `icon` | `Widget?` | `null` | Icon before the label, usually an `Icon`. The tab gives it its size and its color. |
| `badge` | `String` | `''` | Text of the badge after the label, such as a number. |
| `disabled` | `bool` | `false` | Whether the tab cannot be chosen. |

</template>
</PlatformTabs>
