<PlatformTabs>
<template #angular>

**`FilterComponent`**, `ohmyui-filter`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `selects` | `FilterSelectConfig[]` | `[]` | Select filters. |
| `chips` | `FilterChipConfig[]` | `[]` | Chip filter groups. |
| `searchable` | `boolean` | `true` | Whether the search field is shown. |
| `searchPlaceholder` | `string` | `''` | Placeholder of the search field. "Search…" when empty. |
| `searchLabel` | `string` | `''` | Text of the search action and name of the field. "Search" when empty. |
| `resetLabel` | `string` | `''` | Text of the reset action. "Reset" when empty. |
| `ariaLabel` | `string` | `''` | Accessible name of the search landmark. "Filters" when empty; each filter of a page needs a name of its own. |
| `showActiveCount` | `boolean` | `true` | Whether the number of active filters is shown. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` | `primary` | Color of the search action, the chips that are on and the focus. |
| `size` | `sm` `md` `lg` | `md` | Size of the fields, the actions and the chips. |
| `initialState` | `Partial<FilterState> \| null` | `null` | State applied when it is set. |
| `live` | `boolean` | `false` | Whether every change emits, without the search action. |
| `searchDebounce` | `number` | `300` | Pause in milliseconds after typing before a live search emits. |

| Output | Type | Description |
| --- | --- | --- |
| `filterChange` | `FilterState` | Emits the state when the user searches, or at every change if live. |
| `filterReset` | `FilterState` | Emits the empty state after a reset. |

**`FilterSelectConfig`**: A select filter.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `key` | `string` | Required | Key of the filter in the state. |
| `label` | `string` | Required | Label above the select. |
| `placeholder` | `string` |  | Text of the option that clears the filter. "All" when not set. |
| `options` | `FilterSelectOption[]` | Required | Options. |

**`FilterSelectOption`**: Option of a select or chip filter.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | Required | Text of the option. |
| `value` | `string \| number` | Required | Value of the option, emitted with its type. |
| `disabled` | `boolean` |  | Whether the option cannot be chosen. |

**`FilterChipConfig`**: A group of chip filters.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `key` | `string` | Required | Key of the group in the state. |
| `label` | `string` | Required | Label above the chips. |
| `options` | `FilterSelectOption[]` | Required | Options, one chip each. |
| `multiple` | `boolean` |  | Whether more than one chip can be on. |

**`FilterState`**: State of the filters.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `search` | `string` | Required | Search text, trimmed. |
| `selects` | `Record<string, string \| number \| null>` | Required | Value of each select filter; `null` when it is not set. |
| `chips` | `Record<string, (string \| number)[]>` | Required | Values of the chips that are on, for each group. |

</template>
<template #react>

**`OhmyuiFilter`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `selects` | `OhmyuiFilterSelectConfig[]` | `[]` | Select filters. |
| `chips` | `OhmyuiFilterChipConfig[]` | `[]` | Chip filter groups. |
| `searchable` | `boolean` | `true` | Whether the search field is shown. |
| `searchPlaceholder` | `string` | `''` | Placeholder of the search field. "Search…" when empty. |
| `searchLabel` | `string` | `''` | Text of the search action and name of the field. "Search" when empty. |
| `resetLabel` | `string` | `''` | Text of the reset action. "Reset" when empty. |
| `ariaLabel` | `string` | `''` | Accessible name of the search landmark. "Filters" when empty; each filter of a page needs a name of its own. |
| `showActiveCount` | `boolean` | `true` | Whether the number of active filters is shown. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` | `primary` | Color of the search action, the chips that are on and the focus. |
| `size` | `sm` `md` `lg` | `md` | Size of the fields, the actions and the chips. |
| `initialState` | `Partial<OhmyuiFilterState> \| null` | `null` | State at the start. To apply another one later, give the filter another `key`. |
| `live` | `boolean` | `false` | Whether every change calls `onFilterChange`, without the search action. |
| `searchDebounce` | `number` | `300` | Pause in milliseconds after typing before a live search. |
| `ref` | `Ref<HTMLFormElement>` |  | Native form. |

| Callback | Type | Description |
| --- | --- | --- |
| `onFilterChange` | `(state: OhmyuiFilterState) => void` | Called with the state when the user searches, or at every change if live. |
| `onFilterReset` | `(state: OhmyuiFilterState) => void` | Called with the empty state after a reset. |

