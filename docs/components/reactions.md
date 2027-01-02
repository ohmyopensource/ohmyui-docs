---
description: Reactions of OhMyUI! for Angular, React and Flutter, the emoji of the people under a message, with how many they are and a button to add one.
components: [Reactions]
---

<script setup>
import examples from '../.vitepress/generated/reactions.json';
</script>

# Reactions

The emoji of the people under a message or a comment, and a button to add one.

<Example :html="examples.basic" />

::: code-group

```html [Angular]
<ohmyui-reactions
  [reactions]="[
    { emoji: '👍', count: 3, reacted: true, label: 'Giulia, Marco and you' },
    { emoji: '🎉', count: 1, label: 'Chiara' },
  ]"
  (toggled)="react($event)"
/>
```

```tsx [React]
<OhmyuiReactions
  reactions={[
    { emoji: '👍', count: 3, reacted: true, label: 'Giulia, Marco and you' },
    { emoji: '🎉', count: 1, label: 'Chiara' },
  ]}
  onToggled={react}
/>
```

```dart [Flutter]
OhmyuiReactions(
  reactions: const <OhmyuiReaction>[
    OhmyuiReaction(
      emoji: '👍',
      count: 3,
      reacted: true,
      label: 'Giulia, Marco and you',
    ),
    OhmyuiReaction(emoji: '🎉', count: 1, label: 'Chiara'),
  ],
  onToggled: react,
);
```

:::

`reacted` marks the ones of the user, and `label` is who reacted, in a tooltip. The component tells which emoji the user pressed and whether it is on: the application changes the count.

The button opens six emoji, and `options` gives others. To take it away, on the web set `addable` to false, in Flutter give it an empty list.

## Only to read

In a conversation that is closed the reactions stay in view and cannot change: `readonly` on the web, `onToggled` to null in Flutter.

<Example :html="examples.readonly" />

::: code-group

```html [Angular]
<ohmyui-reactions [reactions]="reactions" [readonly]="true" />
```

```tsx [React]
<OhmyuiReactions
  reactions={[
    { emoji: '👍', count: 12 },
    { emoji: '😂', count: 4 },
  ]}
  readonly
/>
```

```dart [Flutter]
const OhmyuiReactions(
  reactions: <OhmyuiReaction>[
    OhmyuiReaction(emoji: '👍', count: 12),
    OhmyuiReaction(emoji: '😂', count: 4),
  ],
  onToggled: null,
);
```

:::

## Keyboard

The reactions are one stop in the Tab order.

| Key          | What it does                                  |
| ------------ | --------------------------------------------- |
| Left, Right  | Move between the emoji and the button         |
| Home, End    | Go to the first emoji or to the button        |
| Enter, Space | Add or remove the reaction, or open the emoji |

## Options

<!--@include: ../.vitepress/generated/reactions.md-->
