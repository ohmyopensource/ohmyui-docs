---
description: Card of OhMyUI! for Angular, React and Flutter, a box for what belongs together, in ten colors, also as a button or a link.
components: [Card]
---

<script setup>
import examples from '../.vitepress/generated/card.json';
</script>

# Card

A box for what belongs together. What goes inside is yours: for the most common contents there are [ready cards](./ready-cards).

<Example :html="examples.basic" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-card>
  <h3 ohmyuiText variant="h5">Algorithms</h3>
  <p ohmyuiText color="muted">The exam is on 19 October, in room B.</p>
</ohmyui-card>
```

```tsx [React]
<OhmyuiCard>
  <OhmyuiText as="h3" variant="h5">
    Algorithms
  </OhmyuiText>
  <OhmyuiText as="p" color="muted">
    The exam is on 19 October, in room B.
  </OhmyuiText>
</OhmyuiCard>
```

```dart [Flutter]
const OhmyuiCard(
  child: Column(
    crossAxisAlignment: .start,
    children: <Widget>[
      OhmyuiText('Algorithms', variant: .h5, headingLevel: 3),
      OhmyuiText('The exam is on 19 October, in room B.', color: .muted),
    ],
  ),
);
```

:::

`padding`, `shadow` and `radius` change the space inside, the shadow and the corners. Without space inside, an image can touch the border.

## Variants

<Example :html="examples.variants" layout="columns" />

::: code-group

```html [Angular]
<ohmyui-card>Default</ohmyui-card>
<ohmyui-card variant="primary">Primary</ohmyui-card>
<ohmyui-card variant="success">Success</ohmyui-card>
<ohmyui-card variant="warning">Warning</ohmyui-card>
<ohmyui-card variant="error">Error</ohmyui-card>
<ohmyui-card variant="info" [accentBar]="true">With a bar</ohmyui-card>
```

```tsx [React]
<OhmyuiCard>Default</OhmyuiCard>
<OhmyuiCard variant="primary">Primary</OhmyuiCard>
<OhmyuiCard variant="success">Success</OhmyuiCard>
<OhmyuiCard variant="warning">Warning</OhmyuiCard>
<OhmyuiCard variant="error">Error</OhmyuiCard>
<OhmyuiCard variant="info" accentBar>
  With a bar
</OhmyuiCard>
```

```dart [Flutter]
const OhmyuiCard(child: Text('Default'));
const OhmyuiCard(variant: .primary, child: Text('Primary'));
const OhmyuiCard(variant: .success, child: Text('Success'));
const OhmyuiCard(variant: .warning, child: Text('Warning'));
const OhmyuiCard(variant: .error, child: Text('Error'));
const OhmyuiCard(variant: .info, accentBar: true, child: Text('With a bar'));
```

:::

## A card to press

A whole card can be a link or a button. On the web `mode` makes it a link, as in a [Button](./button), and `clickable` a button. In Flutter it takes `href` or `onPressed`.

<Example :html="examples.link" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-card mode="link-internal" href="/exams/algorithms">
  Algorithms, 19 October
</ohmyui-card>
<ohmyui-card [clickable]="true" (clicked)="openMap()">
  Show the room on the map
</ohmyui-card>
```

```tsx [React]
<OhmyuiCard mode="link-internal" href="/exams/algorithms">
  Algorithms, 19 October
</OhmyuiCard>
<OhmyuiCard clickable onClicked={openMap}>
  Show the room on the map
</OhmyuiCard>
```

```dart [Flutter]
const OhmyuiCard(
  href: '/exams/algorithms',
  child: Text('Algorithms, 19 October'),
);
OhmyuiCard(onPressed: openMap, child: const Text('Show the room on the map'));
```

:::

Do not put a button or a link inside a card that is one already: the keyboard and the screen readers could not tell them apart. Screen readers read the text of the card as its name.

## Options

<!--@include: ../.vitepress/generated/card.md-->
