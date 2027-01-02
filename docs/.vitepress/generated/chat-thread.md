<PlatformTabs>
<template #angular>

**`ChatThreadComponent`**, `ohmyui-chat-thread`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `messages` | `readonly ChatThreadMessage[]` | `[]` | Messages from the oldest to the newest. |
| `unreadFrom` | `ChatThreadKey \| null` | `null` | Key of the first message not read yet: a separator goes before it. |
| `groupWithin` | `number` | `5` | Longest pause between two messages of a group, in minutes. |
| `loading` | `boolean` | `false` | Whether older messages are loading: a spinner shows at the start. |
| `height` | `string` | `24rem` | Height of the thread, as a CSS length. |
| `showAvatars` | `boolean` | `true` | Whether incoming messages have a column for the avatars. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the outgoing bubbles, of the separators and of the focus. |
| `size` | `sm` `md` `lg` | `md` | Size of the messages. |
| `emptyTitle` | `string` | `''` | Title of the empty thread; the text of the current language without it. |
| `emptyDescription` | `string` | `''` | Text of the empty thread; the text of the current language without it. |
| `ariaLabel` | `string` | `''` | Name of the log; "Messages" in the current language without it. |
| `messageTemplate` | `TemplateRef<ChatThreadMessageContext> \| null` | `null` | Template of a message, in place of ChatMessage. |
| `actionsTemplate` | `TemplateRef<ChatThreadMessageContext> \| null` | `null` | Template of the actions beside each bubble. |

| Output | Type | Description |
| --- | --- | --- |
| `startReached` |  | Emitted near the start, to load older messages. |
| `atEndChange` | `boolean` | Emitted when the log reaches the end or leaves it. |
| `reactionToggled` | `ChatThreadReaction` | Emitted with a reaction added or removed by the user. |
| `replyClicked` | `ChatThreadReply` | Emitted when the user clicks the quote of a message. |
| `attachmentClicked` | `ChatThreadAttachment` | Emitted when the user clicks an attachment. |
| `retried` | `ChatThreadMessage` | Emitted with a failed message that the user wants to send again. |

**`ChatThreadMessage`**: A message of a thread.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `ChatThreadKey` | Required | Key of the message, unique in the thread. |
| `time` | `RelativeTimeValue` | Required | When the message was written: an ISO 8601 text, milliseconds or a Date. |
| `text` | `string` |  | Text of the message. |
| `direction` | `incoming` `outgoing` |  | Who wrote the message; incoming without it. |
| `author` | `string` |  | Name of the author. |
| `authorId` | `string \| number` |  | Key of the author, to group the messages; the name without it. |
| `avatar` | `string` |  | Address of the picture of the author. |
| `status` | `sending` `sent` `delivered` `read` `failed` `null` |  | State of delivery of an outgoing message. |
| `edited` | `boolean` |  | Whether the message was edited. |
| `deleted` | `boolean` |  | Whether the message was deleted. |
| `reply` | `ChatMessageReply \| null` |  | The message this one replies to. |
| `attachments` | `readonly ChatAttachment[]` |  | Files attached to the message. |
| `reactions` | `readonly Reaction[]` |  | Reactions to the message. |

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

**`Reaction`**: A reaction with an emoji.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `emoji` | `string` | Required | The emoji. |
| `count` | `number` | Required | Number of people who reacted with it; under 1 it is not shown. |
| `reacted` | `boolean` |  | Whether the current user reacted with it. |
| `label` | `string` |  | Who reacted, shown in a tooltip: "Luca, Anna and you". |

**`ChatThreadMessageContext`**: Context of the templates of a message.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `$implicit` | `ChatThreadMessage` | Required | The message. |
| `position` | `single` `first` `middle` `last` | Required | Place of the message in the group of its author. |
| `index` | `number` | Required | Index of the message in the thread. |

**`ChatThreadReaction`**: A reaction added or removed by the user on a message.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `message` | `ChatThreadMessage` | Required | The message. |
| `emoji` | `string` | Required | The emoji. |
| `reacted` | `boolean` | Required | Whether the current user now reacts with it. |

**`ChatThreadReply`**: A click on the quote of a message.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `message` | `ChatThreadMessage` | Required | The message with the quote. |
| `id` | `ChatThreadKey` | Required | Key of the quoted message. |
| `found` | `boolean` | Required | Whether the quoted message is in the thread and was scrolled to. |

**`ChatThreadAttachment`**: A click on an attachment of a message.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `message` | `ChatThreadMessage` | Required | The message. |
| `attachment` | `ChatAttachment` | Required | The attachment. |
| `index` | `number` | Required | Index of the attachment in the message. |
| `event` | `MouseEvent` | Required | The click: `preventDefault()` keeps a link from opening. |

</template>
<template #react>