**`OhmyuiFilterSelectConfig`**: A select filter.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `key` | `string` | Required | Key of the filter in the state. |
| `label` | `string` | Required | Label above the select. |
| `placeholder` | `string` |  | Text of the option that clears the filter. "All" when not set. |
| `options` | `OhmyuiFilterSelectOption[]` | Required | Options. |

**`OhmyuiFilterSelectOption`**: Option of a select or chip filter.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | Required | Text of the option. |
| `value` | `string \| number` | Required | Value of the option, kept with its type. |
| `disabled` | `boolean` |  | Whether the option cannot be chosen. |

**`OhmyuiFilterChipConfig`**: A group of chip filters.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `key` | `string` | Required | Key of the group in the state. |
| `label` | `string` | Required | Label above the chips. |
| `options` | `OhmyuiFilterSelectOption[]` | Required | Options, one chip each. |
| `multiple` | `boolean` |  | Whether more than one chip can be on. |

**`OhmyuiFilterState`**: State of the filters.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `search` | `string` | Required | Search text, trimmed. |
| `selects` | `Record<string, string \| number \| null>` | Required | Value of each select filter; `null` when it is not set. |
| `chips` | `Record<string, (string \| number)[]>` | Required | Values of the chips that are on, for each group. |

</template>
<template #flutter>

**`OhmyuiFilter`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `selects` | `List<OhmyuiFilterSelect>` | `<OhmyuiFilterSelect>[]` | Selects, in order. |
| `chips` | `List<OhmyuiFilterChips>` | `<OhmyuiFilterChips>[]` | Groups of chips, in order. |
| `searchable` | `bool` | `true` | Whether the filter has a search field. |
| `searchPlaceholder` | `String` | `''` | Text of the empty search field. When empty, "Search…" in the language of the application. |
| `searchLabel` | `String` | `''` | Text of the search button and name of the search field. When empty, "Search" in the language of the application. |
| `resetLabel` | `String` | `''` | Text of the button that clears the filters. When empty, "Reset" in the language of the application. |
| `showActiveCount` | `bool` | `true` | Whether the number of active filters is visible. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` | `.primary` | Color of the search button, of the chips that are on and of the focus. |
| `size` | `.sm` `.md` `.lg` | `.md` | Size of the fields, of the buttons and of the chips. |
| `initialState` | `OhmyuiFilterState` | `OhmyuiFilterState()` | State at the start. To apply another one later, give the filter another `key`. |
| `live` | `bool` | `false` | Whether every change calls `onChanged`, without a search button. |
| `searchDebounce` | `Duration` | `Duration(milliseconds: 300)` | Pause after the last letter before a `live` search. |
| `semanticLabel` | `String` | `''` | Name that screen readers read. When empty, "Filters" in the language of the application. Each filter of a page needs a name of its own. |

| Callback | Type | Description |
| --- | --- | --- |
| `onChanged` | `ValueChanged<OhmyuiFilterState>` | Called with the state when the user searches or, with `live`, at every change. Also called after a reset. |
| `onReset` | `ValueChanged<OhmyuiFilterState>?` | Called with the empty state when the user clears the filters. |

**`OhmyuiFilterSelect`**: Select of an `OhmyuiFilter`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `String` | Required | Text above the select. |
| `placeholder` | `String` | `''` | Text of the option that clears the select. When empty, "All" in the language of the application. |
| `options` | `List<OhmyuiFilterOption>` | Required | Options of the select. |

**`OhmyuiFilterOption`**: Option of a select or of a group of chips of an `OhmyuiFilter`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Object` | Required | Value of the option in the state of the filter. |
| `label` | `String` | Required | Text of the option. |
| `disabled` | `bool` | `false` | Whether the option cannot be chosen. |

**`OhmyuiFilterChips`**: Group of chips of an `OhmyuiFilter`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `String` | Required | Text above the chips. |
| `options` | `List<OhmyuiFilterOption>` | Required | Options of the group, one chip each. |
| `multiple` | `bool` | `false` | Whether more than one chip can be on. |

**`OhmyuiFilterState`**: What the user searched and chose in an `OhmyuiFilter`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `search` | `String` | `''` | Text of the search, without spaces at its ends. |
| `selects` | `Map<String, Object?>` | `<String, Object?>{}` | Value of each select, null when it filters nothing. |
| `chips` | `Map<String, List<Object>>` | `<String, List<Object>>{}` | Values of the chips that are on in each group. |

</template>
</PlatformTabs>
