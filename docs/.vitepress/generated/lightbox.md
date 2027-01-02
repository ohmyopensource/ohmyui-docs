<PlatformTabs>
<template #angular>

**`LightboxComponent`**, `ohmyui-lightbox`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `images` | `readonly LightboxImage[]` | `[]` | Images to show. |
| `visible` | `boolean` | `false` | Whether the lightbox is open. |
| `index` | `number` | `0` | Image shown, from 0. |
| `label` | `string` | `''` | Name of the dialog; "Image viewer" without it. |
| `loop` | `boolean` | `true` | Whether the arrows go from the last image to the first. |
| `thumbnails` | `boolean` | `true` | Whether the thumbnails show under the image. |
| `zoomable` | `boolean` | `true` | Whether the image can be zoomed. |
| `maxZoom` | `number` | `4` | Largest zoom, as a factor of the image fitted to the page. |

| Output | Type | Description |
| --- | --- | --- |
| `visibleChange` | `boolean` | Emitted when the lightbox opens or closes. |
| `indexChange` | `number` | Emitted with the new image shown. |
| `opened` |  | Emitted when the lightbox has opened. |
| `closed` |  | Emitted when the lightbox has closed. |

**`LightboxImage`**: An image of the lightbox.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | Required | Address of the image. |
| `alt` | `string` | Required | Text that replaces the image for screen readers. |
| `caption` | `string` |  | Text under the image. |
| `thumbnail` | `string` |  | Address of a small copy of the image for its thumbnail. |
| `srcset` | `string` |  | Sources of the image for different widths. |
| `sizes` | `string` |  | Widths of the image for `srcset`. |

</template>
<template #react>

**`OhmyuiLightbox`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `images` | `readonly OhmyuiLightboxImage[]` | `[]` | Images to show. Without images the lightbox stays closed. |
| `visible` | `boolean` | `false` | Whether the lightbox is open, set by the application together with `onVisibleChange`. |
| `index` | `number` |  | Image shown, from 0, set by the application together with `onIndexChange`. Leave it out to let the lightbox keep it. |
| `defaultIndex` | `number` | `0` | Image shown each time the lightbox opens when `index` is left out. |
| `label` | `string` | `''` | Name of the dialog; "Image viewer" without it. |
| `loop` | `boolean` | `true` | Whether the arrows go from the last image to the first. |
| `thumbnails` | `boolean` | `true` | Whether the thumbnails show under the image. |
| `zoomable` | `boolean` | `true` | Whether the image can be zoomed. |
| `maxZoom` | `number` | `4` | Largest zoom, as a factor of the image fitted to the page. |
| `ref` | `Ref<HTMLDialogElement>` |  | Native dialog, inside the host element. |

| Callback | Type | Description |
| --- | --- | --- |
| `onVisibleChange` | `(visible: boolean) => void` | Called with `false` when the user asks to close the lightbox: it closes once the application sets `visible` to `false`. |
| `onIndexChange` | `(index: number) => void` | Called with the position of the image that the user moves to. |
| `onOpened` | `() => void` | Called once the lightbox is open. |
| `onClosed` | `() => void` | Called once the lightbox is closed. |

**`OhmyuiLightboxImage`**: An image of the lightbox.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | Required | Address of the image. |
| `alt` | `string` | Required | Text that replaces the image for screen readers. |
| `caption` | `string` |  | Text under the image. |
| `thumbnail` | `string` |  | Address of a small copy of the image for its thumbnail. |
| `srcset` | `string` |  | Sources of the image for different widths. |
| `sizes` | `string` |  | Widths of the image for `srcset`. |

</template>
<template #flutter>

**`showOhmyuiLightbox`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `context` | `BuildContext` | Required | Context of the widget that opens it. |
| `images` | `List<OhmyuiLightboxImage>` | Required | Opens `images` over the whole screen, one at a time, and completes when it closes. |
| `initialIndex` | `int` | `0` | `initialIndex` is the first image shown. |
| `semanticLabel` | `String` | `''` | `semanticLabel` is the name that screen readers read. |
| `loop` | `bool` | `true` | With `loop` the arrows go from the last image to the first. |
| `showThumbnails` | `bool` | `true` | `showThumbnails` shows the thumbnails, where the screen is high enough. |
| `zoomable` | `bool` | `true` | When `zoomable`, the buttons, a double tap, two fingers, the `+` and `-` keys, and Ctrl with the wheel zoom the image up to `maxZoom`. |
| `maxZoom` | `double` | `4` | When `zoomable`, the buttons, a double tap, two fingers, the `+` and `-` keys, and Ctrl with the wheel zoom the image up to `maxZoom`. |
| `useRootNavigator` | `bool` | `true` | `useRootNavigator` shows it above the whole application, and not only above the closest `Navigator`. |

| Callback | Type | Description |
| --- | --- | --- |
| `onIndexChanged` | `ValueChanged<int>?` | `onIndexChanged` is called with the position of the others. |

**`OhmyuiLightboxImage`**: Image of a lightbox.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `image` | `ImageProvider<Object>` | Required | Image, such as a `NetworkImage` or an `AssetImage`. |
| `semanticLabel` | `String` | Required | What the image shows, for screen readers. |
| `caption` | `String` | `''` | Text under the image. |
| `thumbnail` | `ImageProvider<Object>?` | `null` | Small copy of the image for its thumbnail. When null, the `image`. |

</template>
</PlatformTabs>
