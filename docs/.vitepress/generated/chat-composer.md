<PlatformTabs>
<template #angular>

**`ChatComposerComponent`**, `ohmyui-chat-composer`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `''` | Text of the message. |
| `placeholder` | `string` | `''` | Text of the empty field; the text of the current language without it. |
| `label` | `string` | `''` | Name of the field; "Message" in the current language without it. |
| `maxLength` | `number \| null` | `null` | Most characters of a message; null for no limit. |
| `maxRows` | `number` | `6` | Lines after which the field scrolls instead of growing. |
| `attachable` | `boolean` | `true` | Whether the user can attach files. |
| `accept` | `string` | `''` | Files accepted, as the `accept` attribute: `image/*,.pdf`. |
| `multiple` | `boolean` | `true` | Whether more files can be chosen at once. |
| `attachments` | `readonly ChatComposerAttachment[]` | `[]` | Files attached to the message, with the state of their upload. |
| `replyTo` | `ChatMessageReply \| null` | `null` | The message the user replies to. |
| `editing` | `boolean` | `false` | Whether the user is editing a message sent before. |
| `sendOnEnter` | `boolean` | `true` | Whether Enter sends; when false Ctrl+Enter or Cmd+Enter sends. |
| `disabled` | `boolean` | `false` | Whether the field cannot be used. |
| `typingTimeout` | `number` | `3000` | Pause after which the user stops writing, in milliseconds. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the send button, of the bar and of the focus. |
| `size` | `sm` `md` `lg` | `md` | Size of the field. |

| Output | Type | Description |
| --- | --- | --- |
| `sent` | `ChatComposerMessage` | Emitted with the message when the user sends it. |
| `valueChange` | `string` | Emitted with the text as the user writes. |
| `filesAdded` | `File[]` | Emitted with the files chosen, pasted or dropped. |
| `attachmentRemoved` | `ChatComposerRemoval` | Emitted with an attachment removed by the user. |
| `cancelled` |  | Emitted when the user cancels the reply or the edit. |
| `typingChange` | `boolean` | Emitted when the user starts and stops writing. |

**`ChatComposerAttachment`**: A file attached to the message being written.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string \| number` |  | Key of the attachment. |
| `name` | `string` | Required | Name of the file. |
| `size` | `number` |  | Size of the file, in bytes. |
| `type` | `string` |  | MIME type of the file. |
| `thumbnail` | `string` |  | Address of a preview of an image. |
| `status` | `uploading` `done` `error` |  | State of the upload, given by the page. |
| `progress` | `number` |  | Progress of the upload, from 0 to 100. |
| `error` | `string` |  | Message of a failed upload. |

**`ChatMessageReply`**: The message quoted by a reply.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `author` | `string` | Required | Author of the quoted message. |
| `text` | `string` | Required | Text of the quoted message. |
| `id` | `string \| number` |  | Key of the quoted message: with it the quote is a button. |

**`ChatComposerMessage`**: A message sent by the user.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | Required | Text of the message, without spaces and empty lines at its ends. |
| `attachments` | `readonly ChatComposerAttachment[]` | Required | Files attached to the message. |

**`ChatComposerRemoval`**: An attachment removed by the user.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `attachment` | `ChatComposerAttachment` | Required | The attachment. |
| `index` | `number` | Required | Its index. |

</template>
<template #react>

**`OhmyuiChatComposer`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` |  | Text of the message, set by the application together with `onValueChange`. Leave it out to let the field keep its text. |
| `defaultValue` | `string` | `''` | Text at the start when `value` is left out. |
| `placeholder` | `string` | `''` | Text of the empty field; the text of the current language without it. |
| `label` | `string` | `''` | Name of the field; "Message" in the current language without it. |
| `maxLength` | `number \| null` | `null` | Most characters of a message; null for no limit. |
| `maxRows` | `number` | `6` | Lines after which the field scrolls instead of growing. |
| `attachable` | `boolean` | `true` | Whether the user can attach files. |
| `accept` | `string` | `''` | Files accepted, as the `accept` attribute: `image/*,.pdf`. |
| `multiple` | `boolean` | `true` | Whether more files can be chosen at once. |
| `attachments` | `readonly OhmyuiChatComposerAttachment[]` | `[]` | Files attached to the message, with the state of their upload. |
| `replyTo` | `OhmyuiChatMessageReply \| null` | `null` | The message the user replies to. |
| `editing` | `boolean` | `false` | Whether the user is editing a message sent before. |
| `sendOnEnter` | `boolean` | `true` | Whether Enter sends; when false Ctrl+Enter or Cmd+Enter sends. |
| `disabled` | `boolean` | `false` | Whether the field cannot be used. |
| `typingTimeout` | `number` | `3000` | Pause after which the user stops writing, in milliseconds. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the send button, of the bar and of the focus. |
| `size` | `sm` `md` `lg` | `md` | Size of the field. |
| `actions` | `ReactNode` |  | Buttons next to the send button. |
| `ref` | `Ref<HTMLTextAreaElement>` |  | Native field. |

