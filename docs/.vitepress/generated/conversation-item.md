<PlatformTabs>
<template #angular>

**`ConversationItemComponent`**, `ohmyui-conversation-item`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | `''` | Name of the person or of the group. |
| `avatar` | `string` | `''` | Address of the picture; the initials of the name without it. |
| `presence` | `online` `offline` `busy` `away` `none` | `none` | Presence of the person, shown on the avatar. |
| `preview` | `string` | `''` | Text of the last message. |
| `previewAuthor` | `string` | `''` | Author of the last message, written before it in a group. |
| `outgoing` | `boolean` | `false` | Whether the current user wrote the last message: "You" before it. |
| `time` | `RelativeTimeValue \| null` | `null` | When the last message was written. |
| `unread` | `number` | `0` | Number of the unread messages. |
| `muted` | `boolean` | `false` | Whether the conversation is muted. |
| `typing` | `boolean` | `false` | Whether someone is writing: shown in place of the last message. |
| `active` | `boolean` | `false` | Whether the conversation is the open one. |
| `href` | `string` | `''` | Destination: a router path, or an address with `external`. |
| `external` | `boolean` | `false` | Whether `href` is an address outside the router. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the count, of the open conversation and of the focus. |
| `size` | `sm` `md` `lg` | `md` | Size of the row. |

| Output | Type | Description |
| --- | --- | --- |
| `clicked` | `MouseEvent` | Emitted when the row is clicked. |

</template>
<template #react>

**`OhmyuiConversationItem`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | `''` | Name of the person or of the group. |
| `avatar` | `string` | `''` | Address of the picture; the initials of the name without it. |
| `presence` | `online` `offline` `busy` `away` `none` | `none` | Presence of the person, shown on the avatar. |
| `preview` | `string` | `''` | Text of the last message. |
| `previewAuthor` | `string` | `''` | Author of the last message, written before it in a group. |
| `outgoing` | `boolean` | `false` | Whether the current user wrote the last message: "You" before it. |
| `time` | `OhmyuiRelativeTimeValue \| null` | `null` | When the last message was written. |
| `unread` | `number` | `0` | Number of the unread messages. |
| `muted` | `boolean` | `false` | Whether the conversation is muted. |
| `typing` | `boolean` | `false` | Whether someone is writing: shown in place of the last message. |
| `active` | `boolean` | `false` | Whether the conversation is the open one. |
| `href` | `string` | `''` | Destination: a path of the application, which opens with the router of OhmyuiRouterProvider when there is one, or an address with `external`. |
| `external` | `boolean` | `false` | Whether `href` is an address outside the application. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the count, of the open conversation and of the focus. |
| `size` | `sm` `md` `lg` | `md` | Size of the row. |
| `ref` | `Ref<HTMLButtonElement \| HTMLAnchorElement>` |  | Native button, or link with `href`. |

| Callback | Type | Description |
| --- | --- | --- |
| `onClicked` | `(event: MouseEvent<HTMLElement>) => void` | Called when the row is clicked. |

</template>
<template #flutter>

**`OhmyuiConversationItem`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `String` | Required | Name of the person or of the group. |
| `avatar` | `ImageProvider<Object>?` | `null` | Picture of the person or of the group. When null, the initials. |
| `presence` | `.none` `.online` `.offline` `.busy` `.away` | `.none` | Presence of the person, on the avatar. |
| `preview` | `String` | `''` | Text of the last message. When empty, a text says that there are no messages. |
| `previewAuthor` | `String` | `''` | Author of the last message, before it, for a group. |
| `outgoing` | `bool` | `false` | Whether the user wrote the last message: "You" is before it. |
| `time` | `DateTime?` | `null` | When the last message was written. |
| `unread` | `int` | `0` | Number of the unread messages. |
| `muted` | `bool` | `false` | Whether the conversation is muted. |
| `typing` | `bool` | `false` | Whether someone is writing, in place of the last message. |
| `active` | `bool` | `false` | Whether the conversation is the open one. |
| `href` | `String` | `''` | Path of the page, or address with an external `linkMode`. When empty, the row is not a link. |
| `linkMode` | `.internal` `.external` | `.internal` | How `href` opens. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the count, of the open conversation and of the focus. |
| `size` | `.sm` `.md` `.lg` | `.md` | Size of the avatar and of the texts. |

| Callback | Type | Description |
| --- | --- | --- |
| `onPressed` | `VoidCallback?` | Called when the row is pressed, before `href` opens. Without it and without `href` the row is only shown. |

</template>
</PlatformTabs>
