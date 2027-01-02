---
description: ChatThread of OhMyUI! for Angular, React and Flutter, the messages of a conversation, in groups and by day, with the older ones on request.
components: [ChatThread]
---

<script setup>
import examples from '../.vitepress/generated/chat-thread.json';
</script>

# ChatThread

The messages of a conversation, from the oldest to the newest. It groups the ones of the same person, writes the days between them, and stays at the end when new ones arrive. Put a [ChatComposer](./chat-composer) below it to write.

<Example :html="examples.basic" layout="full" />

::: code-group

```ts [Angular]
import { Component } from '@angular/core';
import {
  ChatThreadComponent,
  TypingIndicatorComponent,
  type ChatThreadMessage,
} from '@ohmyopensource/ohmyui-angular';

@Component({
  selector: 'app-conversation',
  imports: [ChatThreadComponent, TypingIndicatorComponent],
  template: `
    <ohmyui-chat-thread
      ariaLabel="Conversation with Giulia"
      height="22rem"
      [messages]="messages"
    >
      <ohmyui-typing-indicator [names]="['Giulia']" />
    </ohmyui-chat-thread>
  `,
})
export class ConversationComponent {
  readonly messages: ChatThreadMessage[] = [
    {
      id: 1,
      author: 'Giulia Serra',
      text: 'Do you have the notes of the last lesson?',
      time: '2026-10-20T09:41:00',
    },
    {
      id: 2,
      direction: 'outgoing',
      text: 'Here they are.',
      time: '2026-10-20T09:42:00',
      status: 'read',
      attachments: [
        { name: 'Graphs.pdf', type: 'application/pdf', size: 3_150_000 },
      ],
    },
    {
      id: 3,
      author: 'Giulia Serra',
      text: 'You saved me!',
      time: '2026-10-20T09:43:00',
      reactions: [{ emoji: '❤️', count: 1, reacted: true }],
    },
  ];
}
```

```tsx [React]
<OhmyuiChatThread
  ariaLabel="Conversation with Giulia"
  height="22rem"
  messages={[
    {
      id: 1,
      author: 'Giulia Serra',
      text: 'Do you have the notes of the last lesson?',
      time: '2026-10-20T09:41:00',
    },
    {
      id: 2,
      direction: 'outgoing',
      text: 'Here they are.',
      time: '2026-10-20T09:42:00',
      status: 'read',
      attachments: [
        { name: 'Graphs.pdf', type: 'application/pdf', size: 3_150_000 },
      ],
    },
    {
      id: 3,
      author: 'Giulia Serra',
      text: 'You saved me!',
      time: '2026-10-20T09:43:00',
      reactions: [{ emoji: '❤️', count: 1, reacted: true }],
    },
  ]}
  typing={<OhmyuiTypingIndicator names={['Giulia']} />}
/>
```

```dart [Flutter]
OhmyuiChatThread(
  semanticLabel: 'Conversation with Giulia',
  height: 352,
  messages: <OhmyuiChatThreadMessage>[
    OhmyuiChatThreadMessage(
      id: 1,
      author: 'Giulia Serra',
      text: 'Do you have the notes of the last lesson?',
      time: DateTime(2026, 10, 20, 9, 41),
    ),
    OhmyuiChatThreadMessage(
      id: 2,
      direction: .outgoing,
      text: 'Here they are.',
      time: DateTime(2026, 10, 20, 9, 42),
      status: .read,
      attachments: const <OhmyuiChatAttachment>[
        OhmyuiChatAttachment(
          name: 'Graphs.pdf',
          type: 'application/pdf',
          size: 3150000,
        ),
      ],
    ),
    OhmyuiChatThreadMessage(
      id: 3,
      author: 'Giulia Serra',
      text: 'You saved me!',
      time: DateTime(2026, 10, 20, 9, 43),
      reactions: const <OhmyuiReaction>[
        OhmyuiReaction(emoji: '❤️', count: 1, reacted: true),
      ],
    ),
  ],
  typing: const OhmyuiTypingIndicator(names: <String>['Giulia']),
);
```

:::

The messages of the user are `outgoing`. The ones of the same author within five minutes are a group, and `groupWithin` changes that time. Two people with the same name need an `authorId`.

Each message looks as a [ChatMessage](./chat-message), and has the same options. To draw it in another way there is `messageTemplate` in Angular, `renderMessage` in React and `messageBuilder` in Flutter.

## What the user does

The thread shows the messages and tells what the user does. The application sends it, and gives back the new messages.

| The user                    | Angular             | React                 | Flutter               |
| --------------------------- | ------------------- | --------------------- | --------------------- |
| Adds or removes a reaction  | `reactionToggled`   | `onReactionToggled`   | `onReactionToggled`   |
| Presses a quoted message    | `replyClicked`      | `onReplyClicked`      | `onReplyPressed`      |
| Opens an attachment         | `attachmentClicked` | `onAttachmentClicked` | `onAttachmentPressed` |
| Sends again what has failed | `retried`           | `onRetried`           | `onRetried`           |

For buttons beside each bubble, such as one to reply, use `actionsTemplate` in Angular, `renderActions` in React and `actionsBuilder` in Flutter.

## Older messages

When the user gets near the start, the thread calls `startReached`, or `onStartReached` in React and in Flutter. Load the older messages and put them before the others: what is in view does not move. Meanwhile `loading` shows a spinner at the start.

## New messages

The thread opens at the end, or at the first message that the user has not read, when `unreadFrom` has its key. A line with a text marks the place.

While the user is at the end the new messages come into view. When they have scrolled up nothing moves, and a button counts the messages that they have not seen. `atEndChange` tells when they get there, so that the application can mark them as read.

To move the thread from the code there are `scrollToEnd` and `scrollToMessage`: on the component in Angular, on a ref that you pass as `handleRef` in React, on an `OhmyuiChatThreadController` in Flutter.

## Accessibility

Screen readers read the messages as they arrive, with their author. Give the thread a name, such as the one of the person. It takes the focus of the keyboard, and the arrows, Page Up, Page Down, Home and End scroll it.

## Options

<!--@include: ../.vitepress/generated/chat-thread.md-->