**`OhmyuiChatThread`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `messages` | `readonly OhmyuiChatThreadMessage[]` | `[]` | Messages from the oldest to the newest. |
| `unreadFrom` | `OhmyuiChatThreadKey \| null` | `null` | Key of the first message not read yet: a separator goes before it. |
| `groupWithin` | `number` | `5` | Longest pause between two messages of a group, in minutes. |
| `loading` | `boolean` | `false` | Whether older messages are loading: a spinner shows at the start. |
| `height` | `string` | `24rem` | Height of the thread, as a CSS length. |
| `showAvatars` | `boolean` | `true` | Whether incoming messages have a column for the avatars. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the outgoing bubbles, of the separators and of the focus. |
| `size` | `sm` `md` `lg` | `md` | Size of the messages. |
| `emptyTitle` | `string` | `''` | Title of the empty thread; the text of the current language without it. |
| `emptyDescription` | `string` | `''` | Text of the empty thread; the text of the current language without it. |
| `ariaLabel` | `string` | `''` | Name of the log; "Messages" in the current language without it. |
| `renderMessage` | `(message: OhmyuiChatThreadMessage, context: OhmyuiChatThreadMessageContext) => ReactNode` |  | Content of a message, in place of ChatMessage. |
| `renderActions` | `(message: OhmyuiChatThreadMessage, context: OhmyuiChatThreadMessageContext) => ReactNode` |  | Actions beside the bubble of a message. Define the function outside the component, or keep it with `useCallback`, so that a new message does not draw the others again. |
| `typing` | `ReactNode` |  | Who is writing, under the log, such as a TypingIndicator. |
| `handleRef` | `Ref<OhmyuiChatThreadHandle>` |  | Receives the functions that scroll the thread. |
| `ref` | `Ref<HTMLDivElement>` |  | The log, which scrolls. |

| Callback | Type | Description |
| --- | --- | --- |
| `onStartReached` | `() => void` | Called near the start, to load older messages. |
| `onAtEndChange` | `(atEnd: boolean) => void` | Called when the log reaches the end or leaves it. |
| `onReactionToggled` | `(reaction: OhmyuiChatThreadReaction) => void` | Called with a reaction added or removed by the user. |
| `onReplyClicked` | `(reply: OhmyuiChatThreadReply) => void` | Called when the user clicks the quote of a message. |
| `onAttachmentClicked` | `(click: OhmyuiChatThreadAttachment) => void` | Called when the user clicks an attachment. |
| `onRetried` | `(message: OhmyuiChatThreadMessage) => void` | Called with a failed message that the user wants to send again. |

**`OhmyuiChatThreadMessage`**: A message of a thread.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `OhmyuiChatThreadKey` | Required | Key of the message, unique in the thread. |
| `time` | `OhmyuiRelativeTimeValue` | Required | When the message was written: an ISO 8601 text, milliseconds or a Date. |
| `text` | `string` |  | Text of the message. |
| `direction` | `incoming` `outgoing` |  | Who wrote the message; incoming without it. |
| `author` | `string` |  | Name of the author. |
| `authorId` | `string \| number` |  | Key of the author, to group the messages; the name without it. |
| `avatar` | `string` |  | Address of the picture of the author. |
| `status` | `sending` `sent` `delivered` `read` `failed` `null` |  | State of delivery of an outgoing message. |
| `edited` | `boolean` |  | Whether the message was edited. |
| `deleted` | `boolean` |  | Whether the message was deleted. |
| `reply` | `OhmyuiChatMessageReply \| null` |  | The message this one replies to. |
| `attachments` | `readonly OhmyuiChatAttachment[]` |  | Files attached to the message. |
| `reactions` | `readonly OhmyuiReaction[]` |  | Reactions to the message. |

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

**`OhmyuiReaction`**: A reaction with an emoji.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `emoji` | `string` | Required | The emoji. |
| `count` | `number` | Required | Number of people who reacted with it; under 1 it is not shown. |
| `reacted` | `boolean` |  | Whether the current user reacted with it. |
| `label` | `string` |  | Who reacted, shown in a tooltip: "Luca, Anna and you". |

**`OhmyuiChatThreadMessageContext`**: Place of a message, for `renderMessage` and `renderActions`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `position` | `single` `first` `middle` `last` | Required | Place of the message in the group of its author. |
| `index` | `number` | Required | Index of the message in the thread. |

**`OhmyuiChatThreadReaction`**: A reaction added or removed by the user on a message.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `message` | `OhmyuiChatThreadMessage` | Required | The message. |
| `emoji` | `string` | Required | The emoji. |
| `reacted` | `boolean` | Required | Whether the current user now reacts with it. |

**`OhmyuiChatThreadReply`**: A click on the quote of a message.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `message` | `OhmyuiChatThreadMessage` | Required | The message with the quote. |
| `id` | `OhmyuiChatThreadKey` | Required | Key of the quoted message. |
| `found` | `boolean` | Required | Whether the quoted message is in the thread and was scrolled to. |

**`OhmyuiChatThreadAttachment`**: A click on an attachment of a message.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `message` | `OhmyuiChatThreadMessage` | Required | The message. |
| `attachment` | `OhmyuiChatAttachment` | Required | The attachment. |
| `index` | `number` | Required | Index of the attachment in the message. |
| `event` | `MouseEvent<HTMLElement>` | Required | The click: `preventDefault()` keeps a link from opening. |

