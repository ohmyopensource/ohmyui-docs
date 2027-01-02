---
description: CopyButton of OhMyUI! for Angular, React and Flutter, a button that copies a text to the clipboard and shows for a moment that it did.
components: [CopyButton]
---

<script setup>
import examples from '../.vitepress/generated/copy-button.json';
</script>

# CopyButton

A button that copies a text, such as a code, a link or an address. After the click it shows a check for two seconds, and screen readers say that the text was copied.

<Example :html="examples.basic" />

::: code-group

```html [Angular]
<ohmyui-copy-button value="AB-2026-1230" label="Copy the student ID" />
```

```tsx [React]
<OhmyuiCopyButton value="AB-2026-1230" label="Copy the student ID" />
```

```dart [Flutter]
OhmyuiCopyButton(value: 'AB-2026-1230', label: 'Copy the student ID');
```

:::

The label says what the button copies. It is not on the screen, but it tells two of these buttons apart for the people who listen to the page.

## With a text

`showLabel` puts the label next to the icon. After a copy the text changes too.

<Example :html="examples.text" />

::: code-group

```html [Angular]
<ohmyui-copy-button
  value="https://example.org/exams"
  label="Copy the link"
  copiedLabel="Link copied"
  appearance="outline"
  [showLabel]="true"
/>
```

```tsx [React]
<OhmyuiCopyButton
  value="https://example.org/exams"
  label="Copy the link"
  copiedLabel="Link copied"
  appearance="outline"
  showLabel
/>
```

```dart [Flutter]
OhmyuiCopyButton(
  value: 'https://example.org/exams',
  label: 'Copy the link',
  copiedLabel: 'Link copied',
  appearance: .outline,
  showLabel: true,
);
```

:::

Without a label the button says "Copy" and "Copied", in the [language of the components](/guides/languages).

## Appearances

`ghost` is for a button inside a text or a row, `outline` and `filled` for one that must stand out.

<Example :html="examples.appearances" />

::: code-group

```html [Angular]
<ohmyui-copy-button value="Hello" variant="primary" [showLabel]="true" />
<ohmyui-copy-button
  value="Hello"
  appearance="outline"
  variant="primary"
  [showLabel]="true"
/>
<ohmyui-copy-button
  value="Hello"
  appearance="filled"
  variant="primary"
  [showLabel]="true"
/>
```

```tsx [React]
<OhmyuiCopyButton value="Hello" variant="primary" showLabel />
<OhmyuiCopyButton value="Hello" appearance="outline" variant="primary" showLabel />
<OhmyuiCopyButton value="Hello" appearance="filled" variant="primary" showLabel />
```

```dart [Flutter]
OhmyuiCopyButton(value: 'Hello', variant: .primary, showLabel: true);
OhmyuiCopyButton(
  value: 'Hello',
  appearance: .outline,
  variant: .primary,
  showLabel: true,
);
OhmyuiCopyButton(
  value: 'Hello',
  appearance: .filled,
  variant: .primary,
  showLabel: true,
);
```

:::

## When the copy fails

A browser can refuse the clipboard, for example on a page without HTTPS. The button then shows a cross and says that the copy failed. To do more, such as showing the text to select by hand, listen to the error:

::: code-group

```html [Angular]
<ohmyui-copy-button [value]="link" (failed)="showLink()" />
```

```tsx [React]
<OhmyuiCopyButton value={link} onFailed={showLink} />
```

```dart [Flutter]
OhmyuiCopyButton(value: link, onFailed: (Object error) => showLink());
```

:::

## Options

<!--@include: ../.vitepress/generated/copy-button.md-->
