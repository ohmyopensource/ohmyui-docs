---
description: Why OhMyUI! uses plain CSS with custom properties instead of Tailwind or CSS-in-JS, and a class instead of the setting of the device for the dark theme.
---

# Styles

## No CSS framework

**The problem.** A component needs its styles, and the application that receives it already has others: Tailwind, Bootstrap, or years of its own CSS. The two must not touch.

**The alternatives.**

- Tailwind classes in the components: every application would need Tailwind, in a version that fits, set up to read our package too.
- Styles written in JavaScript: they belong to one framework, and the browser computes them while the page runs.
- Plain CSS: every browser and every framework reads it.

**The choice.** Plain CSS, with the values in [design tokens](/tokens/overview). Every class and every custom property starts with `ohmyui-`, so its names never meet yours. An application with Tailwind can use OhMyUI! next to it.

**What it costs.** OhMyUI! has no classes to lay out a page. For columns and margins, use your CSS or the framework that you like.

## Tokens, not options

**The problem.** Every application wants something a little different. With an option for each request, a button ends up with fifty.

**The choice.** The options of a component say what it is: its variant, its size, its state. How it looks is in the tokens, at three levels, from the widest to the narrowest:

1. a palette, such as `--ohmyui-color-primary-500`;
2. a role, such as `--ohmyui-color-primary-strong`;
3. a single component, such as `--ohmyui-carousel-gap`.

**What it costs.** Changing a detail takes a line of CSS instead of a property with autocompletion. [Colors and fonts](/guides/colors) shows how.

## A class for the dark theme

**The problem.** The browser knows if the device is dark, and the CSS could follow it alone. Then no application could have a button for the theme, nor a dark player in a light page.

**The choice.** The tokens take their dark values inside the `dark-theme` class. No component has a property for the theme, so a page never has one that was forgotten.

**What it costs.** An application that wants to follow the device writes a few lines, which are in [Dark theme](/guides/dark-theme#on-the-web).
