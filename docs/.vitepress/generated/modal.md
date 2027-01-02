<PlatformTabs>
<template #angular>

**`ModalComponent`**, `ohmyui-modal`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `visible` | `boolean` | `false` | Whether the modal is open. Works with two-way binding. |
| `type` | `center` `drawer-right` `drawer-left` `drawer-bottom` `drawer-top` `fullscreen` | `center` | Layout. |
| `size` | `xs` `sm` `md` `lg` `xl` | `md` | Maximum width of the centered layout. |
| `drawerSize` | `number \| string` | `480` | Width of the side drawers: pixels or a CSS length. |
| `sheetSize` | `number \| string` | `auto` | Height of the top and bottom drawers: pixels, a CSS length or `auto`. |
| `title` | `string` | `''` | Title. Without title and close button there is no header. |
| `subtitle` | `string` | `''` | Text under the title. |
| `ariaLabel` | `string` | `''` | Accessible name of a modal without title. |
| `showCloseButton` | `boolean` | `true` | Whether the header shows the close button. |
| `closeOnBackdrop` | `boolean` | `true` | Whether a click on the backdrop closes the modal. |
| `closeOnEsc` | `boolean` | `true` | Whether the Escape key closes the modal. |
| `persistent` | `boolean` | `false` | Whether the backdrop and the Escape key leave the modal open, whatever `closeOnBackdrop` and `closeOnEsc` say. |
| `shakeOnPersist` | `boolean` | `true` | Whether the modal shakes when the backdrop or Escape cannot close it. |
| `lockScroll` | `boolean` | `true` | Whether the page under the modal stops scrolling while it is open. |
| `confirmLabel` | `string` | `''` | Text of the confirm button. When set, the footer shows the cancel and confirm buttons. |
| `cancelLabel` | `string` | `''` | Text of the cancel button. "Cancel" in the current language when empty. |
| `confirmVariant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `ghost` `outline` `outline-error` `flat` | `primary` | Variant of the confirm button. |
| `closeOnConfirm` | `boolean` | `true` | Whether the confirm button closes the modal after emitting `confirmed`. |

| Output | Type | Description |
| --- | --- | --- |
| `visibleChange` | `boolean` | Emits the new open state, for two-way binding of `visible`. |
| `opened` |  | Emits once the modal is open. |
| `closed` | `ModalCloseReason` | Emits what closed the modal, once it is closed. |
| `confirmed` |  | Emits when the confirm button is pressed. |

</template>
<template #react>

**`OhmyuiModal`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `visible` | `boolean` | `false` | Whether the modal is open, set by the application together with `onVisibleChange`. |
| `type` | `center` `drawer-right` `drawer-left` `drawer-bottom` `drawer-top` `fullscreen` | `center` | Layout. |
| `size` | `xs` `sm` `md` `lg` `xl` | `md` | Maximum width of the centered layout. |
| `drawerSize` | `number \| string` | `480` | Width of the side drawers: pixels or a CSS length. |
| `sheetSize` | `number \| string` | `auto` | Height of the top and bottom drawers: pixels, a CSS length or `auto`. |
| `title` | `string` | `''` | Title. Without title and close button there is no header. |
| `subtitle` | `string` | `''` | Text under the title. |
| `ariaLabel` | `string` | `''` | Accessible name of a modal without title. |
| `showCloseButton` | `boolean` | `true` | Whether the header shows the close button. |
| `closeOnBackdrop` | `boolean` | `true` | Whether a click on the backdrop closes the modal. |
| `closeOnEsc` | `boolean` | `true` | Whether the Escape key closes the modal. |
| `persistent` | `boolean` | `false` | Whether the backdrop and the Escape key leave the modal open, whatever `closeOnBackdrop` and `closeOnEsc` say. |
| `shakeOnPersist` | `boolean` | `true` | Whether the modal shakes when the backdrop or Escape cannot close it. |
| `lockScroll` | `boolean` | `true` | Whether the page under the modal stops scrolling while it is open. |
| `confirmLabel` | `string` | `''` | Text of the confirm button. When set, the footer shows the cancel and confirm buttons. |
| `cancelLabel` | `string` | `''` | Text of the cancel button. "Cancel" in the current language when empty. |
| `confirmVariant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `ghost` `outline` `outline-error` `flat` | `primary` | Variant of the confirm button. |
| `closeOnConfirm` | `boolean` | `true` | Whether the confirm button closes the modal after `onConfirmed`. |
| `footer` | `ReactNode` |  | Content of the footer, in a row aligned to the end. |
| `children` | `ReactNode` |  | Content of the body. |
| `ref` | `Ref<HTMLDivElement>` |  | Dialog inside the host element, while the modal is in the page. |

| Callback | Type | Description |
| --- | --- | --- |
| `onVisibleChange` | `(visible: boolean) => void` | Called with `false` when the user asks to close the modal: it closes once the application sets `visible` to `false`. |
| `onOpened` | `() => void` | Called once the modal is open. |
| `onClosed` | `(reason: OhmyuiModalCloseReason) => void` | Called with what closed the modal, once it is closed. |
| `onConfirmed` | `() => void` | Called when the confirm button is pressed. |

</template>
<template #flutter>

**`showOhmyuiModal`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `context` | `BuildContext` | Required | Context of the widget that opens it. |
| `type` | `.center` `.drawerStart` `.drawerEnd` `.drawerTop` `.drawerBottom` `.fullscreen` | `.center` | `type` and `size` set its place and its width. |
| `size` | `.xs` `.sm` `.md` `.lg` `.xl` | `.md` | `type` and `size` set its place and its width. |
| `drawerSize` | `double` | `480` | `drawerSize` is the width of the drawers on the sides, `sheetSize` the height of the ones at the top and at the bottom, which without it are as high as their content. |
| `sheetSize` | `double?` | `null` | `drawerSize` is the width of the drawers on the sides, `sheetSize` the height of the ones at the top and at the bottom, which without it are as high as their content. |
| `title` | `String` | `''` | `title` and `subtitle` are in the header, with the close button when `showCloseButton` is true. |
| `subtitle` | `String` | `''` | `title` and `subtitle` are in the header, with the close button when `showCloseButton` is true. |
| `semanticLabel` | `String` | `''` | `semanticLabel` is the name that screen readers read for a modal without a title. |
| `showCloseButton` | `bool` | `true` | `title` and `subtitle` are in the header, with the close button when `showCloseButton` is true. |
| `closeOnBackdrop` | `bool` | `true` | With `closeOnBackdrop` false a tap on the backdrop does not close it. |
| `persistent` | `bool` | `false` | A `persistent` modal closes only from its buttons. |
| `confirmLabel` | `String` | `''` | With a `confirmLabel` the footer has the cancel and the confirm button. |
| `cancelLabel` | `String` | `''` | Text of the cancel button. "Cancel" in the current language when empty. |
| `confirmVariant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.ghost` `.outline` `.outlineError` `.flat` | `.primary` | Variant of the confirm button. |
| `closeOnConfirm` | `bool` | `true` | With `closeOnConfirm` false the confirm button only calls `onConfirmed`. |
| `footerBuilder` | `WidgetBuilder?` | `null` | `footerBuilder` builds other content of the footer. |
| `useRootNavigator` | `bool` | `true` | `useRootNavigator` shows it above the whole application, and not only above the closest `Navigator`. |
| `builder` | `WidgetBuilder` | Required | Builds the content. |

| Callback | Type | Description |
| --- | --- | --- |
| `onConfirmed` | `ValueGetter<T?>?` | The confirm button closes the modal with the value that `onConfirmed` returns. |

</template>
</PlatformTabs>
