---
description: Kbd of OhMyUI! for Angular, React and Flutter, the keys of a shortcut, drawn as on a keyboard.
components: [Kbd]
---

<script setup>
import examples from '../.vitepress/generated/kbd.json';
</script>

# Kbd

The keys of a shortcut, drawn as on a keyboard.

<Example :html="examples.basic" />

::: code-group

```html [Angular]
<ohmyui-kbd [keys]="['Ctrl', 'K']" />
<ohmyui-kbd [keys]="['Ctrl', 'Shift', 'P']" />
<ohmyui-kbd>Esc</ohmyui-kbd>
```

```tsx [React]
<OhmyuiKbd keys={['Ctrl', 'K']} />
<OhmyuiKbd keys={['Ctrl', 'Shift', 'P']} />
<OhmyuiKbd>Esc</OhmyuiKbd>
```

```dart [Flutter]
const OhmyuiKbd(<String>['Ctrl', 'K']);
const OhmyuiKbd(<String>['Ctrl', 'Shift', 'P']);
const OhmyuiKbd(<String>['Esc']);
```

:::

It only shows the keys: the application listens to them. Write their names as words, because not every screen reader knows a symbol such as `⌘`. In Flutter `semanticLabel` says it in words: "Command K".

On a Mac the shortcuts take Command in place of Ctrl: show the keys of the computer where the application runs. On a phone leave them out.

## Sizes and colors

<Example :html="examples.sizes" />

::: code-group

```html [Angular]
<ohmyui-kbd size="xs" [keys]="['Tab']" />
<ohmyui-kbd size="sm" [keys]="['Tab']" />
<ohmyui-kbd size="md" [keys]="['Tab']" />
<ohmyui-kbd size="lg" [keys]="['Tab']" />
<ohmyui-kbd variant="primary" [keys]="['Enter']" />
```

```tsx [React]
<OhmyuiKbd size="xs" keys={['Tab']} />
<OhmyuiKbd size="sm" keys={['Tab']} />
<OhmyuiKbd size="md" keys={['Tab']} />
<OhmyuiKbd size="lg" keys={['Tab']} />
<OhmyuiKbd variant="primary" keys={['Enter']} />
```

```dart [Flutter]
const OhmyuiKbd(<String>['Tab'], size: .xs);
const OhmyuiKbd(<String>['Tab'], size: .sm);
const OhmyuiKbd(<String>['Tab'], size: .md);
const OhmyuiKbd(<String>['Tab'], size: .lg);
const OhmyuiKbd(<String>['Enter'], variant: .primary);
```

:::

## Options

<!--@include: ../.vitepress/generated/kbd.md-->
