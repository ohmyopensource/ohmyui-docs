<PlatformTabs>
<template #angular>

**`CardComponent`**, `ohmyui-card`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `default` `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `default` | Color variant: background, border and accent bar. |
| `padding` | `none` `sm` `md` `lg` | `md` | Inner padding. |
| `shadow` | `none` `sm` `md` `lg` | `md` | Elevation. |
| `radius` | `sm` `md` `lg` | `md` | Corner radius. |
| `stretchHeight` | `boolean` | `false` | Whether the card fills the height of its container. |
| `bordered` | `boolean` | `true` | Whether the card has a border. |
| `accentBar` | `boolean` | `false` | Whether the card has a bar in the accent color on its leading edge. |
| `mode` | `default` `link-internal` `link-external` | `default` | Element rendered: a container, a router link or an external link. |
| `clickable` | `boolean` | `false` | Whether the card acts as a button and emits `clicked`, when `mode` is `default`. Its accessible name is the text of its content. |
| `hoverable` | `boolean` | `false` | Whether the card rises on hover even when it is not interactive. |
| `href` | `string` | `''` | Destination of the link: the router path, with an optional query string, when `mode` is `link-internal`, or the URL when `mode` is `link-external`. |
| `target` | `_self` `_blank` | `_self` | Browsing context of an external link. |
| `ariaLabel` | `string` | `''` | Accessible label of a clickable card or a link whose content has no text. It takes the place of the content for screen readers: when the content has text, the label must contain it. |

| Output | Type | Description |
| --- | --- | --- |
| `clicked` | `MouseEvent` | Emitted on click and on Enter or Space when the card is clickable. |

</template>
<template #react>

**`OhmyuiCard`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `default` `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `default` | Color variant: background, border and accent bar. |
| `padding` | `none` `sm` `md` `lg` | `md` | Inner padding. |
| `shadow` | `none` `sm` `md` `lg` | `md` | Elevation. |
| `radius` | `sm` `md` `lg` | `md` | Corner radius. |
| `stretchHeight` | `boolean` | `false` | Whether the card fills the height of its container. |
| `bordered` | `boolean` | `true` | Whether the card has a border. |
| `accentBar` | `boolean` | `false` | Whether the card has a bar in the accent color on its leading edge. |
| `mode` | `default` `link-internal` `link-external` | `default` | Element rendered: a container, an internal or an external link. |
| `clickable` | `boolean` | `false` | Whether the card acts as a button and calls `onClicked`, when `mode` is `default`. Its accessible name is the text of its content. |
| `hoverable` | `boolean` | `false` | Whether the card rises on hover even when it is not interactive. |
| `href` | `string` | `''` | Destination of the link: the path of the application, with an optional query string and fragment, when `mode` is `link-internal`, or the URL when `mode` is `link-external`. Internal links open with the router of OhmyuiRouterProvider when there is one. |
| `target` | `_self` `_blank` | `_self` | Browsing context of an external link. |
| `ariaLabel` | `string` | `''` | Accessible label of a clickable card or a link whose content has no text. It takes the place of the content for screen readers: when the content has text, the label must contain it. |
| `children` | `ReactNode` |  | Content of the card. |
| `ref` | `Ref<HTMLElement>` |  | Card element inside the host element. |

| Callback | Type | Description |
| --- | --- | --- |
| `onClicked` | `(event: MouseEvent<HTMLElement>) => void` | Called on click and on Enter or Space when the card is clickable. |

</template>
<template #flutter>

**`OhmyuiCard`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `.standard` `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.standard` | Color variant: background, border and accent bar. |
| `padding` | `.none` `.sm` `.md` `.lg` | `.md` | Space around the content. |
| `shadow` | `.none` `.sm` `.md` `.lg` | `.md` | Shadow. |
| `radius` | `.sm` `.md` `.lg` | `.md` | Corner radius. |
| `bordered` | `bool` | `true` | Whether the card has a border. |
| `accentBar` | `bool` | `false` | Whether the card has a bar in the accent color at its start. |
| `hoverable` | `bool` | `false` | Whether the card rises under the mouse also when it is not a button or a link. |
| `href` | `String` | `''` | Destination of a card that is a link: a path of the application, or an address when `linkMode` is `OhmyuiLinkMode.external`. |
| `linkMode` | `.internal` `.external` | `.internal` | Kind of link. |
| `semanticLabel` | `String` | `''` | Name that screen readers read for a card that is a button or a link. When empty, the texts of its content. |
| `child` | `Widget` | Required | Content of the card. |

| Callback | Type | Description |
| --- | --- | --- |
| `onPressed` | `VoidCallback?` | Called when the card is pressed, in place of opening `href`. |

</template>
</PlatformTabs>
