---
description: ConversationItem of OhMyUI! for Angular, React and Flutter, a conversation in a list, with its last message and what is not read.
components: [ConversationItem]
---

<script setup>
import examples from '../.vitepress/generated/conversation-item.json';
</script>

# ConversationItem

A conversation in the list of all of them: who it is with, the last message, and how many are not read.

<Example :html="examples.basic" layout="stack" />

::: code-group

```html [Angular]
<div>
  <ohmyui-conversation-item
    name="Giulia Serra"
    presence="online"
    preview="Are you coming to the library?"
    time="2026-10-20T09:41:00"
    [unread]="2"
    (clicked)="open('giulia')"
  />
  <ohmyui-conversation-item
    name="Databases, group 4"
    previewAuthor="Marco"
    preview="The project is ready."
    time="2026-10-19T18:20:00"
    [active]="true"
    (clicked)="open('databases')"
  />
  <ohmyui-conversation-item
    name="Andrea Longo"
    preview="See you tomorrow"
    time="2026-10-16T12:05:00"
    [outgoing]="true"
    [muted]="true"
    (clicked)="open('andrea')"
  />
</div>
```

```tsx [React]
<div>
  <OhmyuiConversationItem
    name="Giulia Serra"
    presence="online"
    preview="Are you coming to the library?"
    time="2026-10-20T09:41:00"
    unread={2}
    onClicked={() => open('giulia')}
  />
  <OhmyuiConversationItem
    name="Databases, group 4"
    previewAuthor="Marco"
    preview="The project is ready."
    time="2026-10-19T18:20:00"
    active
    onClicked={() => open('databases')}
  />
  <OhmyuiConversationItem
    name="Andrea Longo"
    preview="See you tomorrow"
    time="2026-10-16T12:05:00"
    outgoing
    muted
    onClicked={() => open('andrea')}
  />
</div>
```

```dart [Flutter]
Column(
  children: <Widget>[
    OhmyuiConversationItem(
      name: 'Giulia Serra',
      presence: .online,
      preview: 'Are you coming to the library?',
      time: DateTime(2026, 10, 20, 9, 41),
      unread: 2,
      onPressed: () => open('giulia'),
    ),
    OhmyuiConversationItem(
      name: 'Databases, group 4',
      previewAuthor: 'Marco',
      preview: 'The project is ready.',
      time: DateTime(2026, 10, 19, 18, 20),
      active: true,
      onPressed: () => open('databases'),
    ),
    OhmyuiConversationItem(
      name: 'Andrea Longo',
      preview: 'See you tomorrow',
      time: DateTime(2026, 10, 16, 12, 5),
      outgoing: true,
      muted: true,
      onPressed: () => open('andrea'),
    ),
  ],
);
```

:::

The time is the hour for a message of today, then "Yesterday", the day of the week and the date. In a group `previewAuthor` says who wrote the last message, and `outgoing` writes "You" before it.

`active` marks the conversation that is open next to the list. With `typing` the row says that someone is writing, in place of the last message. A `muted` conversation keeps its count, in gray.

With an `href` the row is a link, as in a [Link](./link): good when each conversation has a page of its own.

## Accessibility

Screen readers read the row as one text, with the presence and the number of messages to read. Put the rows in a list, and the list in a `nav` with a name, such as "Conversations", when they open a page.

## Options

<!--@include: ../.vitepress/generated/conversation-item.md-->
