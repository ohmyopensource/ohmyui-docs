<PlatformTabs>
<template #angular>

**`CommandPaletteComponent`**, `ohmyui-command-palette`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `commands` | `readonly CommandPaletteItem[]` | `[]` | Commands of the first page. |
| `recent` | `readonly string[]` | `[]` | Keys of the recent commands, the most recent first, shown before the others when the field is empty. The application keeps them. |
| `recentLimit` | `number` | `5` | Most recent commands shown. |
| `filter` | `contains` `none` | `contains` | How the typed text filters the commands. |
| `loading` | `boolean` | `false` | Whether more commands are loading. |
| `hotkey` | `string \| null` | `mod+k` | Shortcut that opens and closes the palette, such as `mod+k` (Cmd+K on Apple devices, Ctrl+K elsewhere), `ctrl+shift+p` or `/`; null for none. |
| `visible` | `boolean` | `false` | Whether the palette is open. |
| `placeholder` | `string` | `''` | Text of the empty field; "Type a command or search…" by default. |
| `ariaLabel` | `string` | `''` | Name of the dialog; "Command palette" by default. |
| `closeOnSelect` | `boolean` | `true` | Whether choosing a command closes the palette. |
| `showHints` | `boolean` | `true` | Whether the keys to move, choose and close are shown at the bottom. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the highlighted command and of the focus. |
| `size` | `sm` `md` `lg` | `md` | Size of the palette. |

| Output | Type | Description |
| --- | --- | --- |
| `selected` | `CommandPaletteSelection` | Emitted with the command that the user chooses. |
| `searchChange` | `string` | Emitted with the typed text, for commands filtered elsewhere, and with an empty text when the palette empties the field: on another page and when it closes. |
| `visibleChange` | `boolean` | Emitted when the palette opens or closes. |
| `opened` |  | Emitted when the palette has opened. |
| `closed` |  | Emitted when the palette has closed. |

**`CommandPaletteTriggerDirective`**, `[ohmyuiCommandPaletteTrigger]`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `ohmyuiCommandPaletteTrigger` | `CommandPaletteComponent \| null` | `null` | Command palette opened by the button. |

**`CommandPaletteItem`**: A command of the palette.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` |  | Key of the command, for `recent` and the events; the label by default. |
| `label` | `string` | Required | Text of the command. |
| `description` | `string` |  | Second line of the command, in a smaller and lighter text. |
| `icon` | `LucideIconData \| null` |  | Icon before the label. |
| `group` | `string` |  | Name of the group of the command. |
| `keywords` | `string[]` |  | More words that find the command, such as `dark` for "Change theme". |
| `shortcut` | `string` |  | Keyboard shortcut shown at the end, such as `Ctrl+Shift+P`. The palette shows it and the application handles it. |
| `disabled` | `boolean` |  | Whether the command cannot be chosen. |
| `children` | `CommandPaletteItem[]` |  | Commands of the page that the command opens. |
| `placeholder` | `string` |  | Text of the empty field on the page of the command. |

**`CommandPaletteSelection`**: A command chosen in the palette.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `item` | `CommandPaletteItem` | Required | The chosen command. |
| `path` | `CommandPaletteItem[]` | Required | Commands with children that lead to it, from the first page. |

</template>
<template #react>

**`OhmyuiCommandPalette`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `ReactElement` |  | Button that opens the palette, such as a Button. Leave it out to open the palette only with `hotkey` or with `visible`. |
| `commands` | `readonly OhmyuiCommandPaletteItem[]` | `[]` | Commands of the first page. |
| `recent` | `readonly string[]` | `[]` | Keys of the recent commands, the most recent first, shown before the others when the field is empty. The application keeps them. |
| `recentLimit` | `number` | `5` | Most recent commands shown. |
| `filter` | `contains` `none` | `contains` | How the typed text filters the commands. |
| `loading` | `boolean` | `false` | Whether more commands are loading. |
| `hotkey` | `string \| null` | `mod+k` | Shortcut that opens and closes the palette, such as `mod+k` (Cmd+K on Apple devices, Ctrl+K elsewhere), `ctrl+shift+p` or `/`; null for none. |
| `visible` | `boolean` |  | Whether the palette is open, set by the application together with `onVisibleChange`. Leave it out to let the palette open and close itself. |
| `defaultVisible` | `boolean` | `false` | Whether the palette starts open when `visible` is left out. |
| `placeholder` | `string` | `''` | Text of the empty field; "Type a command or search…" without it. |
| `ariaLabel` | `string` | `''` | Name of the dialog; "Command palette" without it. |
| `closeOnSelect` | `boolean` | `true` | Whether choosing a command closes the palette. |
| `showHints` | `boolean` | `true` | Whether the keys to move, choose and close are shown at the bottom. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the highlighted command and of the focus. |
| `size` | `sm` `md` `lg` | `md` | Size of the palette. |
| `ref` | `Ref<HTMLDialogElement>` |  | Native dialog, inside the host element. |

| Callback | Type | Description |
| --- | --- | --- |
| `onSelected` | `(selection: OhmyuiCommandPaletteSelection) => void` | Called with the command that the user chooses, once the palette closes. |
| `onSearchChange` | `(text: string) => void` | Called with the typed text, for commands filtered elsewhere, and with an empty text when the palette empties the field: on another page and when it closes. |
| `onVisibleChange` | `(visible: boolean) => void` | Called with the new open state when the user opens or closes the palette. |
| `onOpened` | `() => void` | Called when the palette opens. |
| `onClosed` | `() => void` | Called when the palette closes. |

**`OhmyuiCommandPaletteItem`**: A command of the palette.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` |  | Key of the command, for `recent` and the callbacks; the label without it. |
| `label` | `string` | Required | Text of the command. |
| `description` | `string` |  | Second line of the command, in a smaller and lighter text. |
| `icon` | `ReactNode` |  | Icon before the label, such as `<Upload />` from lucide-react. |
| `group` | `string` |  | Name of the group of the command. |
| `keywords` | `readonly string[]` |  | More words that find the command, such as `dark` for "Change theme". |
| `shortcut` | `string` |  | Keyboard shortcut shown at the end, such as `Ctrl+Shift+P`. The palette shows it and the application handles it. |
| `disabled` | `boolean` |  | Whether the command cannot be chosen. |
| `children` | `readonly OhmyuiCommandPaletteItem[]` |  | Commands of the page that the command opens. |
| `placeholder` | `string` |  | Text of the empty field on the page of the command. |

