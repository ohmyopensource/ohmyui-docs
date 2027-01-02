<PlatformTabs>
<template #angular>

**`DropdownMenuComponent`**, `ohmyui-dropdown-menu`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `DropdownMenuItem[]` | `[]` | Entries of the menu. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the highlighted item, the check marks and the focus ring. |
| `size` | `xs` `sm` `md` `lg` | `md` | Size of the text of the items. |
| `side` | `top` `bottom` `left` `right` | `bottom` | Side of the trigger where the menu opens. |
| `align` | `start` `center` `end` | `start` | Alignment of the menu along the side of the trigger. Above or below it, `start` and `end` follow the reading direction of the page. |
| `ariaLabel` | `string` | `''` | Accessible name of the menu, in place of the text of its trigger, which names it by default. |

| Output | Type | Description |
| --- | --- | --- |
| `selected` | `DropdownMenuSelectEvent` | Emitted when an item is chosen. |
| `opened` |  | Emitted when the menu opens. |
| `closed` |  | Emitted when the menu closes. |

**`DropdownMenuTriggerDirective`**, `[ohmyuiMenuTrigger]`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `ohmyuiMenuTrigger` | `DropdownMenuComponent \| null` | `null` | Menu opened by the trigger. |
| `ohmyuiMenuTriggerData` | `unknown` |  | Value returned with the chosen item, in `context`. |

**`ContextMenuTriggerDirective`**, `[ohmyuiContextMenu]`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `ohmyuiContextMenu` | `DropdownMenuComponent \| null` | `null` | Menu opened by the area, or null for the menu of the browser. |
| `ohmyuiContextMenuData` | `unknown` |  | Value returned with the chosen item, in `context`. |

**`DropdownMenuItem`**: An entry of a menu: an item, a separator or the label of a group.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `item` `checkbox` `radio` `separator` `label` |  | Kind of entry: an action or a link (`item`, the default), a `checkbox` or `radio` item, a `separator`, or the `label` of the items that follow it up to the next separator or label. |
| `id` | `string` |  | Identifier of the item, emitted with `selected`. It is also the key of the state of checkbox and radio items; without it the label is used. |
| `label` | `string` |  | Text of the item, or of the group label. |
| `icon` | `LucideIconData \| null` |  | Icon before the label. Checkbox and radio items show their state in its place. |
| `shortcut` | `string` |  | Keyboard shortcut shown at the end, such as `Ctrl+K`. The menu shows it and the application handles it. |
| `href` | `string` |  | Destination: a router path, with an optional query string and fragment, or a URL with `external`. The item is then a link. |
| `external` | `boolean` |  | Whether `href` is a URL outside the application, opened by the browser. |
| `checked` | `boolean` |  | Whether a checkbox or radio item starts checked. |
| `group` | `string` |  | Name of the set of a radio item: one radio item per set is checked. Radio items without a name form one set with the others of their group. |
| `danger` | `boolean` |  | Whether the item is in the color of errors, for destructive actions. |
| `disabled` | `boolean` |  | Whether the item cannot be chosen. |
| `children` | `DropdownMenuItem[]` |  | Entries of a submenu that opens beside the item. |

**`DropdownMenuSelectEvent`**: Item chosen in the menu.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `item` | `DropdownMenuItem` | Required | The chosen item. |
| `checked` | `boolean \| null` | Required | New state of a checkbox or radio item, or null for the other items. |
| `context` | `unknown` |  | Value given to the trigger that opened the menu, such as the row of a list (`ohmyuiMenuTriggerData` or `ohmyuiContextMenuData`). |

</template>
<template #react>

