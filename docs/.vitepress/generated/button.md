<PlatformTabs>
<template #angular>

**`ButtonComponent`**, `ohmyui-button`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `''` | Text of the button. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `ghost` `outline` `outline-error` `flat` | `primary` | Color variant. |
| `size` | `xs` `sm` `md` `lg` | `md` | Size of the button. |
| `rounded` | `none` `sm` `md` `lg` `full` | `md` | Corner radius. |
| `fullWidth` | `boolean` | `false` | Whether the button fills the width of its container. |
| `icon` | `LucideIconData \| null` | `null` | Lucide icon shown next to the label. |
| `iconPosition` | `left` `right` | `left` | Side of the label where the icon sits. |
| `iconOnly` | `boolean` | `false` | Whether the button shows only the icon, as a square. Set `ariaLabel` too: the button has no visible text. |
| `disabled` | `boolean` | `false` | Whether the button is disabled. |
| `loading` | `boolean` | `false` | Whether the button shows a spinner and ignores clicks. |
| `succeeded` | `boolean` | `false` | Whether the action of the button completed successfully. The button then shows a check icon and ignores clicks. |
| `succeededStyle` | `filled` `ghost` | `filled` | Look of the button in the succeeded state. |
| `succeededLabel` | `string` | `''` | Text shown in the succeeded state. When empty, the label is kept. |
| `mode` | `button` `link-internal` `link-external` | `button` | Element rendered: a native button, a router link or an external link. |
| `type` | `button` `submit` `reset` | `button` | Type of the native button, used when `mode` is `button`. |
| `href` | `string` | `''` | Destination of the link: the router path, with an optional query string, when `mode` is `link-internal`, or the URL when `mode` is `link-external`. |
| `target` | `_self` `_blank` | `_self` | Browsing context of an external link. |
| `ariaLabel` | `string` | `''` | Accessible label. When empty, the visible text is used. |

| Output | Type | Description |
| --- | --- | --- |
| `clicked` | `MouseEvent` | Emitted on click, unless the button is disabled, loading or succeeded. |

</template>
<template #react>

**`OhmyuiButton`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `''` | Text of the button. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `ghost` `outline` `outline-error` `flat` | `primary` | Color variant. |
| `size` | `xs` `sm` `md` `lg` | `md` | Size of the button. |
| `rounded` | `none` `sm` `md` `lg` `full` | `md` | Corner radius. |
| `fullWidth` | `boolean` | `false` | Whether the button fills the width of its container. |
| `icon` | `ReactNode` |  | Icon shown next to the label: a lucide-react icon, such as `<Plus />`. |
| `iconPosition` | `left` `right` | `left` | Side of the label where the icon sits. |
| `iconOnly` | `boolean` | `false` | Whether the button shows only the icon, as a square. Set `ariaLabel` too: the button has no visible text. |
| `disabled` | `boolean` | `false` | Whether the button is disabled. |
| `loading` | `boolean` | `false` | Whether the button shows a spinner and ignores clicks. |
| `succeeded` | `boolean` | `false` | Whether the action of the button completed successfully. The button then shows a check icon and ignores clicks. |
| `succeededStyle` | `filled` `ghost` | `filled` | Look of the button in the succeeded state. |
| `succeededLabel` | `string` | `''` | Text shown in the succeeded state. When empty, the label is kept. |
| `mode` | `button` `link-internal` `link-external` | `button` | Element rendered: a native button, an internal link or an external link. |
| `type` | `button` `submit` `reset` | `button` | Type of the native button, used when `mode` is `button`. |
| `href` | `string` | `''` | Destination of the link: the path of the application, with an optional query string, when `mode` is `link-internal`, or the URL when `mode` is `link-external`. Internal links open with the router of OhmyuiRouterProvider when there is one. |
| `target` | `_self` `_blank` | `_self` | Browsing context of an external link. |
| `ariaLabel` | `string` | `''` | Accessible label. When empty, the visible text is used. |
| `ref` | `Ref<HTMLButtonElement \| HTMLAnchorElement>` |  | Native button or link rendered by the component. |

| Callback | Type | Description |
| --- | --- | --- |
| `onClicked` | `(event: MouseEvent<HTMLElement>) => void` | Called on click, unless the button is disabled, loading or succeeded. |

</template>
<template #flutter>

**`OhmyuiButton`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `String` | `''` | Text of the button. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.ghost` `.outline` `.outlineError` `.flat` | `.primary` | Color variant. |
| `size` | `.xs` `.sm` `.md` `.lg` | `.md` | Size of the button. |
| `rounded` | `.none` `.sm` `.md` `.lg` `.full` | `.md` | Corner radius. |
| `icon` | `Widget?` | `null` | Icon next to the label, usually an `Icon`. The button gives it its size and its color. |
| `iconPosition` | `.start` `.end` | `.start` | Side of the label where the icon is. |
| `iconOnly` | `bool` | `false` | Whether the button shows only the icon, as a square. Its name is `semanticLabel`, or `label` when that is empty. |
| `disabled` | `bool` | `false` | Whether the button is disabled. It is also disabled when `onPressed` is null. |
| `loading` | `bool` | `false` | Whether the button shows a spinner and ignores the taps. |
| `succeeded` | `bool` | `false` | Whether the action of the button completed successfully. The button then shows a check icon and ignores the taps. |
| `succeededStyle` | `.filled` `.ghost` | `.filled` | Look of the button in the succeeded state. |
| `succeededLabel` | `String` | `''` | Text shown in the succeeded state. When empty, the label stays. |
| `semanticLabel` | `String` | `''` | Name that screen readers read. When empty, the visible text. |
| `focusNode` | `FocusNode?` | `null` | Focus of the button. |
| `autofocus` | `bool` | `false` | Whether the button takes the focus when it appears. |

| Callback | Type | Description |
| --- | --- | --- |
| `onPressed` | `VoidCallback?` | Called when the button is pressed, unless it is disabled, loading or succeeded. |

</template>
</PlatformTabs>
