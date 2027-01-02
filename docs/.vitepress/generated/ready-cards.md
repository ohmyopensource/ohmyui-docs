<PlatformTabs>
<template #angular>

**`CardSimpleComponent`**, `ohmyui-card-simple`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `LucideIconData \| null` | `null` | Lucide icon shown in the tile above the title. |
| `title` | `string` | `''` | Title of the card. |
| `body` | `string` | `''` | Text below the title. |
| `variant` | `default` `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `default` | Color variant of the card and of the icon tile. |
| `padding` | `none` `sm` `md` `lg` | `md` | Inner padding. |
| `shadow` | `none` `sm` `md` `lg` | `md` | Elevation. |
| `bordered` | `boolean` | `true` | Whether the card has a border. |
| `accentBar` | `boolean` | `false` | Whether the card has a bar in the accent color on its leading edge. |
| `stretchHeight` | `boolean` | `false` | Whether the card fills the height of its container. |
| `hoverable` | `boolean` | `false` | Whether the card rises on hover even when it is not interactive. |
| `clickable` | `boolean` | `false` | Whether the card acts as a button and emits `clicked`, when `mode` is `default`. |
| `mode` | `default` `link-internal` `link-external` | `default` | Element rendered: a container, a router link or an external link. |
| `href` | `string` | `''` | Router path or URL of the link, when `mode` is a link. |
| `target` | `_self` `_blank` | `_self` | Browsing context of an external link. |
| `ariaLabel` | `string` | `''` | Accessible label of a clickable card or a link, in place of its text for screen readers: it must contain the visible text. |

| Output | Type | Description |
| --- | --- | --- |
| `clicked` | `MouseEvent` | Emitted on click and on Enter or Space when the card is clickable. |

**`CardMinimalComponent`**, `ohmyui-card-minimal`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `LucideIconData \| null` | `null` | Lucide icon shown in the tile before the text. |
| `title` | `string` | `''` | Title of the card. |
| `subtitle` | `string` | `''` | Text below the title. |
| `variant` | `default` `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `default` | Color variant of the card and of the icon tile. |
| `padding` | `none` `sm` `md` `lg` | `md` | Inner padding. |
| `shadow` | `none` `sm` `md` `lg` | `md` | Elevation. |
| `bordered` | `boolean` | `true` | Whether the card has a border. |
| `stretchHeight` | `boolean` | `false` | Whether the card fills the height of its container. |
| `hoverable` | `boolean` | `false` | Whether the card rises on hover even when it is not interactive. |
| `clickable` | `boolean` | `false` | Whether the card acts as a button and emits `clicked`, when `mode` is `default`. |
| `mode` | `default` `link-internal` `link-external` | `default` | Element rendered: a container, a router link or an external link. |
| `href` | `string` | `''` | Router path or URL of the link, when `mode` is a link. |
| `target` | `_self` `_blank` | `_self` | Browsing context of an external link. |
| `ariaLabel` | `string` | `''` | Accessible label of a clickable card or a link, in place of its text for screen readers: it must contain the visible text. |

| Output | Type | Description |
| --- | --- | --- |
| `clicked` | `MouseEvent` | Emitted on click and on Enter or Space when the card is clickable. |

**`CardNavComponent`**, `ohmyui-card-nav`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `''` | Title of the card. |
| `subtitle` | `string` | `''` | Text below the title. |
| `icon` | `LucideIconData \| null` | `null` | Lucide icon shown in the tile before the text. |
| `variant` | `default` `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `default` | Color variant of the card and of the icon tile. |
| `padding` | `none` `sm` `md` `lg` | `md` | Inner padding. |
| `shadow` | `none` `sm` `md` `lg` | `md` | Elevation. |
| `bordered` | `boolean` | `true` | Whether the card has a border. |
| `stretchHeight` | `boolean` | `false` | Whether the card fills the height of its container. |
| `mode` | `default` `link-internal` `link-external` | `default` | Element rendered: a button that emits `clicked`, a router link or an external link. |
| `href` | `string` | `''` | Router path or URL of the link, when `mode` is a link. |
| `target` | `_self` `_blank` | `_self` | Browsing context of an external link. |
| `ariaLabel` | `string` | `''` | Accessible label, in place of the title and the subtitle: it must contain them. When empty, the title and the subtitle are used. |

| Output | Type | Description |
| --- | --- | --- |
| `clicked` | `MouseEvent` | Emitted on click and on Enter or Space when `mode` is `default`. |

**`CardStatComponent`**, `ohmyui-card-stat`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `0` | Figure shown in large type. |
| `label` | `string` | `''` | Text that describes the figure. |
| `prefix` | `string` | `''` | Text before the figure, such as a currency symbol. |
| `suffix` | `string` | `''` | Text after the figure, such as a unit or a percent sign. |
| `icon` | `LucideIconData \| null` | `null` | Lucide icon shown in the tile above the figure. |
| `trend` | `CardStatTrend \| null` | `null` | Change of the figure, shown below the label. |
| `variant` | `default` `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `default` | Color variant of the card and of the icon tile. |
| `padding` | `none` `sm` `md` `lg` | `md` | Inner padding. |
| `shadow` | `none` `sm` `md` `lg` | `md` | Elevation. |
| `bordered` | `boolean` | `true` | Whether the card has a border. |
| `accentBar` | `boolean` | `false` | Whether the card has a bar in the accent color on its leading edge. |
| `stretchHeight` | `boolean` | `false` | Whether the card fills the height of its container. |

