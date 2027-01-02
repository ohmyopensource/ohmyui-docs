<PlatformTabs>
<template #angular>

**`SpeedDialComponent`**, `ohmyui-speed-dial`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `actions` | `SpeedDialAction[]` | `[]` | Actions, from the one nearest to the button. |
| `expanded` | `boolean` | `false` | Whether the actions are open. |
| `icon` | `LucideIconData` | `LucidePlus.icon` | Icon of the button while the actions are closed. |
| `openIcon` | `LucideIconData` | `LucideX.icon` | Icon of the button while the actions are open. |
| `label` | `string` | `''` | Accessible name of the button and of the menu, in place of the text of the current language. |
| `direction` | `up` `down` `start` `end` | `up` | Direction in which the actions open. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the button and of the icons of the actions. |
| `size` | `sm` `md` `lg` | `md` | Size of the button and of the actions. |
| `placement` | `inline` `bottom-end` `bottom-start` `top-end` `top-start` | `inline` | Place of the speed dial. |
| `showLabels` | `boolean` | `true` | Whether the labels always show beside the actions, when they open up or down. Otherwise they show on hover and focus. |
| `labelSide` | `auto` `start` `end` | `auto` | Side of the actions where their labels show. |
| `disabled` | `boolean` | `false` | Whether the button is disabled. |

| Output | Type | Description |
| --- | --- | --- |
| `expandedChange` | `boolean` | Emitted when the actions open or close. |
| `selected` | `SpeedDialAction` | Emitted with the chosen action. |

**`SpeedDialAction`**: An action of a speed dial.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` |  | Value that identifies the action. |
| `label` | `string` | Required | Name of the action, shown beside its button. |
| `icon` | `LucideIconData` | Required | Icon of the action. |
| `disabled` | `boolean` |  | Whether the action is disabled. |

</template>
<template #react>

**`OhmyuiSpeedDial`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `actions` | `readonly OhmyuiSpeedDialAction[]` | `[]` | Actions, from the one nearest to the button. |
| `expanded` | `boolean` |  | Whether the actions are open, set by the application together with `onExpandedChange`. Leave it out to let the speed dial open and close itself. |
| `defaultExpanded` | `boolean` | `false` | Whether the actions start open when `expanded` is left out. |
| `icon` | `ReactNode` | `<Plus />` | Icon of the button while the actions are closed, a plus by default. |
| `openIcon` | `ReactNode` | `<X />` | Icon of the button while the actions are open, a cross by default. |
| `label` | `string` | `''` | Accessible name of the button and of the menu, in place of the text of the current language. |
| `direction` | `up` `down` `start` `end` | `up` | Direction in which the actions open. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the button and of the icons of the actions. |
| `size` | `sm` `md` `lg` | `md` | Size of the button and of the actions. |
| `placement` | `inline` `bottom-end` `bottom-start` `top-end` `top-start` | `inline` | Place of the speed dial. |
| `showLabels` | `boolean` | `true` | Whether the labels always show beside the actions, when they open up or down. Otherwise they show on hover and focus. |
| `labelSide` | `auto` `start` `end` | `auto` | Side of the actions where their labels show. |
| `disabled` | `boolean` | `false` | Whether the button is disabled. |
| `ref` | `Ref<HTMLButtonElement>` |  | Button that opens the actions. |

| Callback | Type | Description |
| --- | --- | --- |
| `onExpandedChange` | `(expanded: boolean) => void` | Called with the new open state when the user opens or closes it. |
| `onSelected` | `(action: OhmyuiSpeedDialAction) => void` | Called with the chosen action. |

**`OhmyuiSpeedDialAction`**: An action of a speed dial.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` |  | Value that identifies the action. |
| `label` | `string` | Required | Name of the action, shown beside its button. |
| `icon` | `ReactNode` | Required | Icon of the action, such as `<Mail />` from lucide-react. |
| `disabled` | `boolean` |  | Whether the action is disabled. |

</template>
<template #flutter>

**`OhmyuiSpeedDial`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `actions` | `List<OhmyuiSpeedDialAction>` | Required | Actions, from the one nearest to the button. |
| `icon` | `Widget` | `Icon(OhmyuiIcons.plus)` | Icon of the button while the actions are closed. |
| `openIcon` | `Widget` | `Icon(OhmyuiIcons.x)` | Icon of the button while the actions are open. |
| `direction` | `.up` `.down` `.start` `.end` | `.up` | Direction in which the actions open. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the button and of the icons of the actions. |
| `size` | `.sm` `.md` `.lg` | `.md` | Size of the button. The actions are a little smaller. |
| `placement` | `.inline` `.bottomEnd` `.bottomStart` `.topEnd` `.topStart` | `.inline` | Place of the button. |
| `showLabels` | `bool` | `true` | Whether the labels of the actions that open up or down always show. |
| `labelSide` | `.auto` `.start` `.end` | `.auto` | Side of the actions that open up or down where their labels show. |
| `disabled` | `bool` | `false` | Whether the button is disabled. |
| `semanticLabel` | `String` | `''` | Name of the button and of the actions that screen readers read. When empty, the one of the language. |
| `controller` | `MenuController?` | `null` | Opens and closes the actions from the application. |

| Callback | Type | Description |
| --- | --- | --- |
| `onOpened` | `VoidCallback?` | Called when the actions open. |
| `onClosed` | `VoidCallback?` | Called when the actions close. |

**`OhmyuiSpeedDialAction`**: Action of an `OhmyuiSpeedDial`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `String` | Required | Name of the action. |
| `icon` | `Widget` | Required | Icon of the action, usually an `Icon`. The speed dial gives it its size and its color. |
| `disabled` | `bool` | `false` | Whether the action is disabled. It is also disabled when `onPressed` is null. |
| `onPressed` | `VoidCallback?` | Required | Called when the action is chosen. |

</template>
</PlatformTabs>