**`OhmyuiChatThreadHandle`**: Functions that scroll a thread, given by `handleRef`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `scrollToEnd` | `(behavior?: ScrollBehavior) => void` | Required | Scrolls to the end; `smooth` animates the scroll. |
| `scrollToMessage` | `(id: OhmyuiChatThreadKey, behavior?: ScrollBehavior) => boolean` | Required | Scrolls to a message, in the middle of the log, and highlights it for a moment; `auto` skips the animation. It returns whether the message is in the thread. |

</template>
<template #flutter>

**`OhmyuiChatThread`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `messages` | `List<OhmyuiChatThreadMessage>` | Required | Messages from the oldest to the newest. |
| `unreadFrom` | `Object?` | `null` | Key of the first message that the user has not read: a separator is before it. When null, there is no separator. |
| `groupWithin` | `Duration` | `Duration(minutes: 5)` | Longest pause between two messages of a group. |
| `loading` | `bool` | `false` | Whether older messages are loading, with a spinner before the first one. `onStartReached` is not called in the meantime. |
| `height` | `double` | `384` | Height of the thread in pixels. With `double.infinity` the thread fills its container, such as an `Expanded`. |
| `showAvatars` | `bool` | `true` | Whether the messages of the others have the space of the avatar. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the messages of the user, of the new ones and of the focus. |
| `size` | `.sm` `.md` `.lg` | `.md` | Size of the messages. |
| `empty` | `Widget?` | `null` | Widget in place of the messages when there are none, such as an `OhmyuiEmptyState`. When null, a message in the language of the application. |
| `typing` | `Widget?` | `null` | Who is writing, under the messages, such as an `OhmyuiTypingIndicator`. |
| `semanticLabel` | `String` | `''` | Name of the thread that screen readers read. When empty, "Messages" in the language of the application. |
| `controller` | `OhmyuiChatThreadController?` | `null` | Scrolls the thread. |
| `messageBuilder` | `Widget Function( BuildContext context, OhmyuiChatThreadMessage message, OhmyuiChatGroupPosition position, )? ` | `null` | Builds a message in place of an `OhmyuiChatMessage`, with its place in the group of its author. |
| `actionsBuilder` | `List<Widget> Function( BuildContext context, OhmyuiChatThreadMessage message, )? ` | `null` | Builds the buttons beside the bubble of a message. |

| Callback | Type | Description |
| --- | --- | --- |
| `onStartReached` | `VoidCallback?` | Called near the first message, to load older ones. |
| `onAtEndChanged` | `ValueChanged<bool>?` | Called when the thread reaches the end or leaves it, for example to mark the messages as read. |
| `onReactionToggled` | `void Function( OhmyuiChatThreadMessage message, String emoji, bool isReacted, )? ` | Called with a message, an emoji and whether the user now reacts with it. When null, the reactions are only shown. |
| `onReplyPressed` | `void Function(OhmyuiChatThreadMessage message, bool isFound)? ` | Called when the quote of a message is pressed, with whether the thread has the quoted message and goes to it: when it does not, the application can load it. Without it, the quote is a button only when the thread has the message. |
| `onAttachmentPressed` | `void Function( OhmyuiChatThreadMessage message, OhmyuiChatAttachment attachment, int index, )? ` | Called with a message, an attachment and its position when it is pressed, in place of opening its address. |
| `onRetried` | `ValueChanged<OhmyuiChatThreadMessage>?` | Called with a message that failed, to send it again. Without it there is no button. |

**`OhmyuiChatThreadMessage`**: Message of an `OhmyuiChatThread`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `Object` | Required | Key of the message, different for each one of the thread. |
| `time` | `DateTime` | Required | When the message was written. |
| `text` | `String` | `''` | Text of the message. |
| `direction` | `.incoming` `.outgoing` | `.incoming` | Who wrote the message. |
| `author` | `String` | `''` | Name of the author. |
| `authorId` | `Object?` | `null` | Key of the author, to tell apart two people with the same name. When null, the name. |
| `avatar` | `ImageProvider<Object>?` | `null` | Picture of the author. |
| `status` | `.sending` `.sent` `.delivered` `.read` `.failed` | `null` | Delivery of a message of the user. |
| `edited` | `bool` | `false` | Whether the message was edited. |
| `deleted` | `bool` | `false` | Whether the message was deleted. |
| `reply` | `OhmyuiChatReply?` | `null` | Message that this one replies to. With its `id`, a press on the quote goes to it. |
| `attachments` | `List<OhmyuiChatAttachment>` | `<OhmyuiChatAttachment>[]` | Files attached to the message. |
| `reactions` | `List<OhmyuiReaction>` | `<OhmyuiReaction>[]` | Reactions to the message. |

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

**`OhmyuiReaction`**: Reactions of the people with an emoji.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `emoji` | `String` | Required | The emoji. The ones of a list are all different. |
| `count` | `int` | Required | Number of people who reacted with it. Under 1 it does not show. |
| `reacted` | `bool` | `false` | Whether the current user reacted with it. |
| `label` | `String` | `''` | Who reacted, for the tooltip, such as "Luca, Anna and you". |

**`OhmyuiChatThreadController`**: Scrolls an `OhmyuiChatThread`.

</template>
</PlatformTabs>