**`CardStatusComponent`**, `ohmyui-card-status`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `success` `warning` `error` `info` `neutral` | `success` | State: the colors of the card, of the accent bar and of the icon. |
| `icon` | `LucideIconData \| null` | `null` | Lucide icon of the tile. When null, the icon of the state is used. |
| `title` | `string` | `''` | Title of the card. |
| `description` | `string` | `''` | Text below the title. |
| `padding` | `none` `sm` `md` `lg` | `md` | Inner padding. |
| `shadow` | `none` `sm` `md` `lg` | `md` | Elevation. |
| `bordered` | `boolean` | `true` | Whether the card has a border. |
| `stretchHeight` | `boolean` | `false` | Whether the card fills the height of its container. |
| `hoverable` | `boolean` | `false` | Whether the card rises on hover even when it is not interactive. |
| `clickable` | `boolean` | `false` | Whether the card acts as a button and emits `clicked`. |
| `ariaLabel` | `string` | `''` | Accessible label of a clickable card, in place of its text for screen readers: it must contain the visible text. |

| Output | Type | Description |
| --- | --- | --- |
| `clicked` | `MouseEvent` | Emitted on click and on Enter or Space when the card is clickable. |

**`CardTeamComponent`**, `ohmyui-card-team`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `member` | `CardTeamMember` | Required | Member shown by the card. |
| `description` | `string` | `''` | Text below the name and the role. |
| `padding` | `none` `sm` `md` `lg` | `md` | Inner padding. |
| `shadow` | `none` `sm` `md` `lg` | `md` | Elevation. |
| `bordered` | `boolean` | `true` | Whether the card has a border. |
| `hoverable` | `boolean` | `false` | Whether the card rises on hover. |
| `stretchHeight` | `boolean` | `false` | Whether the card fills the height of its container. |

**`CardReviewComponent`**, `ohmyui-card-review`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `rating` | `number` | `5` | Rating from 0 to 5; a fraction shows a half star. |
| `body` | `string` | `''` | Text of the review, shown as a quotation. |
| `reviewer` | `CardReviewer` | Required | Author of the review. |
| `verified` | `boolean` | `false` | Whether the reviewer has a verified mark. |
| `showRatingNumber` | `boolean` | `true` | Whether the rating number is shown next to the stars. |
| `padding` | `none` `sm` `md` `lg` | `md` | Inner padding. |
| `shadow` | `none` `sm` `md` `lg` | `md` | Elevation. |
| `bordered` | `boolean` | `true` | Whether the card has a border. |
| `hoverable` | `boolean` | `false` | Whether the card rises on hover. |
| `stretchHeight` | `boolean` | `false` | Whether the card fills the height of its container. |

**`CardStatTrend`**: Change of a figure: its direction and the text that describes it.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `direction` | `up` `down` `neutral` | Required | Direction of the change. |
| `value` | `string` | Required | Text of the change, for example `+12%`. |

**`CardTeamMember`**: Member of a team shown by a team card.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | Required | Name of the member, also the source of the avatar initials. |
| `role` | `string` | Required | Role of the member in the team. |
| `avatarSrc` | `string` |  | URL of the avatar image. |

**`CardReviewer`**: Author of a review.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | Required | Name of the reviewer, also the source of the avatar initials. |
| `detail` | `string` |  | Line below the name, such as a role, a company or a place. |
| `avatarSrc` | `string` |  | URL of the avatar image. |

</template>
<template #react>

