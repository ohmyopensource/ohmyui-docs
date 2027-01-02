<PlatformTabs>
<template #angular>

**`ChatMessageComponent`**, `ohmyui-chat-message`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | `''` | Text of the message; its line breaks are kept. |
| `direction` | `incoming` `outgoing` | `incoming` | Who wrote the message. |
| `author` | `string` | `''` | Name of the author. |
| `avatar` | `string` | `''` | Address of the picture of the author; the initials without it. |
| `showAvatar` | `boolean` | `true` | Whether incoming messages have a column for the avatar. |
| `time` | `RelativeTimeValue \| null` | `null` | When the message was written: an ISO 8601 text, milliseconds or a Date. |
| `status` | `sending` `sent` `delivered` `read` `failed` `null` | `null` | State of delivery, shown on outgoing messages. |
| `edited` | `boolean` | `false` | Whether the message was edited. |
| `deleted` | `boolean` | `false` | Whether the message was deleted: only a note and the time remain. |
| `reply` | `ChatMessageReply \| null` | `null` | The message this one replies to. |
| `attachments` | `readonly ChatAttachment[]` | `[]` | Files attached to the message. |
| `groupPosition` | `single` `first` `middle` `last` | `single` | Place of the message among the messages of its author in a row. |
| `highlighted` | `boolean` | `false` | Whether the message is highlighted, as after a jump to it. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the outgoing bubbles, of the quotes and of the focus. |
| `size` | `sm` `md` `lg` | `md` | Size of the text and of the bubble. |

| Output | Type | Description |
| --- | --- | --- |
| `retried` |  | Emitted when the user asks to send a failed message again. |
| `replyClicked` | `string \| number` | Emitted with the key of the quoted message when the quote is clicked. |
| `attachmentClicked` | `ChatAttachmentEvent` | Emitted when an attachment is clicked. |

**`ChatMessageReply`**: The message quoted by a reply.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `author` | `string` | Required | Author of the quoted message. |
| `text` | `string` | Required | Text of the quoted message. |
| `id` | `string \| number` |  | Key of the quoted message: with it the quote is a button. |

**`ChatAttachment`**: A file attached to a message.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | Required | Name of the file. |
| `url` | `string` |  | Address of the file: with it the attachment is a link. |
| `type` | `string` |  | MIME type of the file; images show a preview. |
| `size` | `number` |  | Size of the file, in bytes. |
| `thumbnail` | `string` |  | Address of a small preview of an image. |
| `alt` | `string` |  | Text of an image for screen readers; the name without it. |

**`ChatAttachmentEvent`**: A click on an attachment.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `attachment` | `ChatAttachment` | Required | The attachment. |
| `index` | `number` | Required | Index of the attachment in the message. |
| `event` | `MouseEvent` | Required | The click: `preventDefault()` keeps a link from opening. |

</template>
<template #react>

**`OhmyuiChatMessage`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | `''` | Text of the message; its line breaks are kept. |
| `direction` | `incoming` `outgoing` | `incoming` | Who wrote the message. |
| `author` | `string` | `''` | Name of the author. |
| `avatar` | `string` | `''` | Address of the picture of the author; the initials without it. |
| `showAvatar` | `boolean` | `true` | Whether incoming messages have a column for the avatar. |
| `time` | `OhmyuiRelativeTimeValue \| null` | `null` | When the message was written: an ISO 8601 text, milliseconds or a Date. |
| `status` | `sending` `sent` `delivered` `read` `failed` `null` | `null` | State of delivery, shown on outgoing messages. |
| `edited` | `boolean` | `false` | Whether the message was edited. |
| `deleted` | `boolean` | `false` | Whether the message was deleted: only a note and the time remain. |
| `reply` | `OhmyuiChatMessageReply \| null` | `null` | The message this one replies to. |
| `attachments` | `readonly OhmyuiChatAttachment[]` | `[]` | Files attached to the message. |
| `groupPosition` | `single` `first` `middle` `last` | `single` | Place of the message among the messages of its author in a row. |
| `highlighted` | `boolean` | `false` | Whether the message is highlighted, as after a jump to it. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the outgoing bubbles, of the quotes and of the focus. |
| `size` | `sm` `md` `lg` | `md` | Size of the text and of the bubble. |
| `reactions` | `ReactNode` |  | Reactions under the bubble, such as Reactions. |
| `actions` | `ReactNode` |  | Buttons beside the bubble, shown on hover and focus. |
| `children` | `ReactNode` |  | Other content of the bubble, after the text. |
| `ref` | `Ref<HTMLDivElement>` |  | Element that holds the message. |

