---
description: QrCode of OhMyUI! for Angular, React and Flutter, a code to scan with the phone, with your colors, a logo and a button to save it.
components: [QrCode]
---

<script setup>
import examples from '../.vitepress/generated/qr-code.json';
</script>

# QrCode

A code that the user scans with the phone, to open a link or to read a text.

<Example :html="examples.basic" />

::: code-group

```html [Angular]
<ohmyui-qr-code
  value="https://docs.ui.ohmyopensource.org"
  caption="Open the page on your phone"
/>
```

```tsx [React]
<OhmyuiQrCode
  value="https://docs.ui.ohmyopensource.org"
  caption="Open the page on your phone"
/>
```

```dart [Flutter]
const OhmyuiQrCode(
  'https://docs.ui.ohmyopensource.org',
  caption: 'Open the page on your phone',
);
```

:::

Put the link in the page too, for the people who are already on the phone. Screen readers read the text in the code, unless you give it another name.

Keep the text short: the longer it is, the smaller and the harder to scan are the squares.

## Colors and shapes

<Example :html="examples.shapes" />

::: code-group

```html [Angular]
<ohmyui-qr-code value="Room B" size="sm" colored="none" />
<ohmyui-qr-code
  value="Room B"
  size="sm"
  variant="tertiary"
  colored="all"
  moduleShape="rounded"
/>
<ohmyui-qr-code
  value="Room B"
  size="sm"
  variant="success"
  moduleShape="dots"
  eyeShape="circle"
/>
```

```tsx [React]
<OhmyuiQrCode value="Room B" size="sm" colored="none" />
<OhmyuiQrCode
  value="Room B"
  size="sm"
  variant="tertiary"
  colored="all"
  moduleShape="rounded"
/>
<OhmyuiQrCode
  value="Room B"
  size="sm"
  variant="success"
  moduleShape="dots"
  eyeShape="circle"
/>
```

```dart [Flutter]
const OhmyuiQrCode('Room B', size: .sm, colored: .none);
const OhmyuiQrCode(
  'Room B',
  size: .sm,
  variant: .tertiary,
  colored: .all,
  moduleShape: .rounded,
);
const OhmyuiQrCode(
  'Room B',
  size: .sm,
  variant: .success,
  moduleShape: .dots,
  eyeShape: .circle,
);
```

:::

The code stays dark on a light background in the dark theme too, because many phones do not read it otherwise.

A `logo` goes in the center. The code then repeats more of its data, so that it can be read without the part below the logo. Try it with a real phone before you print it.

## Save and copy

On the web `downloadable` and `copyable` add the buttons, and the component does the rest. In Flutter `onDownload` and `onCopy` get the image as a PNG, and the application saves it or shares it.

## Options

<!--@include: ../.vitepress/generated/qr-code.md-->
