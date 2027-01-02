<PlatformTabs>
<template #angular>

**`FabComponent`**, `ohmyui-fab`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `LucideIconData \| null` | `LucidePlus.icon` | Icon of the button. |
| `label` | `string` | `''` | Name of the action. It is the accessible name of the button, and the visible text with `extended`. |
| `extended` | `boolean` | `false` | Whether the button shows its label beside the icon. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the button. |
| `size` | `sm` `md` `lg` | `md` | Size of the button. |
| `placement` | `inline` `bottom-end` `bottom-start` `top-end` `top-start` | `inline` | Place of the button. |
| `disabled` | `boolean` | `false` | Whether the button is disabled. |
| `type` | `button` `submit` `reset` | `button` | Type of the native button. |
| `ariaExpanded` | `boolean \| null` | `null` | Whether the popup that the button opens is open (`aria-expanded`), or `null` when the button opens nothing. |
| `ariaControls` | `string` | `''` | Id of the element that the button opens (`aria-controls`). |
| `ariaHaspopup` | `menu` `dialog` `listbox` `null` | `null` | Kind of popup that the button opens (`aria-haspopup`). |

| Output | Type | Description |
| --- | --- | --- |
| `clicked` | `MouseEvent` | Emitted when the button is clicked. |

</template>
<template #react>

**`OhmyuiFab`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `ReactNode` | `<Plus />` | Icon of the button, such as `<Pencil />` from lucide-react, a plus by default. `null` leaves it out. |
| `label` | `string` | Required | Name of the action. It is the accessible name of the button, and the visible text with `extended`. |
| `extended` | `boolean` | `false` | Whether the button shows its label beside the icon. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the button. |
| `size` | `sm` `md` `lg` | `md` | Size of the button. |
| `placement` | `inline` `bottom-end` `bottom-start` `top-end` `top-start` | `inline` | Place of the button. |
| `disabled` | `boolean` | `false` | Whether the button is disabled. |
| `type` | `button` `submit` `reset` | `button` | Type of the native button. |
| `ariaExpanded` | `boolean` |  | Whether the popup that the button opens is open (`aria-expanded`). Leave it out when the button opens nothing. |
| `ariaControls` | `string` | `''` | Id of the element that the button opens (`aria-controls`). |
| `ariaHaspopup` | `menu` `dialog` `listbox` |  | Kind of popup that the button opens (`aria-haspopup`). |
| `ref` | `Ref<HTMLButtonElement>` |  | Native button. |

| Callback | Type | Description |
| --- | --- | --- |
| `onClicked` | `(event: MouseEvent<HTMLButtonElement>) => void` | Called when the button is clicked. |

</template>
<template #flutter>

**`OhmyuiFab`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `String` | Required | Name of the action. Screen readers read it, and it shows when the button is `extended`. |
| `icon` | `Widget?` | `Icon(OhmyuiIcons.plus)` | Icon of the button, usually an `Icon`. The button gives it its size and its color. |
| `extended` | `bool` | `false` | Whether the label shows beside the icon. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the button. |
| `size` | `.sm` `.md` `.lg` | `.md` | Size of the button. |
| `placement` | `.inline` `.bottomEnd` `.bottomStart` `.topEnd` `.topStart` | `.inline` | Place of the button. |
| `disabled` | `bool` | `false` | Whether the button is disabled. It is also disabled when `onPressed` is null. |
| `focusNode` | `FocusNode?` | `null` | Focus of the button. |
| `autofocus` | `bool` | `false` | Whether the button takes the focus when it appears. |

| Callback | Type | Description |
| --- | --- | --- |
| `onPressed` | `VoidCallback?` | Called when the button is pressed. |

</template>
</PlatformTabs>