**`OhmyuiDropdownMenu`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `ReactElement` | Required | Button that opens and closes the menu, such as a Button. |
| `items` | `readonly OhmyuiDropdownMenuItem[]` | `[]` | Entries of the menu. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the highlighted item, the check marks and the focus ring. |
| `size` | `xs` `sm` `md` `lg` | `md` | Size of the text of the items. |
| `side` | `top` `bottom` `left` `right` | `bottom` | Side of the trigger where the menu opens. |
| `align` | `start` `center` `end` | `start` | Alignment of the menu along the side of the trigger. Above or below it, `start` and `end` follow the reading direction of the page. |
| `ariaLabel` | `string` | `''` | Accessible name of the menu, in place of the text of its trigger, which names it by default. |
| `visible` | `boolean` |  | Whether the menu is open, set by the application together with `onVisibleChange`. Leave it out to let the menu open and close itself. |
| `defaultVisible` | `boolean` | `false` | Whether the menu starts open when `visible` is left out. |
| `ref` | `Ref<HTMLDivElement>` |  | Element of the menu. |

| Callback | Type | Description |
| --- | --- | --- |
| `onVisibleChange` | `(visible: boolean) => void` | Called with the new open state when the user opens or closes the menu. |
| `onSelected` | `(event: OhmyuiDropdownMenuSelectEvent) => void` | Called when an item is chosen. |
| `onOpened` | `() => void` | Called when the menu opens. |
| `onClosed` | `() => void` | Called when the menu closes. |

**`OhmyuiContextMenu`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | Area that opens the menu. It should hold an element that takes the focus, for the keyboard. |
| `items` | `readonly OhmyuiDropdownMenuItem[]` | `[]` | Entries of the menu. |
| `ariaLabel` | `string` | Required | Accessible name of the menu, which has no button to name it. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the highlighted item, the check marks and the focus ring. |
| `size` | `xs` `sm` `md` `lg` | `md` | Size of the text of the items. |
| `disabled` | `boolean` | `false` | Whether the area keeps the menu of the browser. |
| `ref` | `Ref<HTMLDivElement>` |  | Element of the menu. |

| Callback | Type | Description |
| --- | --- | --- |
| `onSelected` | `(event: OhmyuiDropdownMenuSelectEvent) => void` | Called when an item is chosen. |
| `onOpened` | `(target: Element) => void` | Called when the menu opens, with the element under the pointer, or the one that has the focus: around a table, it tells the row of the menu. |
| `onClosed` | `() => void` | Called when the menu closes. |

**`OhmyuiDropdownMenuItem`**: An entry of a menu: an item, a separator or the label of a group.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `item` `checkbox` `radio` `separator` `label` |  | Kind of entry: an action or a link (`item`, the default), a `checkbox` or `radio` item, a `separator`, or the `label` of the items that follow it up to the next separator or label. |
| `id` | `string` |  | Identifier of the item, passed to `onSelected`. It is also the key of the state of checkbox and radio items; without it the label is used. |
| `label` | `string` |  | Text of the item, or of the group label. |
| `icon` | `ReactNode` |  | Icon before the label, such as `<Pencil />` from lucide-react. Checkbox and radio items show their state in its place. |
| `shortcut` | `string` |  | Keyboard shortcut shown at the end, such as `Ctrl+K`. The menu shows it and the application handles it. |
| `href` | `string` |  | Destination: a path of the application, with an optional query string and fragment, or a URL with `external`. The item is then a link. |
| `external` | `boolean` |  | Whether `href` is a URL outside the application, opened by the browser. |
| `checked` | `boolean` |  | Whether a checkbox or radio item starts checked. The menu keeps the state and starts again from this value when it changes. |
| `group` | `string` |  | Name of the set of a radio item: one radio item per set is checked. Radio items without a name form one set with the others of their group. |
| `danger` | `boolean` |  | Whether the item is in the color of errors, for destructive actions. |
| `disabled` | `boolean` |  | Whether the item cannot be chosen. |
| `children` | `readonly OhmyuiDropdownMenuItem[]` |  | Entries of a submenu that opens beside the item. |

**`OhmyuiDropdownMenuSelectEvent`**: Item chosen in the menu.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `item` | `OhmyuiDropdownMenuItem` | Required | The chosen item. |
| `checked` | `boolean \| null` | Required | New state of a checkbox or radio item, or null for the other items. |

</template>
<template #flutter>