| Callback | Type | Description |
| --- | --- | --- |
| `onSent` | `(message: OhmyuiChatComposerMessage) => void` | Called with the message when the user sends it. |
| `onValueChange` | `(value: string) => void` | Called with the text as the user writes, and when the field empties. |
| `onFilesAdded` | `(files: File[]) => void` | Called with the files chosen, pasted or dropped. |
| `onAttachmentRemoved` | `(removal: OhmyuiChatComposerRemoval) => void` | Called with an attachment removed by the user. |
| `onCancelled` | `() => void` | Called when the user cancels the reply or the edit. |
| `onTypingChange` | `(typing: boolean) => void` | Called when the user starts and stops writing. |

**`OhmyuiChatComposerAttachment`**: A file attached to the message being written.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string \| number` |  | Key of the attachment. |
| `name` | `string` | Required | Name of the file. |
| `size` | `number` |  | Size of the file, in bytes. |
| `type` | `string` |  | MIME type of the file. |
| `thumbnail` | `string` |  | Address of a preview of an image. |
| `status` | `uploading` `done` `error` |  | State of the upload, given by the page. |
| `progress` | `number` |  | Progress of the upload, from 0 to 100. |
| `error` | `string` |  | Message of a failed upload. |

**`OhmyuiChatMessageReply`**: The message quoted by a reply.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `author` | `string` | Required | Author of the quoted message. |
| `text` | `string` | Required | Text of the quoted message. |
| `id` | `string \| number` |  | Key of the quoted message: with it the quote is a button. |

**`OhmyuiChatComposerMessage`**: A message sent by the user.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | Required | Text of the message, without spaces and empty lines at its ends. |
| `attachments` | `readonly OhmyuiChatComposerAttachment[]` | Required | Files attached to the message. |

**`OhmyuiChatComposerRemoval`**: An attachment removed by the user.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `attachment` | `OhmyuiChatComposerAttachment` | Required | The attachment. |
| `index` | `number` | Required | Its index. |

</template>
<template #flutter>

**`OhmyuiChatComposer`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `String?` | `null` | Text of the field, such as the one of the message being edited. The field shows it when it changes, and keeps what the user writes after. |
| `controller` | `TextEditingController?` | `null` | Text and selection of the field. |
| `focusNode` | `FocusNode?` | `null` | Focus of the field. |
| `placeholder` | `String` | `''` | Text shown in the empty field. When empty, "Write a message" in the language of the application. |
| `semanticLabel` | `String` | `''` | Name that screen readers read. When empty, "Message" in the language of the application. |
| `maxLength` | `int?` | `null` | Highest number of characters. The user can write more of them, but not send them. When null, there is no limit. |
| `maxRows` | `int` | `6` | Lines after which the text scrolls. |
| `accept` | `List<String>` | `<String>[]` | Accepted types of files: extensions (`.pdf`), MIME types (`image/png`) and groups (`image/*`). When empty, every type. |
| `multiple` | `bool` | `true` | Whether the user can add more files at once. |
| `attachments` | `List<OhmyuiChatComposerAttachment>` | `<OhmyuiChatComposerAttachment>[]` | Files attached to the message, with the state of their upload. The message is not sent while one is uploading. |
| `replyTo` | `OhmyuiChatReply?` | `null` | Message that the user replies to, above the field. |
| `editing` | `bool` | `false` | Whether the user is editing a message: the button saves it. |
| `sendOnEnter` | `bool?` | `null` | Whether Enter sends the message. When null, only on the platforms with a mouse. Ctrl or Command with Enter always sends it. |
| `disabled` | `bool` | `false` | Whether the field is disabled. It is also disabled when its group is, or without `onSent`. |
| `typingTimeout` | `Duration` | `Duration(seconds: 3)` | Pause after which the user is no longer writing. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the button, of the bar and of the focus. |
| `size` | `.sm` `.md` `.lg` | `.md` | Size of the text and of the buttons. |
| `actions` | `List<Widget>` | `<Widget>[]` | Buttons before the one that sends. |
| `pickFiles` | `Future<List<OhmyuiFile>> Function()?` | `null` | Opens the picker of the application, and returns the files that the user chooses, as for an `OhmyuiFileUpload`. When null, there is no button. |
| `dropBuilder` | `Widget Function( BuildContext context, OhmyuiFileDrop drop, Widget child, )? ` | `null` | Builds the field around its content, with a plugin that tells `drop` when files are dragged on it. |

| Callback | Type | Description |
| --- | --- | --- |
| `onSent` | `ValueChanged<OhmyuiChatComposerMessage>?` | Called with the message when the user sends it. |
| `onChanged` | `ValueChanged<String>?` | Called with the text when the user changes it, and with an empty one after the message is sent. |
| `onFilesAdded` | `ValueChanged<List<OhmyuiFile>>?` | Called with the accepted files that the user adds, to upload them and show them in `attachments`. |
| `onAttachmentRemoved` | `void Function(OhmyuiChatComposerAttachment attachment, int index)? ` | Called with an attachment and its position when the user removes it. Without it the files have no button. |
| `onCancelled` | `VoidCallback?` | Called when the user cancels the reply or the edit, with the button of the bar or with Escape. |
| `onTypingChanged` | `ValueChanged<bool>?` | Called when the user starts and stops writing, to tell the others. |

**`OhmyuiChatComposerAttachment`**: File attached to the message being written, with the state of its upload.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `file` | `OhmyuiFile` | Required | The file. |
| `status` | `.ready` `.uploading` `.done` `.error` | `null` | State of the upload. |
| `progress` | `double?` | `null` | How much is uploaded, from 0 to 100. Null when nobody knows it. |
| `errorMessage` | `String` | `null` | Why the upload failed. When empty, "Upload failed" in the language of the application. |
| `preview` | `ImageProvider<Object>?` | `null` | Image to show in place of the icon. A small copy is enough. |

**`OhmyuiFile`**: File that the user chose.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `String` | Required | Name with its extension, such as "report.pdf". |
| `size` | `int` | Required | Size in bytes. |
| `type` | `String` | `''` | MIME type, such as `application/pdf`. When empty, the one of the extension of the `name`: on a phone many pickers do not tell it. |
| `source` | `Object?` | `null` | What the application needs to read the file, such as the object of its picker. The widget does not use it. |

**`OhmyuiChatReply`**: Message quoted by a reply.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `Object?` | `null` | Key of the quoted message in its thread. With it, an `OhmyuiChatThread` goes to the message when the quote is pressed. |
| `author` | `String` | Required | Author of the quoted message. |
| `text` | `String` | Required | Text of the quoted message. |

**`OhmyuiFileDrop`**: What a plugin tells an `OhmyuiFileUpload` when files are dragged on it.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `onEntered` | `VoidCallback` | Required | To call when files come over the area. |
| `onExited` | `VoidCallback` | Required | To call when they leave it. |
| `onDropped` | `ValueChanged<List<OhmyuiFile>>` | Required | To call with the files dropped on the area. |

**`OhmyuiChatComposerMessage`**: Message that the user sends.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `String` | Required | Text of the message, without spaces and empty lines at its ends. |
| `attachments` | `List<OhmyuiChatComposerAttachment>` | Required | Files attached to the message. |

</template>
</PlatformTabs>
