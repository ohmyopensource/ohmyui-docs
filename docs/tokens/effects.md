---
description: Shadows, durations and curves of the animations and stacking order of OhMyUI!.
---

# Shadows, motion, layers

## Shadows

The shadow says how high something is above the page: `sm` for a list or a table, `md` for a menu, `lg` for the calendar of a field.

<TokenTable tokens="shadow-(none|xs|sm|md|lg|xl|2xl|inner)" sample="shadow" />

The ring of the focus is a shadow too:

<TokenTable tokens="shadow-focus-.+" />

## Motion

Short durations for what is under the finger, longer ones for what crosses the page.

<TokenTable tokens="transition-duration-.+" />

<TokenTable tokens="transition-easing-.+" />

Use them together, and stop the movement for people who ask for less of it:

::: code-group

```css [Web]
.panel {
  transition: opacity var(--ohmyui-transition-duration-normal)
    var(--ohmyui-transition-easing-ease-out);
}

@media (prefers-reduced-motion: reduce) {
  .panel {
    transition: none;
  }
}
```

```dart [Flutter]
AnimatedOpacity(
  opacity: isOpen ? 1 : 0,
  duration: MediaQuery.disableAnimationsOf(context)
      ? Duration.zero
      : OhmyuiTokens.transitionDurationNormal,
  curve: OhmyuiTokens.transitionEasingEaseOut,
  child: const Panel(),
);
```

:::

## Layers

On the web, the order of what overlaps. A fixed bar of yours belongs to `sticky`, under the [modals](/components/modal) and the [toasts](/components/toast). Menus, popovers and the calendars of the fields open in the top layer of the browser, above every number.

<TokenTable tokens="z-.+" />

Flutter does not need them: what overlaps goes in an `Overlay`, in order.
