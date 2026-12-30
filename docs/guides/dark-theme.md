---
description: Turn on the dark theme of OhMyUI!, follow the setting of the device, remember the choice of the user and theme a part of the page.
---

# Dark theme

Every component has a light and a dark theme, and no component has a property for it. The theme belongs to the page or to the application, and the components inside follow.

## On the web

The tokens take their dark values inside an element with the `dark-theme` class. Without the class the theme is light, whatever the setting of the device: the application decides.

To follow the device:

```ts
const media = matchMedia('(prefers-color-scheme: dark)');

function applyTheme(): void {
  document.documentElement.classList.toggle('dark-theme', media.matches);
}

applyTheme();
media.addEventListener('change', applyTheme);
```

### Remember the choice of the user

When the page has a button for the theme, save the choice and apply it before the page is drawn. A script in the `<head>` does it, and avoids a flash of the light theme:

::: code-group

```html [index.html]
<head>
  <script>
    const saved = localStorage.getItem('theme');
    const dark = saved
      ? saved === 'dark'
      : matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.classList.toggle('dark-theme', dark);
  </script>
</head>
```

```ts [The button]
export function setTheme(theme: 'light' | 'dark'): void {
  localStorage.setItem('theme', theme);
  document.documentElement.classList.toggle('dark-theme', theme === 'dark');
}
```

:::

### Scrollbars and page

The class changes the tokens, not what the browser draws on its own. Add these rules to the global styles, for the scrollbars and for the page behind the components:

```css
.dark-theme {
  color-scheme: dark;
}

body {
  color: var(--ohmyui-color-text-default);
  background-color: var(--ohmyui-color-surface-default);
}
```

### A part of the page

The class works on any element, not only on the root. Give the element its text and its background too, since the ones of the page stay light:

```html
<section class="dark-theme player">…</section>
```

```css
.player {
  color: var(--ohmyui-color-text-default);
  background-color: var(--ohmyui-color-surface-default);
}
```

## In Flutter

`OhmyuiTheme` follows the device, also when its setting changes while the application is open. `brightness` sets one of the two themes, for an application that lets the user choose:

```dart
OhmyuiTheme(
  // Null follows the device.
  brightness: settings.brightness,
  child: const App(),
);
```

A second `OhmyuiTheme` inside the first themes a part of the application:

```dart
OhmyuiTheme(brightness: Brightness.dark, child: const Player());
```

Your widgets read the colors of the current theme from the context, and are built again when it changes:

```dart
final OhmyuiThemeData theme = OhmyuiTheme.of(context);
final Color background = theme.colors.surfaceDefault;
final bool isDark = theme.isDark;
```
