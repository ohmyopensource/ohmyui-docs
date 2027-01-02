---
description: Progress of OhMyUI! for Angular, React and Flutter, a bar or a circle that shows how much of a task is done.
components: [Progress]
---

<script setup>
import examples from '../.vitepress/generated/progress.json';
</script>

# Progress

How much of a task is done, as a bar or as a circle. When nobody knows how long something takes, and it is short, use a [Spinner](./spinner).

<Example :html="examples.basic" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-progress label="Uploading Notes.pdf" [value]="64" [showValue]="true" />
```

```tsx [React]
<OhmyuiProgress label="Uploading Notes.pdf" value={64} showValue />
```

```dart [Flutter]
const OhmyuiProgress(
  label: 'Uploading Notes.pdf',
  value: 64,
  showValue: true,
);
```

:::

The value goes from 0 to 100, or to the `max` that you choose: `value` can be the bytes that are sent and `max` the ones of the file.

## Circle

<Example :html="examples.circle" />

::: code-group

```html [Angular]
<ohmyui-progress
  shape="circle"
  size="lg"
  label="Credits"
  variant="success"
  valueText="126 of 180 credits"
  [value]="126"
  [max]="180"
  [showValue]="true"
/>
```

```tsx [React]
<OhmyuiProgress
  shape="circle"
  size="lg"
  label="Credits"
  variant="success"
  valueText="126 of 180 credits"
  value={126}
  max={180}
  showValue
/>
```

```dart [Flutter]
const OhmyuiProgress(
  shape: .circle,
  size: .lg,
  label: 'Credits',
  variant: .success,
  valueText: '126 of 180 credits',
  value: 126,
  max: 180,
  showValue: true,
);
```

:::

Screen readers read the percentage. Where a number says more, write it in `valueText`.

## Without a value

With a null value the task is running and nobody knows how much is left.

<Example :html="examples.unknown" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-progress label="Looking for a free room" [value]="null" />
```

```tsx [React]
<OhmyuiProgress label="Looking for a free room" value={null} />
```

```dart [Flutter]
const OhmyuiProgress(label: 'Looking for a free room', value: null);
```

:::

## Sizes

<Example :html="examples.sizes" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-progress size="xs" [value]="40" />
<ohmyui-progress size="sm" [value]="40" />
<ohmyui-progress size="md" [value]="40" />
<ohmyui-progress size="lg" [value]="40" />
```

```tsx [React]
<OhmyuiProgress size="xs" value={40} />
<OhmyuiProgress size="sm" value={40} />
<OhmyuiProgress size="md" value={40} />
<OhmyuiProgress size="lg" value={40} />
```

```dart [Flutter]
const OhmyuiProgress(size: .xs, value: 40);
const OhmyuiProgress(size: .sm, value: 40);
const OhmyuiProgress(size: .md, value: 40);
const OhmyuiProgress(size: .lg, value: 40);
```

:::

Without a label, give the bar a name for screen readers with `ariaLabel`, or `semanticLabel` in Flutter.

## Options

<!--@include: ../.vitepress/generated/progress.md-->
