<PlatformTabs>
<template #angular>

**`LinkComponent`**, `ohmyui-link`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | Required | Destination of the link: the router path, with an optional query string and fragment, when `mode` is `internal`, or the URL when `mode` is `external`. |
| `label` | `string` | `''` | Text of the link. |
| `mode` | `internal` `external` | `internal` | Kind of link. |
| `target` | `_self` `_blank` | `_blank` | Browsing context of an external link. |
| `variant` | `primary` `secondary` `neutral` `ghost` | `primary` | Color variant. |
| `size` | `sm` `md` `lg` | `md` | Size of the text and the icon. |
| `showExternalIcon` | `boolean` | `true` | Whether an external link shows the trailing icon. Internal links never show it. |

</template>
<template #react>

**`OhmyuiLink`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | Required | Destination of the link: the path of the application, with an optional query string and fragment, when `mode` is `internal`, or the URL when `mode` is `external`. Internal links open with the router of OhmyuiRouterProvider when there is one. |
| `label` | `string` | `''` | Text of the link. |
| `mode` | `internal` `external` | `internal` | Kind of link. |
| `target` | `_self` `_blank` | `_blank` | Browsing context of an external link. |
| `variant` | `primary` `secondary` `neutral` `ghost` | `primary` | Color variant. |
| `size` | `sm` `md` `lg` | `md` | Size of the text and the icon. |
| `showExternalIcon` | `boolean` | `true` | Whether an external link shows the trailing icon. Internal links never show it. |
| `ref` | `Ref<HTMLAnchorElement>` |  | Link element inside the host element. |

</template>
<template #flutter>

**`OhmyuiLink`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `String` | Required | Text of the link. |
| `href` | `String` | `''` | Destination: a path of the application, or an address when `mode` is `OhmyuiLinkMode.external`. |
| `mode` | `.internal` `.external` | `.internal` | Kind of link. |
| `variant` | `.primary` `.secondary` `.neutral` `.ghost` | `.primary` | Color variant. |
| `size` | `.sm` `.md` `.lg` | `.md` | Size of the text and of the icon. |
| `showExternalIcon` | `bool` | `true` | Whether an external link shows an icon after the text. |

| Callback | Type | Description |
| --- | --- | --- |
| `onPressed` | `VoidCallback?` | Called when the link is pressed, in place of opening `href`. |

</template>
</PlatformTabs>