**`OhmyuiDropdownMenu`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `Widget Function(BuildContext context, VoidCallback toggle)` | Required | Builds the control that opens and closes the menu: it calls `toggle` when it is pressed. |
| `items` | `List<OhmyuiMenuEntry>` | Required | Entries of the menu. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the highlighted item, of the checks and of the focus. |
| `size` | `.xs` `.sm` `.md` `.lg` | `.md` | Size of the text. |
| `side` | `.top` `.bottom` `.start` `.end` | `.bottom` | Side of the trigger where the menu opens. It moves to the other side when it has no room. |
| `align` | `.start` `.center` `.end` | `.start` | Alignment along the side of the trigger. |
| `semanticLabel` | `String` | `''` | Name of the menu that screen readers read. When empty, there is none. |
| `controller` | `MenuController?` | `null` | Opens and closes the menu from the application. |

| Callback | Type | Description |
| --- | --- | --- |
| `onOpened` | `VoidCallback?` | Called when the menu opens. |
| `onClosed` | `VoidCallback?` | Called when the menu closes. |

**`OhmyuiContextMenu`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `List<OhmyuiMenuEntry>` | Required | Entries of the menu. |
| `semanticLabel` | `String` | Required | Name of the menu that screen readers read: it has no button to name it. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the highlighted item, of the checks and of the focus. |
| `size` | `.xs` `.sm` `.md` `.lg` | `.md` | Size of the text. |
| `disabled` | `bool` | `false` | Whether the area does not open the menu. |
| `child` | `Widget` | Required | The area. |

| Callback | Type | Description |
| --- | --- | --- |
| `onOpened` | `VoidCallback?` | Called when the menu opens. |
| `onClosed` | `VoidCallback?` | Called when the menu closes. |

**`OhmyuiMenuEntry`**: Entry of a menu, such as the one of an `OhmyuiDropdownMenu`.

**`OhmyuiMenuItem`**: Action, link or submenu in a menu.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `String` | Required | Text of the item. |
| `icon` | `Widget?` | `null` | Icon before the label, usually an `Icon`. The menu gives it its size and its color. |
| `shortcut` | `String` | `''` | Shortcut of the keyboard at the end of the item, such as `Ctrl+E`. The menu shows it and the application handles it. |
| `danger` | `bool` | `false` | Whether the item is in the color of the errors, for an action that destroys something. |
| `disabled` | `bool` | `false` | Whether the item cannot be chosen. |
| `href` | `String` | `''` | Destination: a path of the application, or an address when `linkMode` is `OhmyuiLinkMode.external`. |
| `linkMode` | `.internal` `.external` | `.internal` | Kind of link. |
| `children` | `List<OhmyuiMenuEntry>` | `<OhmyuiMenuEntry>[]` | Entries of the submenu that the item opens. |
| `onPressed` | `VoidCallback?` | `null` | Called when the item is chosen, in place of opening `href`. |

**`OhmyuiMenuCheckbox`**: Item of a menu that turns something on and off.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `String` | Required | Text of the item. |
| `checked` | `bool` | Required | Whether the item is checked. |
| `shortcut` | `String` | `''` | Shortcut of the keyboard at the end of the item. |
| `disabled` | `bool` | `false` | Whether the item cannot be chosen. |
| `onChanged` | `ValueChanged<bool>?` | Required | Called with the new state. When null, the item cannot be chosen. |

**`OhmyuiMenuRadio`**: Item of a menu that is one of more choices.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `String` | Required | Text of the choice. |
| `selected` | `bool` | Required | Whether it is the current choice. |
| `shortcut` | `String` | `''` | Shortcut of the keyboard at the end of the item. |
| `disabled` | `bool` | `false` | Whether the choice cannot be made. |
| `onSelected` | `VoidCallback?` | Required | Called when the user makes the choice. When null, it cannot be made. |

**`OhmyuiMenuSeparator`**: Line between two groups of items of a menu.

**`OhmyuiMenuLabel`**: Name of the items of a menu that follow it, up to the next name or line.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `String` | Required | The name. |

</template>
</PlatformTabs>
