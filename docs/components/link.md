---
description: Link of OhMyUI! for Angular, React and Flutter, for a page of the application or another site, alone or inside a text.
components: [Link]
---

<script setup>
import examples from '../.vitepress/generated/link.json';
</script>

# Link

A link takes the user to another page, and can stay inside a text. To start an action use a [Button](./button).

<Example :html="examples.basic" />

::: code-group

```html [Angular]
<p>
  Read the <ohmyui-link label="rules of the exams" href="/rules" /> before you
  book.
</p>
```

```tsx [React]
<p>
  Read the <OhmyuiLink label="rules of the exams" href="/rules" /> before you
  book.
</p>
```

```dart [Flutter]
const Text.rich(
  TextSpan(
    children: <InlineSpan>[
      TextSpan(text: 'Read the '),
      WidgetSpan(
        alignment: .baseline,
        baseline: .alphabetic,
        child: OhmyuiLink(label: 'rules of the exams', href: '/rules'),
      ),
      TextSpan(text: ' before you book.'),
    ],
  ),
);
```

:::

The text says where the link goes: "rules of the exams", not "click here". Screen readers can list the links of a page without the text around them.

An internal link opens with the router of the application. Angular finds it by itself, in [React](/getting-started/react#open-the-internal-links-with-your-router) and in [Flutter](/getting-started/flutter#open-the-links) you connect it once.

## Another site

With `mode` as `external` the link opens another site. On the web it opens in a new tab: an icon shows it, and screen readers say it. To stay in the same tab, set `target` to `_self`.

<Example :html="examples.external" />

::: code-group

```html [Angular]
<ohmyui-link
  label="Site of the university"
  href="https://example.org"
  mode="external"
/>
<ohmyui-link
  label="Without the icon"
  href="https://example.org"
  mode="external"
  target="_self"
  [showExternalIcon]="false"
/>
```

```tsx [React]
<OhmyuiLink label="Site of the university" href="https://example.org" mode="external" />
<OhmyuiLink label="Without the icon" href="https://example.org" mode="external" target="_self" showExternalIcon={false} />
```

```dart [Flutter]
const OhmyuiLink(
  label: 'Site of the university',
  href: 'https://example.org',
  mode: .external,
);
const OhmyuiLink(
  label: 'Without the icon',
  href: 'https://example.org',
  mode: .external,
  showExternalIcon: false,
);
```

:::

## Variants and sizes

<Example :html="examples.variants" />

::: code-group

```html [Angular]
<ohmyui-link label="Primary" href="/exams" />
<ohmyui-link label="Secondary" href="/exams" variant="secondary" />
<ohmyui-link label="Neutral" href="/exams" variant="neutral" />
<ohmyui-link label="Ghost" href="/exams" variant="ghost" />
<ohmyui-link label="Small" href="/exams" size="sm" />
<ohmyui-link label="Large" href="/exams" size="lg" />
```

```tsx [React]
<OhmyuiLink label="Primary" href="/exams" />
<OhmyuiLink label="Secondary" href="/exams" variant="secondary" />
<OhmyuiLink label="Neutral" href="/exams" variant="neutral" />
<OhmyuiLink label="Ghost" href="/exams" variant="ghost" />
<OhmyuiLink label="Small" href="/exams" size="sm" />
<OhmyuiLink label="Large" href="/exams" size="lg" />
```

```dart [Flutter]
const OhmyuiLink(label: 'Primary', href: '/exams');
const OhmyuiLink(label: 'Secondary', href: '/exams', variant: .secondary);
const OhmyuiLink(label: 'Neutral', href: '/exams', variant: .neutral);
const OhmyuiLink(label: 'Ghost', href: '/exams', variant: .ghost);
const OhmyuiLink(label: 'Small', href: '/exams', size: .sm);
const OhmyuiLink(label: 'Large', href: '/exams', size: .lg);
```

:::

## Options

<!--@include: ../.vitepress/generated/link.md-->
