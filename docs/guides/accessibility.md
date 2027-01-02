---
description: What the components of OhMyUI! do for people who use a keyboard or a screen reader, and what is left to the application.
---

# Accessibility

An interface works when everyone can use it: with a mouse, with a finger, with the keyboard, with a screen reader. The components take care of their part. This page says which one, and what is left to you.

## What the components do

- **Keyboard**: every control works without a mouse. Menus, dialogs, tabs and lists follow the patterns of the [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/patterns/), with the arrows, Home, End and Escape.
- **Focus**: a visible ring shows where the keyboard is. A dialog keeps the focus inside and gives it back when it closes.
- **Screen readers**: roles, states and names are in place, and what changes on its own, such as the number of results, is announced.
- **Contrast**: texts, icons and borders on the page keep the ratios of [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/) in both themes.
- **Motion**: when the user asks for less motion, the animations become short fades or stop.
- **Touch**: in Flutter a control takes at least 48 pixels on Android and 44 on iOS, also when it looks smaller. On the web even the smallest buttons take 24 pixels.

On the web, the examples of every component are checked with [axe](https://github.com/dequelabs/axe-core) in both themes, at every change. In Flutter the tests of the widgets check the touch area, the names and the contrast.

## What is left to you

### Names

Give every field its `label`: the placeholder disappears when the user writes, and is not a name. A control with only an icon takes `ariaLabel`, or `semanticLabel` in Flutter:

::: code-group

```html [Angular]
<ohmyui-button
  [iconOnly]="true"
  [icon]="closeIcon"
  ariaLabel="Close the chat"
/>
```

```tsx [React]
<OhmyuiButton iconOnly icon={<X />} ariaLabel="Close the chat" />
```

```dart [Flutter]
OhmyuiButton(
  iconOnly: true,
  icon: const Icon(OhmyuiIcons.x),
  semanticLabel: 'Close the chat',
  onPressed: close,
);
```

:::

When a page has two components of the same kind, such as two tables with their pages, name both: "Pages of the exams", "Pages of the courses".

### Headings

Titles build the map that a screen reader user moves through. Keep their levels in order, one `h1` for each page and no level skipped. [Accordion](/components/accordion), [EmptyState](/components/empty-state) and [DescriptionList](/components/description-list) write a title of their own on the web: set its level with `headingLevel`.

### Colors with a meaning

Do not leave a meaning to the color alone. "Late" in red works; a red dot alone does not, for someone who does not see red or does not see the dot. When you change the colors, [check their contrast](/guides/colors#keep-the-contrast).

### Images

An [Image](/components/image) takes its description in `alt`, or in `semanticLabel` in Flutter. Say what the image tells, not that it is an image. Leave the text empty for an image that only decorates.

### Errors

Say what is wrong and how to fix it: "Write a date after today", not "Invalid value". Put it in `errorMessage`, which reaches screen readers together with the field.

### Language

On the web, set the `lang` attribute of the page. Without it a screen reader can read Italian with an English voice. See [Languages](/guides/languages).

## Check your pages

Three checks find most problems, and take a few minutes:

1. **Put the mouse away.** Reach and use everything with Tab, the arrows, Enter, Space and Escape. You must always see where you are.
2. **Run axe** on the page, with its [browser extension](https://www.deque.com/axe/browser-extensions/), in the light and in the dark theme.
3. **Listen to the page** with the screen reader that you already have: Narrator or NVDA on Windows, VoiceOver on macOS and iOS, TalkBack on Android.