**`OhmyuiCardSimple`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `ReactNode` | `null` | Icon shown in the tile above the title, such as `<Bell />`. |
| `title` | `string` | `''` | Title of the card. |
| `body` | `string` | `''` | Text below the title. |
| `variant` | `default` `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `default` | Color variant: background, border and accent bar. |
| `padding` | `none` `sm` `md` `lg` |  | Inner padding. |
| `shadow` | `none` `sm` `md` `lg` |  | Elevation. |
| `stretchHeight` | `boolean` |  | Whether the card fills the height of its container. |
| `bordered` | `boolean` |  | Whether the card has a border. |
| `accentBar` | `boolean` |  | Whether the card has a bar in the accent color on its leading edge. |
| `mode` | `default` `link-internal` `link-external` |  | Element rendered: a container, an internal or an external link. |
| `clickable` | `boolean` |  | Whether the card acts as a button and calls `onClicked`, when `mode` is `default`. Its accessible name is the text of its content. |
| `hoverable` | `boolean` |  | Whether the card rises on hover even when it is not interactive. |
| `href` | `string` |  | Destination of the link: the path of the application, with an optional query string and fragment, when `mode` is `link-internal`, or the URL when `mode` is `link-external`. Internal links open with the router of OhmyuiRouterProvider when there is one. |
| `target` | `_self` `_blank` |  | Browsing context of an external link. |
| `ariaLabel` | `string` |  | Accessible label of a clickable card or a link whose content has no text. It takes the place of the content for screen readers: when the content has text, the label must contain it. |
| `children` | `ReactNode` |  | Content of the card. |
| `ref` | `Ref<HTMLElement>` |  | Card element inside the host element. |

| Callback | Type | Description |
| --- | --- | --- |
| `onClicked` | `(event: MouseEvent<HTMLElement>) => void` | Called on click and on Enter or Space when the card is clickable. |

**`OhmyuiCardMinimal`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `ReactNode` | `null` | Icon shown in the tile before the text, such as `<Mail />`. |
| `title` | `string` | `''` | Title of the card. |
| `subtitle` | `string` | `''` | Text below the title. |
| `variant` | `default` `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `default` | Color variant: background, border and accent bar. |
| `padding` | `none` `sm` `md` `lg` |  | Inner padding. |
| `shadow` | `none` `sm` `md` `lg` |  | Elevation. |
| `stretchHeight` | `boolean` |  | Whether the card fills the height of its container. |
| `bordered` | `boolean` |  | Whether the card has a border. |
| `mode` | `default` `link-internal` `link-external` |  | Element rendered: a container, an internal or an external link. |
| `clickable` | `boolean` |  | Whether the card acts as a button and calls `onClicked`, when `mode` is `default`. Its accessible name is the text of its content. |
| `hoverable` | `boolean` |  | Whether the card rises on hover even when it is not interactive. |
| `href` | `string` |  | Destination of the link: the path of the application, with an optional query string and fragment, when `mode` is `link-internal`, or the URL when `mode` is `link-external`. Internal links open with the router of OhmyuiRouterProvider when there is one. |
| `target` | `_self` `_blank` |  | Browsing context of an external link. |
| `ariaLabel` | `string` |  | Accessible label of a clickable card or a link whose content has no text. It takes the place of the content for screen readers: when the content has text, the label must contain it. |
| `children` | `ReactNode` |  | Content of the card. |
| `ref` | `Ref<HTMLElement>` |  | Card element inside the host element. |

| Callback | Type | Description |
| --- | --- | --- |
| `onClicked` | `(event: MouseEvent<HTMLElement>) => void` | Called on click and on Enter or Space when the card is clickable. |

