<PlatformTabs>
<template #angular>

**`BreadcrumbComponent`**, `ohmyui-breadcrumb`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `BreadcrumbItem[]` | `[]` | Pages of the path, from the first to the current one. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the links on hover, the focus ring, the soft bar and the current pill. |
| `size` | `xs` `sm` `md` `lg` | `md` | Size of the text. |
| `appearance` | `plain` `soft` `pill` | `plain` | Look of the path. |
| `separator` | `chevron` `slash` `dot` `arrow` | `chevron` | Icon between two pages. |
| `maxItems` | `number` | `0` | Number of pages above which the middle of the path collapses into a button. 0 never collapses it. |
| `itemsBeforeCollapse` | `number` | `1` | Number of pages shown before the collapsed ones. |
| `itemsAfterCollapse` | `number` | `2` | Number of pages shown after the collapsed ones, the current one included. |
| `ariaLabel` | `string` | `''` | Accessible name of the landmark, in place of the text of the current language. Set it when a page has more than one breadcrumb. |

| Output | Type | Description |
| --- | --- | --- |
| `clicked` | `BreadcrumbClickEvent` | Emitted when a page of the path is clicked. |

**`BreadcrumbItem`**: A page of the path.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | Required | Name of the page. |
| `href` | `string` |  | Destination: a router path, with an optional query string and fragment, or a URL with `external`. A page without it is plain text. |
| `external` | `boolean` |  | Whether `href` is a URL outside the application, opened by the browser. |
| `icon` | `LucideIconData \| null` |  | Icon before the label. |
| `iconOnly` | `boolean` |  | Whether only the icon shows. The label stays for screen readers. |

**`BreadcrumbClickEvent`**: Page clicked in the path.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `item` | `BreadcrumbItem` | Required | The clicked page. |
| `index` | `number` | Required | Index of the page in `items`. |
| `event` | `MouseEvent` | Required | The click event. |

</template>
<template #react>

**`OhmyuiBreadcrumb`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly OhmyuiBreadcrumbItem[]` | `[]` | Pages of the path, from the first to the current one. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the links on hover, the focus ring, the soft bar and the current pill. |
| `size` | `xs` `sm` `md` `lg` | `md` | Size of the text. |
| `appearance` | `plain` `soft` `pill` | `plain` | Look of the path. |
| `separator` | `chevron` `slash` `dot` `arrow` | `chevron` | Icon between two pages. |
| `maxItems` | `number` | `0` | Number of pages above which the middle of the path collapses into a button. 0 never collapses it. |
| `itemsBeforeCollapse` | `number` | `1` | Number of pages shown before the collapsed ones. |
| `itemsAfterCollapse` | `number` | `2` | Number of pages shown after the collapsed ones, the current one included. |
| `ariaLabel` | `string` | `''` | Accessible name of the landmark, in place of the text of the current language. Set it when a page has more than one breadcrumb. |
| `ref` | `Ref<HTMLElement>` |  | Landmark inside the host element. |

| Callback | Type | Description |
| --- | --- | --- |
| `onClicked` | `(click: OhmyuiBreadcrumbClickEvent) => void` | Called when a page of the path is clicked. |

**`OhmyuiBreadcrumbItem`**: A page of the path.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | Required | Name of the page. |
| `href` | `string` |  | Destination: a path of the application, with an optional query string and fragment, or a URL with `external`. A page without it is plain text. |
| `external` | `boolean` |  | Whether `href` is a URL outside the application, opened by the browser. |
| `icon` | `ReactNode` |  | Icon before the label, such as `<House />` from lucide-react. |
| `iconOnly` | `boolean` |  | Whether only the icon shows. The label stays for screen readers. |

**`OhmyuiBreadcrumbClickEvent`**: Page clicked in the path.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `item` | `OhmyuiBreadcrumbItem` | Required | The clicked page. |
| `index` | `number` | Required | Index of the page in `items`. |
| `event` | `MouseEvent<HTMLAnchorElement>` | Required | The click event. |

</template>
<template #flutter>

**`OhmyuiBreadcrumb`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `List<OhmyuiBreadcrumbItem>` | Required | Pages, from the first to the current one. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the links under the pointer, of the focus, of the bar and of the current chip. |
| `size` | `.xs` `.sm` `.md` `.lg` | `.md` | Size of the text. |
| `appearance` | `.plain` `.soft` `.pill` | `.plain` | Look of the path. |
| `separator` | `.chevron` `.slash` `.dot` `.arrow` | `.chevron` | Icon between two pages. |
| `maxItems` | `int` | `0` | Number of pages above which the middle of the path hides. With 0 it never does. |
| `itemsBeforeCollapse` | `int` | `1` | Number of pages before the hidden ones. |
| `itemsAfterCollapse` | `int` | `2` | Number of pages after the hidden ones, with the current one. |
| `semanticLabel` | `String` | `''` | Name of the navigation that screen readers read. When empty, the one of the language. Set it where a page has more than one path. |

**`OhmyuiBreadcrumbItem`**: Page of an `OhmyuiBreadcrumb`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `String` | Required | Name of the page. |
| `icon` | `Widget?` | `null` | Icon before the label, usually an `Icon`. The breadcrumb gives it its size and its color. |
| `iconOnly` | `bool` | `false` | Whether only the icon shows. Screen readers still read the label. |
| `href` | `String` | `''` | Destination: a path of the application, or an address when `linkMode` is `OhmyuiLinkMode.external`. |
| `linkMode` | `.internal` `.external` | `.internal` | Kind of link. |
| `onPressed` | `VoidCallback?` | `null` | Called when the page is pressed, in place of opening `href`. A page with neither of them is a text. |

</template>
</PlatformTabs>
