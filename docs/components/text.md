---
description: Text of OhMyUI! for Angular, React and Flutter, the steps of the typography scale on the right element of the page.
components: [Text]
---

<script setup>
import examples from '../.vitepress/generated/text.json';
</script>

# Text

A text in a step of the [typography scale](/tokens/typography).

<Example :html="examples.basic" layout="full" />

::: code-group

```html [Angular]
<h1 ohmyuiText variant="h1">Your study plan</h1>
<p ohmyuiText variant="body-lg" color="muted">
  Choose the exams of the year, in the order that you like.
</p>
<p ohmyuiText>You can change it until the end of October.</p>
<p ohmyuiText variant="caption" color="subtle">Saved a minute ago</p>
```

```tsx [React]
<OhmyuiText as="h1" variant="h1">
  Your study plan
</OhmyuiText>
<OhmyuiText as="p" variant="body-lg" color="muted">
  Choose the exams of the year, in the order that you like.
</OhmyuiText>
<OhmyuiText as="p">You can change it until the end of October.</OhmyuiText>
<OhmyuiText as="p" variant="caption" color="subtle">
  Saved a minute ago
</OhmyuiText>
```

```dart [Flutter]
const OhmyuiText('Your study plan', variant: .h1);
const OhmyuiText(
  'Choose the exams of the year, in the order that you like.',
  variant: .bodyLg,
  color: .muted,
);
const OhmyuiText('You can change it until the end of October.');
const OhmyuiText('Saved a minute ago', variant: .caption, color: .subtle);
```

:::

## Look and meaning

The `variant` is only the look. What a text is for screen readers and for search engines comes from its element: a title is an `h2` also when it has to look small. In Angular the directive goes on the element that you choose, in React `as` chooses it.

In Flutter the variants from `h1` to `h6` are titles of that level, and `headingLevel` says another one, or 0 for a text that is not a title. More in [Accessibility](/guides/accessibility).

## All the variants

<Example :html="examples.variants" layout="full" />

::: code-group

```html [Angular]
<span ohmyuiText variant="display">Display</span>
<span ohmyuiText variant="h2">Title 2</span>
<span ohmyuiText variant="h4">Title 4</span>
<span ohmyuiText variant="h6">Title 6</span>
<span ohmyuiText variant="body-sm">Small body</span>
<span ohmyuiText variant="label">Label</span>
<span ohmyuiText variant="overline">Overline</span>
<span ohmyuiText variant="code">const code = true;</span>
<span ohmyuiText variant="blockquote">Something that someone said.</span>
```

```tsx [React]
<OhmyuiText variant="display">Display</OhmyuiText>
<OhmyuiText variant="h2">Title 2</OhmyuiText>
<OhmyuiText variant="h4">Title 4</OhmyuiText>
<OhmyuiText variant="h6">Title 6</OhmyuiText>
<OhmyuiText variant="body-sm">Small body</OhmyuiText>
<OhmyuiText variant="label">Label</OhmyuiText>
<OhmyuiText variant="overline">Overline</OhmyuiText>
<OhmyuiText variant="code">const code = true;</OhmyuiText>
<OhmyuiText variant="blockquote">Something that someone said.</OhmyuiText>
```

```dart [Flutter]
const OhmyuiText('Display', variant: .display);
const OhmyuiText('Title 2', variant: .h2);
const OhmyuiText('Title 4', variant: .h4);
const OhmyuiText('Title 6', variant: .h6);
const OhmyuiText('Small body', variant: .bodySm);
const OhmyuiText('Label', variant: .label);
const OhmyuiText('Overline', variant: .overline);
const OhmyuiText('const code = true;', variant: .code);
const OhmyuiText('Something that someone said.', variant: .blockquote);
```

:::

`color` and `weight` change a text without leaving the scale. `gradient` fills it with a gradient of its color: keep it for a big title.

## Long texts

`truncate` cuts a text at the end of its line, and `lineClamp` after some lines, `maxLines` in Flutter. What is cut is not in sight: put the whole text on the page that it opens.

In Flutter `OhmyuiText.rich` takes a `TextSpan`, for a text with parts of different looks.

## Options

<!--@include: ../.vitepress/generated/text.md-->