**`OhmyuiCardNav`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `''` | Title of the card. |
| `subtitle` | `string` | `''` | Text below the title. |
| `icon` | `ReactNode` | `null` | Icon shown in the tile before the text, such as `<Settings />`. |
| `variant` | `default` `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `default` | Color variant: background, border and accent bar. |
| `padding` | `none` `sm` `md` `lg` |  | Inner padding. |
| `shadow` | `none` `sm` `md` `lg` |  | Elevation. |
| `stretchHeight` | `boolean` |  | Whether the card fills the height of its container. |
| `bordered` | `boolean` |  | Whether the card has a border. |
| `mode` | `default` `link-internal` `link-external` | `default` | Element rendered: a container, an internal or an external link. |
| `href` | `string` |  | Destination of the link: the path of the application, with an optional query string and fragment, when `mode` is `link-internal`, or the URL when `mode` is `link-external`. Internal links open with the router of OhmyuiRouterProvider when there is one. |
| `target` | `_self` `_blank` |  | Browsing context of an external link. |
| `ariaLabel` | `string` |  | Accessible label of a clickable card or a link whose content has no text. It takes the place of the content for screen readers: when the content has text, the label must contain it. |
| `ref` | `Ref<HTMLElement>` |  | Card element inside the host element. |

| Callback | Type | Description |
| --- | --- | --- |
| `onClicked` | `(event: MouseEvent<HTMLElement>) => void` | Called on click and on Enter or Space when the card is clickable. |

**`OhmyuiCardStat`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `0` | Figure shown in large type. |
| `label` | `string` | `''` | Text that describes the figure. |
| `prefix` | `string` | `''` | Text before the figure, such as a currency symbol. |
| `suffix` | `string` | `''` | Text after the figure, such as a unit or a percent sign. |
| `icon` | `ReactNode` | `null` | Icon shown in the tile above the figure, such as `<User />`. |
| `trend` | `OhmyuiCardStatTrend \| null` | `null` | Change of the figure, shown below the label. |
| `variant` | `default` `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `default` | Color variant: background, border and accent bar. |
| `padding` | `none` `sm` `md` `lg` |  | Inner padding. |
| `shadow` | `none` `sm` `md` `lg` |  | Elevation. |
| `stretchHeight` | `boolean` |  | Whether the card fills the height of its container. |
| `bordered` | `boolean` |  | Whether the card has a border. |
| `accentBar` | `boolean` |  | Whether the card has a bar in the accent color on its leading edge. |
| `ref` | `Ref<HTMLElement>` |  | Card element inside the host element. |

**`OhmyuiCardStatus`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `success` `warning` `error` `info` `neutral` | `success` | State: the colors of the card, of the accent bar and of the icon. |
| `icon` | `ReactNode` | `null` | Icon of the tile, such as `<Bell />`. Without it, the one of the state. |
| `title` | `string` | `''` | Title of the card. |
| `description` | `string` | `''` | Text below the title. |
| `padding` | `none` `sm` `md` `lg` |  | Inner padding. |
| `shadow` | `none` `sm` `md` `lg` |  | Elevation. |
| `stretchHeight` | `boolean` |  | Whether the card fills the height of its container. |
| `bordered` | `boolean` |  | Whether the card has a border. |
| `clickable` | `boolean` |  | Whether the card acts as a button and calls `onClicked`, when `mode` is `default`. Its accessible name is the text of its content. |
| `hoverable` | `boolean` |  | Whether the card rises on hover even when it is not interactive. |
| `ariaLabel` | `string` |  | Accessible label of a clickable card or a link whose content has no text. It takes the place of the content for screen readers: when the content has text, the label must contain it. |
| `children` | `ReactNode` |  | Content of the card. |
| `ref` | `Ref<HTMLElement>` |  | Card element inside the host element. |

| Callback | Type | Description |
| --- | --- | --- |
| `onClicked` | `(event: MouseEvent<HTMLElement>) => void` | Called on click and on Enter or Space when the card is clickable. |

**`OhmyuiCardTeam`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `member` | `OhmyuiCardTeamMember` | Required | Member shown by the card. |
| `description` | `string` | `''` | Text below the name and the role. |
| `padding` | `none` `sm` `md` `lg` |  | Inner padding. |
| `shadow` | `none` `sm` `md` `lg` |  | Elevation. |
| `stretchHeight` | `boolean` |  | Whether the card fills the height of its container. |
| `bordered` | `boolean` |  | Whether the card has a border. |
| `hoverable` | `boolean` |  | Whether the card rises on hover even when it is not interactive. |
| `children` | `ReactNode` |  | Content of the card. |
| `ref` | `Ref<HTMLElement>` |  | Card element inside the host element. |

**`OhmyuiCardReview`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `rating` | `number` | `5` | Rating from 0 to 5; a fraction shows a half star. |
| `body` | `string` | `''` | Text of the review, shown as a quotation. |
| `reviewer` | `OhmyuiCardReviewer` | Required | Author of the review. |
| `verified` | `boolean` | `false` | Whether the reviewer has a verified mark. |
| `showRatingNumber` | `boolean` | `true` | Whether the rating number is shown next to the stars. |
| `padding` | `none` `sm` `md` `lg` |  | Inner padding. |
| `shadow` | `none` `sm` `md` `lg` |  | Elevation. |
| `stretchHeight` | `boolean` |  | Whether the card fills the height of its container. |
| `bordered` | `boolean` |  | Whether the card has a border. |
| `hoverable` | `boolean` |  | Whether the card rises on hover even when it is not interactive. |
| `ref` | `Ref<HTMLElement>` |  | Card element inside the host element. |

