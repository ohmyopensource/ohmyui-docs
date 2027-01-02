---
description: Email of OhMyUI! for Angular, React and Flutter, a link that starts an email, with its subject and its text already written.
components: [Email]
---

<script setup>
import examples from '../.vitepress/generated/email.json';
</script>

# Email

A link that opens the email application of the user, with the address already there.

<Example :html="examples.basic" />

::: code-group

```html [Angular]
<ohmyui-email email="office@example.org" />
```

```tsx [React]
<OhmyuiEmail email="office@example.org" />
```

```dart [Flutter]
const OhmyuiEmail(email: 'office@example.org');
```

:::

In Flutter the link opens through `OhmyuiRouter`, which you [connect once](/getting-started/flutter#open-the-links).

## Subject and text

`subject` and `body` prepare the email, and the user can still change them. `label` takes the place of the address on the screen.

<Example :html="examples.label" />

::: code-group

```html [Angular]
<ohmyui-email
  email="office@example.org"
  label="Write to the office"
  subject="Enrollment"
  body="My student ID is "
/>
```

```tsx [React]
<OhmyuiEmail
  email="office@example.org"
  label="Write to the office"
  subject="Enrollment"
  body="My student ID is "
/>
```

```dart [Flutter]
const OhmyuiEmail(
  email: 'office@example.org',
  label: 'Write to the office',
  subject: 'Enrollment',
  body: 'My student ID is ',
);
```

:::

Screen readers read the address after the label, so everyone knows who gets the email.

Some people have no email application on their device. On a page for contacts show the address too, or put a [CopyButton](./copy-button) next to it.

## Looks

The variants and the sizes are the ones of a [Link](./link#variants-and-sizes). The icon and the line under the text can go away.

<Example :html="examples.looks" />

::: code-group

```html [Angular]
<ohmyui-email email="office@example.org" variant="neutral" />
<ohmyui-email email="office@example.org" [showIcon]="false" />
<ohmyui-email email="office@example.org" size="sm" [underline]="false" />
```

```tsx [React]
<OhmyuiEmail email="office@example.org" variant="neutral" />
<OhmyuiEmail email="office@example.org" showIcon={false} />
<OhmyuiEmail email="office@example.org" size="sm" underline={false} />
```

```dart [Flutter]
const OhmyuiEmail(email: 'office@example.org', variant: .neutral);
const OhmyuiEmail(email: 'office@example.org', showIcon: false);
const OhmyuiEmail(email: 'office@example.org', size: .sm, underline: false);
```

:::

## Options

<!--@include: ../.vitepress/generated/email.md-->