**`OhmyuiCommandPaletteSelection`**: A command chosen in the palette.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `item` | `OhmyuiCommandPaletteItem` | Required | The chosen command. |
| `path` | `OhmyuiCommandPaletteItem[]` | Required | Commands with children that lead to it, from the first page. |

</template>
<template #flutter>

**`OhmyuiCommandPalette`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `Widget Function(BuildContext context, VoidCallback open)?` | `null` | Builds the button that opens the palette, or a whole page with it: it calls `open` when it is pressed. When null, only the `hotkey` and the `controller` open the palette, which takes no space in the page. |
| `commands` | `List<OhmyuiCommand>` | Required | Commands of the first page. |
| `recent` | `List<Object>` | `<Object>[]` | Keys of the recent commands, the most recent first, shown before the others when the field is empty. The application keeps them, with the `OhmyuiCommand.key` of the ones that `onSelected` receives. |
| `recentLimit` | `int` | `5` | Most recent commands shown. |
| `filter` | `.contains` `.none` | `.contains` | How the text that the user types filters the commands. |
| `loading` | `bool` | `false` | Whether more commands are loading, with a row that says it. |
| `hotkey` | `String?` | `mod+k` | Shortcut that opens and closes the palette, such as `mod+k` (Cmd+K on Apple devices, Ctrl+K elsewhere), `ctrl+shift+p` or `/`. When null, there is none. |
| `placeholder` | `String` | `''` | Text of the empty field. When empty, "Type a command or search…" in the language of the application. |
| `semanticLabel` | `String` | `''` | Name that screen readers read. When empty, "Command palette" in the language of the application. |
| `closeOnSelect` | `bool` | `true` | Whether the palette closes when a command is chosen. |
| `showHints` | `bool` | `true` | Whether the keys to move, choose and close are shown at the bottom. They are not on a phone. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the highlighted command and of the focus. |
| `size` | `.sm` `.md` `.lg` | `.md` | Width of the palette, and size of its commands. |
| `controller` | `OhmyuiCommandPaletteController?` | `null` | Opens and closes the palette from the application. |

| Callback | Type | Description |
| --- | --- | --- |
| `onSelected` | `void Function(OhmyuiCommand command, List<OhmyuiCommand> path)? ` | Called with the command that the user chooses, once the palette has closed, and with the ones that lead to it from the first page. The `OhmyuiCommand.onPressed` of the command is called after it. |
| `onSearchChanged` | `ValueChanged<String>?` | Called with the text that the user types, for the commands filtered elsewhere, and with an empty one when the palette empties the field: on another page and when it closes. |
| `onOpened` | `VoidCallback?` | Called when the palette opens. |
| `onClosed` | `VoidCallback?` | Called when the palette closes. |

**`OhmyuiCommand`**: Command of an `OhmyuiCommandPalette`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `Object?` | `null` | Key of the command, for the recent ones. When null, the `label`. |
| `label` | `String` | Required | Text of the command. |
| `description` | `String` | `''` | Second line of the command, in a smaller and lighter text. |
| `icon` | `Widget?` | `null` | Icon before the label, usually an `Icon`. The palette gives it its size and its color. |
| `group` | `String` | `''` | Name of the group of the command. When empty, the command is in no group. |
| `keywords` | `List<String>` | `<String>[]` | More words that find the command, such as `dark` for "Change theme". |
| `shortcut` | `String` | `''` | Keyboard shortcut shown at the end, such as `Ctrl+Shift+P`. The palette shows it and the application handles it. |
| `disabled` | `bool` | `false` | Whether the command cannot be chosen. |
| `children` | `List<OhmyuiCommand>?` | `null` | Commands of the page that the command opens. When null, the command is chosen. |
| `placeholder` | `String` | `''` | Text of the empty field on the page of the command. When empty, the one of the palette. |
| `onPressed` | `VoidCallback?` | `null` | Called when the command is chosen, once the palette has closed. |

**`OhmyuiCommandPaletteController`**: Opens and closes an `OhmyuiCommandPalette`.

</template>
</PlatformTabs>
