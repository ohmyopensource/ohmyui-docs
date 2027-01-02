---
description: Badge of OhMyUI! for Angular, React and Flutter, a short label, a number or a dot, in twelve colors and four sizes.
components: [Badge]
---

<script setup>
import examples from '../.vitepress/generated/badge.json';
</script>

# Badge

A short label next to something: its state, its kind, how many there are.

<Example :html="examples.basic" />

::: code-group

```html [Angular]
<ohmyui-badge label="Enrolled" variant="success" />
<ohmyui-badge label="Waiting" variant="warning" />
<ohmyui-badge label="Closed" variant="error" />
<ohmyui-badge label="Draft" variant="neutral" />
<ohmyui-badge label="Optional" variant="outline" />
```

```tsx [React]
<OhmyuiBadge label="Enrolled" variant="success" />
<OhmyuiBadge label="Waiting" variant="warning" />
<OhmyuiBadge label="Closed" variant="error" />
<OhmyuiBadge label="Draft" variant="neutral" />
<OhmyuiBadge label="Optional" variant="outline" />
```

```dart [Flutter]
const OhmyuiBadge(label: 'Enrolled', variant: .success);
const OhmyuiBadge(label: 'Waiting', variant: .warning);
const OhmyuiBadge(label: 'Closed', variant: .error);
const OhmyuiBadge(label: 'Draft', variant: .neutral);
const OhmyuiBadge(label: 'Optional', variant: .outline);
```

:::

Write the state in words too: a color alone does not tell it to everyone. A badge does nothing when the user presses it. For that use a [Button](./button).

## Numbers and dots

A `count` takes the place of the label, and above 99 it becomes "99+". `dot` adds a point of color, also without a text.

<Example :html="examples.counts" />

::: code-group

```html [Angular]
<ohmyui-badge ariaLabel="3 new messages" variant="error" [count]="3" />
<ohmyui-badge ariaLabel="120 new messages" variant="error" [count]="120" />
<ohmyui-badge label="Online" variant="success" [dot]="true" />
<ohmyui-badge ariaLabel="New" variant="error" [dot]="true" />
```

```tsx [React]
<OhmyuiBadge ariaLabel="3 new messages" variant="error" count={3} />
<OhmyuiBadge ariaLabel="120 new messages" variant="error" count={120} />
<OhmyuiBadge label="Online" variant="success" dot />
<OhmyuiBadge ariaLabel="New" variant="error" dot />
```

```dart [Flutter]
const OhmyuiBadge(semanticLabel: '3 new messages', variant: .error, count: 3);
const OhmyuiBadge(
  semanticLabel: '120 new messages',
  variant: .error,
  count: 120,
);
const OhmyuiBadge(label: 'Online', variant: .success, dot: true);
const OhmyuiBadge(semanticLabel: 'New', variant: .error, dot: true);
```

:::

A number and a dot say little to screen readers: write what they mean in `ariaLabel`, or in `semanticLabel` in Flutter.

## Sizes, shapes and icons

<Example :html="examples.sizes" />

::: code-group

```html [Angular]
<ohmyui-badge label="New" size="xs" />
<ohmyui-badge label="New" size="sm" shape="rounded" />
<ohmyui-badge label="New" size="md" shape="square" />
<ohmyui-badge label="Saved" size="lg" variant="success" [icon]="checkIcon" />
```

```tsx [React]
<OhmyuiBadge label="New" size="xs" />
<OhmyuiBadge label="New" size="sm" shape="rounded" />
<OhmyuiBadge label="New" size="md" shape="square" />
<OhmyuiBadge label="Saved" size="lg" variant="success" icon={<Check />} />
```

```dart [Flutter]
const OhmyuiBadge(label: 'New', size: .xs);
const OhmyuiBadge(label: 'New', size: .sm, shape: .rounded);
const OhmyuiBadge(label: 'New', size: .md, shape: .square);
const OhmyuiBadge(
  label: 'Saved',
  size: .lg,
  variant: .success,
  icon: Icon(OhmyuiIcons.check),
);
```

:::

## Remove it

With `removable` the badge has a button that removes it, and the application takes it away when it gets `removed`, or `onRemoved` in React. In Flutter it takes `onRemoved` alone. For a field where the user writes labels there is [TagInput](./tag-input).

## Options

<!--@include: ../.vitepress/generated/badge.md-->