**`OhmyuiCardStatTrend`**: Change of a figure: its direction and the text that describes it.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `direction` | `up` `down` `neutral` | Required | Direction of the change. |
| `value` | `string` | Required | Text of the change, for example `+12%`. |

**`OhmyuiCardTeamMember`**: Member of a team shown by a team card.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | Required | Name of the member, also the source of the avatar initials. |
| `role` | `string` | Required | Role of the member in the team. |
| `avatarSrc` | `string` |  | URL of the avatar image. |

**`OhmyuiCardReviewer`**: Author of a review.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | Required | Name of the reviewer, also the source of the avatar initials. |
| `detail` | `string` |  | Line below the name, such as a role, a company or a place. |
| `avatarSrc` | `string` |  | URL of the avatar image. |

</template>
<template #flutter>

**`OhmyuiCardSimple`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `Widget?` | `null` | Icon above the title, usually an `Icon`. The card gives it its size and its color. |
| `title` | `String` | `''` | Title of the card. |
| `body` | `String` | `''` | Text below the title. |
| `variant` | `.standard` `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.standard` | Color variant of the card and of the icon. |
| `padding` | `.none` `.sm` `.md` `.lg` | `.md` | Space around the content. |
| `shadow` | `.none` `.sm` `.md` `.lg` | `.md` | Shadow. |
| `bordered` | `bool` | `true` | Whether the card has a border. |
| `accentBar` | `bool` | `false` | Whether the card has a bar in the accent color at its start. |
| `hoverable` | `bool` | `false` | Whether the card rises under the mouse also when it is not a button or a link. |
| `href` | `String` | `''` | Destination of a card that is a link: a path of the application, or an address when `linkMode` is `OhmyuiLinkMode.external`. |
| `linkMode` | `.internal` `.external` | `.internal` | Kind of link. |
| `semanticLabel` | `String` | `''` | Name that screen readers read for a card that is a button or a link. When empty, its texts. |
| `child` | `Widget?` | `null` | Content below the text. |

| Callback | Type | Description |
| --- | --- | --- |
| `onPressed` | `VoidCallback?` | Called when the card is pressed, in place of opening `href`. |

**`OhmyuiCardMinimal`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `Widget?` | `null` | Icon before the texts, usually an `Icon`. The card gives it its size and its color. |
| `title` | `String` | `''` | Title of the card. |
| `subtitle` | `String` | `''` | Text below the title. |
| `variant` | `.standard` `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.standard` | Color variant of the card and of the icon. |
| `padding` | `.none` `.sm` `.md` `.lg` | `.md` | Space around the content. |
| `shadow` | `.none` `.sm` `.md` `.lg` | `.md` | Shadow. |
| `bordered` | `bool` | `true` | Whether the card has a border. |
| `hoverable` | `bool` | `false` | Whether the card rises under the mouse also when it is not a button or a link. |
| `href` | `String` | `''` | Destination of a card that is a link: a path of the application, or an address when `linkMode` is `OhmyuiLinkMode.external`. |
| `linkMode` | `.internal` `.external` | `.internal` | Kind of link. |
| `semanticLabel` | `String` | `''` | Name that screen readers read for a card that is a button or a link. When empty, its texts. |
| `child` | `Widget?` | `null` | Content below the subtitle. |

| Callback | Type | Description |
| --- | --- | --- |
| `onPressed` | `VoidCallback?` | Called when the card is pressed, in place of opening `href`. |

**`OhmyuiCardNav`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `String` | Required | Title of the card. |
| `subtitle` | `String` | `''` | Text below the title. |
| `icon` | `Widget?` | `null` | Icon before the texts, usually an `Icon`. The card gives it its size and its color. |
| `variant` | `.standard` `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.standard` | Color variant of the card and of the icon. |
| `padding` | `.none` `.sm` `.md` `.lg` | `.md` | Space around the content. |
| `shadow` | `.none` `.sm` `.md` `.lg` | `.md` | Shadow. |
| `bordered` | `bool` | `true` | Whether the card has a border. |
| `href` | `String` | `''` | Destination of the card: a path of the application, or an address when `linkMode` is `OhmyuiLinkMode.external`. |
| `linkMode` | `.internal` `.external` | `.internal` | Kind of link. |
| `semanticLabel` | `String` | `''` | Name that screen readers read. When empty, the title and the subtitle. |

