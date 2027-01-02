<PlatformTabs>
<template #angular>

**`PopoverComponent`**, `ohmyui-popover`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `''` | Title of the popover, which names the dialog. |
| `side` | `top` `bottom` `left` `right` | `bottom` | Side of the trigger where the popover opens. |
| `align` | `start` `center` `end` | `center` | Alignment of the popover along the side of the trigger. |
| `size` | `sm` `md` `lg` | `md` | Width of the popover. |
| `closable` | `boolean` | `true` | Whether the popover has a close button. |
| `ariaLabel` | `string` | `''` | Name of the dialog for screen readers when there is no title, in place of the default one. |
| `closeLabel` | `string` | `''` | Label of the close button, in place of the default one. |

| Output | Type | Description |
| --- | --- | --- |
| `opened` |  | Emitted when the popover opens. |
| `closed` |  | Emitted when the popover closes. |

**`PopoverTriggerDirective`**, `[ohmyuiPopoverTrigger]`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `ohmyuiPopoverTrigger` | `PopoverComponent \| null` | `null` | Popover opened by the trigger. |

</template>
<template #react>

**`OhmyuiPopover`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `ReactElement` | Required | Button that opens and closes the popover, such as a Button. |
| `title` | `string` | `''` | Title of the popover, which names the dialog. |
| `side` | `top` `bottom` `left` `right` | `bottom` | Side of the trigger where the popover opens. |
| `align` | `start` `center` `end` | `center` | Alignment of the popover along the side of the trigger. |
| `size` | `sm` `md` `lg` | `md` | Width of the popover. |
| `closable` | `boolean` | `true` | Whether the popover has a close button. |
| `ariaLabel` | `string` | `''` | Name of the dialog for screen readers when there is no title, in place of the default one. |
| `closeLabel` | `string` | `''` | Label of the close button, in place of the default one. |
| `visible` | `boolean` |  | Whether the popover is open, set by the application together with `onVisibleChange`. Leave it out to let the popover open and close itself. |
| `defaultVisible` | `boolean` | `false` | Whether the popover starts open when `visible` is left out. |
| `children` | `ReactNode` |  | Content of the popover. |
| `ref` | `Ref<HTMLDivElement>` |  | Dialog of the popover. |

| Callback | Type | Description |
| --- | --- | --- |
| `onVisibleChange` | `(visible: boolean) => void` | Called with the new open state when the user opens or closes it. |
| `onOpened` | `() => void` | Called when the popover opens. |
| `onClosed` | `() => void` | Called when the popover closes. |

</template>
<template #flutter>

**`OhmyuiPopover`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `Widget Function(BuildContext context, VoidCallback toggle)` | Required | Builds the control that opens and closes the popover: it calls `toggle` when it is pressed. |
| `title` | `String` | `''` | Title of the popover, also its name for screen readers. |
| `side` | `.top` `.bottom` `.start` `.end` | `.bottom` | Side of the trigger where the popover opens. |
| `align` | `.start` `.center` `.end` | `.center` | Alignment along the side of the trigger. |
| `size` | `.sm` `.md` `.lg` | `.md` | Width of the popover. |
| `closable` | `bool` | `true` | Whether the popover has a close button. |
| `semanticLabel` | `String` | `''` | Name that screen readers read without a `title`. When empty, "Details" in the language of the application. |
| `controller` | `MenuController?` | `null` | Opens and closes the popover from the application, such as from a button of its content. |
| `child` | `Widget` | Required | Content of the popover. |

| Callback | Type | Description |
| --- | --- | --- |
| `onOpened` | `VoidCallback?` | Called when the popover opens. |
| `onClosed` | `VoidCallback?` | Called when the popover closes. |

</template>
</PlatformTabs>
