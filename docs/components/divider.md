---
description: Divider of OhMyUI! for Angular, React and Flutter, a line between two things, also with a text or vertical.
components: [Divider]
---

<script setup>
import examples from '../.vitepress/generated/divider.json';
</script>

# Divider

A line between two things, with a text on it or without.

<Example :html="examples.basic" layout="stack" />

::: code-group

```html [Angular]
<div>
  <ohmyui-button label="Sign in with the university" [fullWidth]="true" />
  <ohmyui-divider label="or" />
  <ohmyui-button label="Use your email" variant="outline" [fullWidth]="true" />
</div>
```

```tsx [React]
<div>
  <OhmyuiButton label="Sign in with the university" fullWidth />
  <OhmyuiDivider label="or" />
  <OhmyuiButton label="Use your email" variant="outline" fullWidth />
</div>
```

```dart [Flutter]
Column(
  crossAxisAlignment: .stretch,
  children: <Widget>[
    OhmyuiButton(label: 'Sign in with the university', onPressed: signIn),
    const OhmyuiDivider(label: 'or'),
    OhmyuiButton(
      label: 'Use your email',
      variant: .outline,
      onPressed: useEmail,
    ),
  ],
);
```

:::

Often some space is enough, and the page is calmer. Use a line when the space does not tell that something else begins.

## Styles

<Example :html="examples.styles" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-divider spacing="none" />
<ohmyui-divider spacing="none" appearance="dashed" size="sm" />
<ohmyui-divider spacing="none" appearance="dotted" size="md" />
<ohmyui-divider spacing="none" variant="primary" size="lg" />
<ohmyui-divider spacing="none" label="October" labelPosition="start" />
```

```tsx [React]
<OhmyuiDivider spacing="none" />
<OhmyuiDivider spacing="none" appearance="dashed" size="sm" />
<OhmyuiDivider spacing="none" appearance="dotted" size="md" />
<OhmyuiDivider spacing="none" variant="primary" size="lg" />
<OhmyuiDivider spacing="none" label="October" labelPosition="start" />
```

```dart [Flutter]
const OhmyuiDivider(spacing: .none);
const OhmyuiDivider(spacing: .none, appearance: .dashed, size: .sm);
const OhmyuiDivider(spacing: .none, appearance: .dotted, size: .md);
const OhmyuiDivider(spacing: .none, variant: .primary, size: .lg);
const OhmyuiDivider(spacing: .none, label: 'October', labelPosition: .start);
```

:::

With `orientation` to `vertical` the line goes between things in a row, which gives it its height.

On the web screen readers say that there is a separator. When the line is only for the eyes, hide it from them with `decorative`.

## Options

<!--@include: ../.vitepress/generated/divider.md-->
