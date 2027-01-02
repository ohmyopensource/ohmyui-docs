---
description: TypingIndicator of OhMyUI! for Angular, React and Flutter, three dots that say who is writing in a conversation.
components: [TypingIndicator]
---

<script setup>
import examples from '../.vitepress/generated/typing-indicator.json';
</script>

# TypingIndicator

Three dots that move while someone is writing, with their names.

<Example :html="examples.basic" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-typing-indicator [names]="['Giulia']" />
<ohmyui-typing-indicator [names]="['Giulia', 'Marco']" />
<ohmyui-typing-indicator [names]="['Giulia', 'Marco', 'Chiara', 'Andrea']" />
```

```tsx [React]
<OhmyuiTypingIndicator names={['Giulia']} />
<OhmyuiTypingIndicator names={['Giulia', 'Marco']} />
<OhmyuiTypingIndicator names={['Giulia', 'Marco', 'Chiara', 'Andrea']} />
```

```dart [Flutter]
const OhmyuiTypingIndicator(names: <String>['Giulia']);
const OhmyuiTypingIndicator(names: <String>['Giulia', 'Marco']);
const OhmyuiTypingIndicator(
  names: <String>['Giulia', 'Marco', 'Chiara', 'Andrea'],
);
```

:::

Keep it in the page and change `active`, rather than adding and removing it: screen readers hear the change only when it was already there. In a [ChatThread](./chat-thread) it has its own place, under the messages.

[ChatComposer](./chat-composer) tells when the user starts and stops writing. Send that to the others, and take it back after a few seconds without news: a connection that goes down does not say goodbye.

## Look

<Example :html="examples.look" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-typing-indicator appearance="plain" [names]="['Giulia']" />
<ohmyui-typing-indicator
  size="sm"
  variant="tertiary"
  [names]="['Giulia']"
  [showText]="false"
/>
```

```tsx [React]
<OhmyuiTypingIndicator appearance="plain" names={['Giulia']} />
<OhmyuiTypingIndicator
  size="sm"
  variant="tertiary"
  names={['Giulia']}
  showText={false}
/>
```

```dart [Flutter]
const OhmyuiTypingIndicator(appearance: .plain, names: <String>['Giulia']);
const OhmyuiTypingIndicator(
  size: .sm,
  variant: .tertiary,
  names: <String>['Giulia'],
  showText: false,
);
```

:::

Without the text only the dots are in view, and screen readers still read who is writing.

## Options

<!--@include: ../.vitepress/generated/typing-indicator.md-->
