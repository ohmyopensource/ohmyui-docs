---
description: Spinner of OhMyUI! for Angular, React and Flutter, a ring that turns while something loads, in five sizes.
components: [Spinner]
---

<script setup>
import examples from '../.vitepress/generated/spinner.json';
</script>

# Spinner

A ring that turns while something loads. Use it for a wait of a few seconds in a small space. For a page or a list a [Skeleton](./skeleton) is calmer, because nothing moves when the content arrives.

<Example :html="examples.basic" />

::: code-group

```html [Angular]
<ohmyui-spinner label="Loading your exams…" />
```

```tsx [React]
<OhmyuiSpinner label="Loading your exams…" />
```

```dart [Flutter]
const OhmyuiSpinner(label: 'Loading your exams…');
```

:::

A [Button](./button) has its own spinner: set its `loading`.

## Sizes

<Example :html="examples.sizes" />

::: code-group

```html [Angular]
<ohmyui-spinner size="xs" />
<ohmyui-spinner size="sm" />
<ohmyui-spinner size="md" />
<ohmyui-spinner size="lg" />
<ohmyui-spinner size="xl" />
```

```tsx [React]
<OhmyuiSpinner size="xs" />
<OhmyuiSpinner size="sm" />
<OhmyuiSpinner size="md" />
<OhmyuiSpinner size="lg" />
<OhmyuiSpinner size="xl" />
```

```dart [Flutter]
const OhmyuiSpinner(size: .xs);
const OhmyuiSpinner(size: .sm);
const OhmyuiSpinner(size: .md);
const OhmyuiSpinner(size: .lg);
const OhmyuiSpinner(size: .xl);
```

:::

## Label below

<Example :html="examples.bottom" />

::: code-group

```html [Angular]
<ohmyui-spinner size="lg" labelPosition="bottom" label="Opening the plan…" />
```

```tsx [React]
<OhmyuiSpinner size="lg" labelPosition="bottom" label="Opening the plan…" />
```

```dart [Flutter]
const OhmyuiSpinner(
  size: .lg,
  labelPosition: .bottom,
  label: 'Opening the plan…',
);
```

:::

`variant` is the color of the ring. With `current` it takes the one of the text around it.

## Screen readers

They read the label or, without one, "Loading" in the language of the application. When the text around the spinner already says it, hide the spinner from them: `decorative` on the web, an `ExcludeSemantics` around it in Flutter.

For people who ask for less motion the ring turns more slowly, and does not stop: a ring that stands still looks like a page that is stuck.

## Options

<!--@include: ../.vitepress/generated/spinner.md-->
