---
description: ChatMessage of OhMyUI! for Angular, React and Flutter, the bubble of a message, with its state, a quote, files and reactions.
components: [ChatMessage]
---

<script setup>
import examples from '../.vitepress/generated/chat-message.json';
</script>

# ChatMessage

The bubble of a message. [ChatThread](./chat-thread) draws one for each message of a conversation: use it alone for a single message, such as the answer of an assistant or a preview.

<Example :html="examples.basic" layout="full" />

::: code-group

```html [Angular]
<ohmyui-chat-message
  author="Giulia Serra"
  text="Are you coming to the library?"
  time="2026-10-20T09:41:00"
/>
<ohmyui-chat-message
  direction="outgoing"
  text="I am on my way."
  time="2026-10-20T09:42:00"
  status="delivered"
/>
```

```tsx [React]
<OhmyuiChatMessage
  author="Giulia Serra"
  text="Are you coming to the library?"
  time="2026-10-20T09:41:00"
/>
<OhmyuiChatMessage
  direction="outgoing"
  text="I am on my way."
  time="2026-10-20T09:42:00"
  status="delivered"
/>
```

```dart [Flutter]
OhmyuiChatMessage(
  author: 'Giulia Serra',
  text: 'Are you coming to the library?',
  time: DateTime(2026, 10, 20, 9, 41),
);
OhmyuiChatMessage(
  direction: .outgoing,
  text: 'I am on my way.',
  time: DateTime(2026, 10, 20, 9, 42),
  status: .delivered,
);
```

:::

The text keeps its line breaks. Only the hour is in view: the whole date shows under the mouse.

## State

A message of the user can be `sending`, `sent`, `delivered`, `read` or `failed`. One that has failed has a button to send it again. An `edited` message says so, and one that was `deleted` keeps its place with a note.

<Example :html="examples.states" layout="full" />

::: code-group

```html [Angular]
<ohmyui-chat-message
  direction="outgoing"
  text="The room is B12."
  time="2026-10-20T09:44:00"
  status="read"
  [edited]="true"
/>
<ohmyui-chat-message
  direction="outgoing"
  text="Save me a place!"
  time="2026-10-20T09:45:00"
  status="failed"
  (retried)="send()"
/>
<ohmyui-chat-message
  author="Giulia Serra"
  time="2026-10-20T09:46:00"
  [deleted]="true"
/>
```

```tsx [React]
<OhmyuiChatMessage
  direction="outgoing"
  text="The room is B12."
  time="2026-10-20T09:44:00"
  status="read"
  edited
/>
<OhmyuiChatMessage
  direction="outgoing"
  text="Save me a place!"
  time="2026-10-20T09:45:00"
  status="failed"
  onRetried={send}
/>
<OhmyuiChatMessage
  author="Giulia Serra"
  time="2026-10-20T09:46:00"
  deleted
/>
```

```dart [Flutter]
OhmyuiChatMessage(
  direction: .outgoing,
  text: 'The room is B12.',
  time: DateTime(2026, 10, 20, 9, 44),
  status: .read,
  edited: true,
);
OhmyuiChatMessage(
  direction: .outgoing,
  text: 'Save me a place!',
  time: DateTime(2026, 10, 20, 9, 45),
  status: .failed,
  onRetried: send,
);
OhmyuiChatMessage(
  author: 'Giulia Serra',
  time: DateTime(2026, 10, 20, 9, 46),
  deleted: true,
);
```

:::

## Quote, files and reactions

<Example :html="examples.parts" layout="full" />

::: code-group

```html [Angular]
<ohmyui-chat-message
  author="Giulia Serra"
  text="These are the exercises."
  time="2026-10-20T09:47:00"
  [reply]="{ id: 4, author: 'You', text: 'What do I have to bring?' }"
  [attachments]="[
    { name: 'Exercises.pdf', type: 'application/pdf', size: 420000 },
  ]"
>
  <ohmyui-reactions [reactions]="[{ emoji: '🙏', count: 2, reacted: true }]" />
</ohmyui-chat-message>
```

```tsx [React]
<OhmyuiChatMessage
  author="Giulia Serra"
  text="These are the exercises."
  time="2026-10-20T09:47:00"
  reply={{ id: 4, author: 'You', text: 'What do I have to bring?' }}
  attachments={[
    { name: 'Exercises.pdf', type: 'application/pdf', size: 420_000 },
  ]}
  reactions={
    <OhmyuiReactions reactions={[{ emoji: '🙏', count: 2, reacted: true }]} />
  }
/>
```

```dart [Flutter]
OhmyuiChatMessage(
  author: 'Giulia Serra',
  text: 'These are the exercises.',
  time: DateTime(2026, 10, 20, 9, 47),
  reply: const OhmyuiChatReply(
    id: 4,
    author: 'You',
    text: 'What do I have to bring?',
  ),
  attachments: const <OhmyuiChatAttachment>[
    OhmyuiChatAttachment(
      name: 'Exercises.pdf',
      type: 'application/pdf',
      size: 420000,
    ),
  ],
  reactions: OhmyuiReactions(
    reactions: const <OhmyuiReaction>[
      OhmyuiReaction(emoji: '🙏', count: 2, reacted: true),
    ],
    onToggled: react,
  ),
);
```

:::

An image shows a preview: its address is in `thumbnail`, or in `preview` in Flutter. On the web an attachment with a `url` is a link. To open the images over the page listen to the click, and use a [Lightbox](./lightbox).

A content of your own goes after the text, such as a map or a [CodeBlock](./code-block): inside the component on the web, in `child` in Flutter.

## Options

<!--@include: ../.vitepress/generated/chat-message.md-->
