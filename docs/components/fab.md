---
description: Fab of OhMyUI! for Angular, React and Flutter, the floating button of the main action of a page, round or with its label.
components: [Fab]
---

<script setup>
import examples from '../.vitepress/generated/fab.json';
</script>

# Fab

The floating action button is for the one action that a page is made for, such as writing a message in a list of messages. Use one for each page. When there are more actions, use a [SpeedDial](./speed-dial).

<Example :html="examples.basic" />

::: code-group

```html [Angular]
<ohmyui-fab label="New message" [icon]="pencilIcon" (clicked)="write()" />
```

```tsx [React]
<OhmyuiFab label="New message" icon={<Pencil />} onClicked={write} />
```

```dart [Flutter]
OhmyuiFab(
  label: 'New message',
  icon: const Icon(OhmyuiIcons.pencil),
  onPressed: write,
);
```

:::

The label is always there, also when only the icon shows: it is the name that screen readers read. Without an icon of yours the button has a plus.

## With its label

When the icon alone does not make the action clear, `extended` shows the label too.

<Example :html="examples.extended" />

::: code-group

```html [Angular]
<ohmyui-fab label="New message" [icon]="pencilIcon" [extended]="true" />
```

```tsx [React]
<OhmyuiFab label="New message" icon={<Pencil />} extended />
```

```dart [Flutter]
OhmyuiFab(
  label: 'New message',
  icon: const Icon(OhmyuiIcons.pencil),
  extended: true,
  onPressed: write,
);
```

:::

## In a corner of the page

`placement` keeps the button in a corner while the page scrolls, away from the notch and from the bars of the phone. The start and the end follow the direction of the language.

::: code-group

```html [Angular]
<ohmyui-fab label="New message" placement="bottom-end" />
```

```tsx [React]
<OhmyuiFab label="New message" placement="bottom-end" />
```

```dart [Flutter]
Stack(
  children: <Widget>[
    const MessageList(),
    OhmyuiFab(
      label: 'New message',
      placement: .bottomEnd,
      onPressed: write,
    ),
  ],
);
```

:::

On the web the corner is the one of the window. In Flutter it is the one of the `Stack` that holds the button.

## Variants and sizes

<Example :html="examples.variants" />

::: code-group

```html [Angular]
<ohmyui-fab label="New message" size="sm" />
<ohmyui-fab label="New message" />
<ohmyui-fab label="New message" size="lg" />
<ohmyui-fab label="New message" variant="secondary" />
<ohmyui-fab label="New message" variant="tertiary" />
<ohmyui-fab label="New message" variant="neutral" />
```

```tsx [React]
<OhmyuiFab label="New message" size="sm" />
<OhmyuiFab label="New message" />
<OhmyuiFab label="New message" size="lg" />
<OhmyuiFab label="New message" variant="secondary" />
<OhmyuiFab label="New message" variant="tertiary" />
<OhmyuiFab label="New message" variant="neutral" />
```

```dart [Flutter]
OhmyuiFab(label: 'New message', size: .sm, onPressed: write);
OhmyuiFab(label: 'New message', onPressed: write);
OhmyuiFab(label: 'New message', size: .lg, onPressed: write);
OhmyuiFab(label: 'New message', variant: .secondary, onPressed: write);
OhmyuiFab(label: 'New message', variant: .tertiary, onPressed: write);
OhmyuiFab(label: 'New message', variant: .neutral, onPressed: write);
```

:::

## Options

<!--@include: ../.vitepress/generated/fab.md-->
