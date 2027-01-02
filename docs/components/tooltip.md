---
description: Tooltip of OhMyUI! for Angular, React and Flutter, a few words about a control, with the mouse and with the keyboard.
components: [Tooltip]
---

<script setup>
import examples from '../.vitepress/generated/tooltip.json';
</script>

# Tooltip

A few words that explain a control, while the mouse or the focus of the keyboard is on it.

<Example :html="examples.basic" open />

::: code-group

```html [Angular]
<button type="button" ohmyuiTooltip="Everyone with the link can see the plan">
  Copy the link
</button>
```

```tsx [React]
<OhmyuiTooltip text="Everyone with the link can see the plan">
  <OhmyuiButton label="Copy the link" variant="outline" />
</OhmyuiTooltip>
```

```dart [Flutter]
OhmyuiTooltip(
  text: 'Everyone with the link can see the plan',
  child: OhmyuiButton(
    label: 'Copy the link',
    variant: .outline,
    onPressed: copyLink,
  ),
);
```

:::

In Angular it is a directive, `TooltipDirective`, for a native `button` or a link. In React and in Flutter it goes around the control.

On a phone there is no mouse: a tap uses the control and does not show the tooltip on the web, and in Flutter it takes a long press. So never put there something that the user needs. Write it in the page, or in a [Popover](./popover).

## Buttons with an icon

The text describes the control, and does not name it. A button with only an icon keeps its own name for screen readers.

<Example :html="examples.icon" open />

::: code-group

```html [Angular]
<button
  type="button"
  aria-label="Download"
  ohmyuiTooltip="Download the plan as a PDF"
>
  <svg lucideDownload aria-hidden="true"></svg>
</button>
```

```tsx [React]
<OhmyuiTooltip text="Download the plan as a PDF">
  <OhmyuiButton
    iconOnly
    icon={<Download />}
    ariaLabel="Download"
    variant="outline"
  />
</OhmyuiTooltip>
```

```dart [Flutter]
OhmyuiTooltip(
  text: 'Download the plan as a PDF',
  child: OhmyuiButton(
    iconOnly: true,
    icon: const Icon(OhmyuiIcons.download),
    semanticLabel: 'Download',
    variant: .outline,
    onPressed: download,
  ),
);
```

:::

## Place, color and time

`side` is the side of the control where the text appears: the opposite one when there is no room. `variant` is the color, dark unless you choose another one. The text appears after 300 milliseconds, so it does not blink while the mouse crosses the page, and goes away after 100.

In Angular the names of these options start with `tooltip`, such as `tooltipSide`, because they are on your element.

Escape hides the text and leaves the focus where it is.

## Options

<!--@include: ../.vitepress/generated/tooltip.md-->