| Callback | Type | Description |
| --- | --- | --- |
| `onRetried` | `() => void` | Called when the user asks to send a failed message again. |
| `onReplyClicked` | `(id: string \| number) => void` | Called with the key of the quoted message when the quote is clicked. |
| `onAttachmentClicked` | `(click: OhmyuiChatAttachmentEvent) => void` | Called when an attachment is clicked. |

**`OhmyuiChatMessageReply`**: The message quoted by a reply.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `author` | `string` | Required | Author of the quoted message. |
| `text` | `string` | Required | Text of the quoted message. |
| `id` | `string \| number` |  | Key of the quoted message: with it the quote is a button. |

**`OhmyuiChatAttachment`**: A file attached to a message.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | Required | Name of the file. |
| `url` | `string` |  | Address of the file: with it the attachment is a link. |
| `type` | `string` |  | MIME type of the file; images show a preview. |
| `size` | `number` |  | Size of the file, in bytes. |
| `thumbnail` | `string` |  | Address of a small preview of an image. |
| `alt` | `string` |  | Text of an image for screen readers; the name without it. |

**`OhmyuiChatAttachmentEvent`**: A click on an attachment.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `attachment` | `OhmyuiChatAttachment` | Required | The attachment. |
| `index` | `number` | Required | Index of the attachment in the message. |
| `event` | `MouseEvent<HTMLElement>` | Required | The click: `preventDefault()` keeps a link from opening. |

</template>
<template #flutter>

**`OhmyuiChatMessage`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `String` | `''` | Text of the message, with its line breaks. |
| `direction` | `.incoming` `.outgoing` | `.incoming` | Who wrote the message. |
| `author` | `String` | `''` | Name of the author. |
| `avatar` | `ImageProvider<Object>?` | `null` | Picture of the author. When null, the initials. |
| `showAvatar` | `bool` | `true` | Whether the messages of the others have the space of the avatar. |
| `time` | `DateTime?` | `null` | When the message was written. |
| `status` | `.sending` `.sent` `.delivered` `.read` `.failed` | `null` | Delivery of a message of the user. |
| `edited` | `bool` | `false` | Whether the message was edited. |
| `deleted` | `bool` | `false` | Whether the message was deleted: only a note and the time remain. |
| `reply` | `OhmyuiChatReply?` | `null` | Message that this one replies to. |
| `attachments` | `List<OhmyuiChatAttachment>` | `<OhmyuiChatAttachment>[]` | Files attached to the message. The ones with a preview are before the others. |
| `groupPosition` | `.single` `.first` `.middle` `.last` | `.single` | Place of the message among the ones of the same author in a row. |
| `highlighted` | `bool` | `false` | Whether the message has a ring, as after a jump to it from a quote. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the bubble of the user, of the quotes and of the focus. |
| `size` | `.sm` `.md` `.lg` | `.md` | Size of the text and of the bubble. |
| `reactions` | `Widget?` | `null` | Reactions under the bubble, such as an `OhmyuiReactions`. |
| `actions` | `List<Widget>` | `<Widget>[]` | Buttons beside the bubble. With a mouse they show while it is over the message, or while the focus is in it. |
| `child` | `Widget?` | `null` | Other content of the bubble, after the text. |

| Callback | Type | Description |
| --- | --- | --- |
| `onRetried` | `VoidCallback?` | Called to send again a message that failed. Without it there is no button. |
| `onReplyPressed` | `VoidCallback?` | Called when the quote is pressed, for example to show the quoted message. |
| `onAttachmentPressed` | `void Function(OhmyuiChatAttachment attachment, int index)? ` | Called with an attachment and its position when it is pressed, in place of opening its address: for example to show the images in a lightbox. |

**`OhmyuiChatReply`**: Message quoted by a reply.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `Object?` | `null` | Key of the quoted message in its thread. With it, an `OhmyuiChatThread` goes to the message when the quote is pressed. |
| `author` | `String` | Required | Author of the quoted message. |
| `text` | `String` | Required | Text of the quoted message. |

**`OhmyuiChatAttachment`**: File attached to a message.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `String` | Required | Name of the file with its extension, such as "exercise.pdf". |
| `type` | `String` | `''` | MIME type, such as `application/pdf`. When empty, the one of the extension of the `name`. |
| `size` | `int?` | `null` | Size in bytes, or null when nobody knows it. |
| `url` | `String` | `''` | Address of the file, opened outside the application when the attachment is pressed. |
| `preview` | `ImageProvider<Object>?` | `null` | Image to show in place of the icon and of the name. A small copy is enough. |
| `semanticLabel` | `String` | `''` | What the `preview` shows, for screen readers. When empty, the `name`. |

</template>
</PlatformTabs>
