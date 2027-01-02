<PlatformTabs>
<template #angular>

**`QrCodeComponent`**, `ohmyui-qr-code`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `''` | Text in the code. |
| `errorCorrection` | `L` `M` `Q` `H` | `M` | Error correction level; `H` when there is a logo. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the frame and of the colored parts of the code. |
| `colored` | `none` `eyes` `all` | `eyes` | Parts of the code in the dark tone of `variant`. |
| `moduleShape` | `square` `rounded` `dots` | `square` | Shape of the data modules. |
| `eyeShape` | `square` `rounded` `circle` | `rounded` | Shape of the three finder patterns. |
| `size` | `sm` `md` `lg` | `md` | Width of the code. |
| `framed` | `boolean` | `true` | Whether the code sits in a frame, with the caption and the buttons. |
| `caption` | `string` | `''` | Text under the code. |
| `logo` | `string` | `''` | Address of an image shown in the center of the code. For the downloaded and copied PNG the image must come from the same site, a `data:` address or a server that allows it (CORS). |
| `logoSize` | `number` | `0.2` | Part of the side of the code taken by the logo, from 0.1 to 0.3. |
| `downloadable` | `boolean` | `false` | Whether a button downloads the code. |
| `copyable` | `boolean` | `false` | Whether a button copies the code as an image. |
| `downloadName` | `string` | `qr-code` | Name of the downloaded file, without the extension. |
| `downloadFormat` | `png` `svg` | `png` | Format of the downloaded file. |
| `ariaLabel` | `string` | `''` | Name of the code for screen readers; by default, the text in it. |

| Output | Type | Description |
| --- | --- | --- |
| `downloaded` | `QrCodeFormat` | Emitted with the format after the code has been downloaded. |
| `copied` |  | Emitted after the code has been copied as an image. |

</template>
<template #react>

**`OhmyuiQrCode`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `''` | Text in the code. |
| `errorCorrection` | `L` `M` `Q` `H` | `M` | Error correction level; `H` when there is a logo. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the frame and of the colored parts of the code. |
| `colored` | `none` `eyes` `all` | `eyes` | Parts of the code in the dark tone of `variant`. |
| `moduleShape` | `square` `rounded` `dots` | `square` | Shape of the data modules. |
| `eyeShape` | `square` `rounded` `circle` | `rounded` | Shape of the three finder patterns. |
| `size` | `sm` `md` `lg` | `md` | Width of the code. |
| `framed` | `boolean` | `true` | Whether the code sits in a frame, with the caption and the buttons. |
| `caption` | `string` | `''` | Text under the code. |
| `logo` | `string` | `''` | Address of an image shown in the center of the code. For the downloaded and copied PNG the image must come from the same site, a `data:` address or a server that allows it (CORS). |
| `logoSize` | `number` | `0.2` | Part of the side of the code taken by the logo, from 0.1 to 0.3. |
| `downloadable` | `boolean` | `false` | Whether a button downloads the code. |
| `copyable` | `boolean` | `false` | Whether a button copies the code as an image. |
| `downloadName` | `string` | `qr-code` | Name of the downloaded file, without the extension. |
| `downloadFormat` | `png` `svg` | `png` | Format of the downloaded file. |
| `ariaLabel` | `string` | `''` | Name of the code for screen readers; by default, the text in it. |
| `handleRef` | `Ref<OhmyuiQrCodeHandle>` |  | Receives the functions that export the code. |
| `ref` | `Ref<HTMLElement>` |  | Figure with the code, inside the host element. |

| Callback | Type | Description |
| --- | --- | --- |
| `onDownloaded` | `(format: OhmyuiQrCodeFormat) => void` | Called with the format after the code has been downloaded. |
| `onCopied` | `() => void` | Called after the code has been copied as an image. |

**`OhmyuiQrCodeHandle`**: Functions that export a code, given by `handleRef`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `toSvg` | `() => string` | Required | The code as a standalone SVG document, empty when there is no code. |
| `toBlob` | `(format?: OhmyuiQrCodeFormat) => Promise<Blob>` | Required | The code as an image file, a PNG of at least 1024 pixels by default. |
| `download` | `(format?: OhmyuiQrCodeFormat) => Promise<void>` | Required | Downloads the code as a file, in `downloadFormat` by default. |
| `copy` | `() => Promise<void>` | Required | Copies the code to the clipboard as a PNG image, during a click. |

</template>
<template #flutter>

**`OhmyuiQrCode`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `String` | Required | Text in the code. |
| `errorCorrection` | `.low` `.medium` `.quartile` `.high` | `.medium` | Part of the code that can be covered. The highest with a `logo`. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the frame and of the `colored` parts. |
| `colored` | `.none` `.eyes` `.all` | `.eyes` | Parts of the code in a dark tone of the `variant`. |
| `moduleShape` | `.square` `.rounded` `.dots` | `.square` | Shape of the modules. |
| `eyeShape` | `.square` `.rounded` `.circle` | `.rounded` | Shape of the three finder patterns. |
| `size` | `.sm` `.md` `.lg` | `.md` | Width of the code. |
| `framed` | `bool` | `true` | Whether the code, the caption and the buttons are in a frame. |
| `caption` | `String` | `''` | Text under the code. |
| `logo` | `ImageProvider<Object>?` | `null` | Image in the center of the code. |
| `logoSize` | `double` | `0.2` | Part of the side of the code that the `logo` takes, from 0.1 to 0.3. |
| `semanticLabel` | `String` | `''` | Name of the code for screen readers. When empty, "QR code: " and the `value`, in the language of the application. |
| `controller` | `OhmyuiQrCodeController?` | `null` | Gives the image of the code to the application. |

| Callback | Type | Description |
| --- | --- | --- |
| `onDownload` | `OhmyuiQrCodeExport?` | Saves or shares the image after a tap on the download button. When null, there is no button. If it throws, screen readers read that it failed. |
| `onCopy` | `OhmyuiQrCodeExport?` | Copies the image after a tap on the copy button. When null, there is no button. If it throws, screen readers read that it failed. |

**`OhmyuiQrCodeController`**: Gives the image of an `OhmyuiQrCode`, for the buttons of the application.

</template>
</PlatformTabs>