| Callback | Type | Description |
| --- | --- | --- |
| `onPressed` | `VoidCallback?` | Called when the card is pressed, in place of opening `href`. |

**`OhmyuiCardStat`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `String` | Required | Figure, in large type. |
| `label` | `String` | `''` | Text that describes the figure. |
| `prefix` | `String` | `''` | Text before the figure, such as the symbol of a currency. |
| `suffix` | `String` | `''` | Text after the figure, such as a unit. |
| `icon` | `Widget?` | `null` | Icon above the figure, usually an `Icon`. The card gives it its size and its color. |
| `trend` | `OhmyuiCardStatTrend?` | `null` | Change of the figure, below the label. |
| `variant` | `.standard` `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.standard` | Color variant of the card and of the icon. |
| `padding` | `.none` `.sm` `.md` `.lg` | `.md` | Space around the content. |
| `shadow` | `.none` `.sm` `.md` `.lg` | `.md` | Shadow. |
| `bordered` | `bool` | `true` | Whether the card has a border. |
| `accentBar` | `bool` | `false` | Whether the card has a bar in the accent color at its start. |

**`OhmyuiCardStatus`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `.success` `.warning` `.error` `.info` `.neutral` | `.success` | State: the colors of the card and its icon. |
| `icon` | `Widget?` | `null` | Icon in place of the one of the state, usually an `Icon`. The card gives it its size and its color. |
| `title` | `String` | `''` | Title of the card. |
| `description` | `String` | `''` | Text below the title. |
| `padding` | `.none` `.sm` `.md` `.lg` | `.md` | Space around the content. |
| `shadow` | `.none` `.sm` `.md` `.lg` | `.md` | Shadow. |
| `bordered` | `bool` | `true` | Whether the card has a border. |
| `hoverable` | `bool` | `false` | Whether the card rises under the mouse also when it is not a button. |
| `semanticLabel` | `String` | `''` | Name that screen readers read for a card that is a button. When empty, its texts. |
| `child` | `Widget?` | `null` | Content below the description. |

| Callback | Type | Description |
| --- | --- | --- |
| `onPressed` | `VoidCallback?` | Called when the card is pressed. When null, the card is not a button. |

**`OhmyuiCardTeam`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `member` | `OhmyuiCardTeamMember` | Required | Member of the team. |
| `description` | `String` | `''` | Text below the name and the role. |
| `padding` | `.none` `.sm` `.md` `.lg` | `.md` | Space around the content. |
| `shadow` | `.none` `.sm` `.md` `.lg` | `.md` | Shadow. |
| `bordered` | `bool` | `true` | Whether the card has a border. |
| `hoverable` | `bool` | `false` | Whether the card rises under the mouse. |
| `child` | `Widget?` | `null` | Content below the description. |

**`OhmyuiCardReview`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `rating` | `double` | `5` | Rating from 0 to 5: a fraction shows a half star. |
| `body` | `String` | Required | Text of the review, shown between quotation marks. |
| `reviewer` | `OhmyuiCardReviewer` | Required | Author of the review. |
| `verified` | `bool` | `false` | Whether the author has a verified mark. |
| `showRatingNumber` | `bool` | `true` | Whether the number of the rating is next to the stars. |
| `padding` | `.none` `.sm` `.md` `.lg` | `.md` | Space around the content. |
| `shadow` | `.none` `.sm` `.md` `.lg` | `.md` | Shadow. |
| `bordered` | `bool` | `true` | Whether the card has a border. |
| `hoverable` | `bool` | `false` | Whether the card rises under the mouse. |

**`OhmyuiCardStatTrend`**: Change of the figure of an `OhmyuiCardStat`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `direction` | `.up` `.down` `.neutral` | Required | Direction of the change. |
| `value` | `String` | Required | Text of the change, such as `+12%`. |

**`OhmyuiCardTeamMember`**: Member of a team that an `OhmyuiCardTeam` shows.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `String` | Required | Name of the member, also the source of the initials of the avatar. |
| `role` | `String` | Required | Role of the member in the team. |
| `image` | `ImageProvider<Object>?` | `null` | Image of the avatar. |

**`OhmyuiCardReviewer`**: Author of an `OhmyuiCardReview`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `String` | Required | Name of the author, also the source of the initials of the avatar. |
| `detail` | `String` | `''` | Text below the name, such as a role or a place. |
| `image` | `ImageProvider<Object>?` | `null` | Image of the avatar. |

</template>
</PlatformTabs>
