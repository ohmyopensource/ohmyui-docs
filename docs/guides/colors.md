---
description: Give OhMyUI! the colors and the fonts of your brand, in the light and in the dark theme, on the web and in Flutter.
---

# Colors and fonts

The components never have a color of their own: they read it from the [design tokens](/tokens/overview). Change the tokens and every component follows, so an application takes the colors of a brand without touching a single component.

## How a color is built

There are seven colors, `primary`, `secondary`, `tertiary`, `success`, `warning`, `error` and `info`, and the grays, `neutral`. Each of the seven has a palette of ten steps, from 50 to 900, and seven roles. The components use the roles:

| Role              | Where it goes                                                   |
| ----------------- | --------------------------------------------------------------- |
| `light`, `dark`   | The two ends of the gradient of a filled button, a tile, a chip |
| `text`            | Text and icons on that gradient                                 |
| `strong`          | Colored text, icons and borders on the page                     |
| `on-strong`       | Text and icons on a fill of the `strong` color                  |
| `shadow`, `focus` | Shadow of the filled controls, and ring of the focus            |

On the web, `light`, `dark` and `strong` point to steps of the palette. In the light theme they are 300, 600 and 700, except for `success` and `warning`, whose `strong` is 800. In the dark theme `strong` is 300. The other roles have a value of their own in each theme.

## Change a color on the web

Redefine the palette and the roles after the stylesheet of the tokens. This is a green in place of the blue of `primary`:

::: code-group

```css [src/styles.css]
@import '@ohmyopensource/ohmyui-tokens/styles.css';

:root {
  --ohmyui-color-primary-50: #ecfdf5;
  --ohmyui-color-primary-100: #d1fae5;
  --ohmyui-color-primary-200: #b3eed2;
  --ohmyui-color-primary-300: #a4e6c8;
  --ohmyui-color-primary-400: #7ad9ae;
  --ohmyui-color-primary-500: #54c994;
  --ohmyui-color-primary-600: #45b384;
  --ohmyui-color-primary-700: #0b6b48;
  --ohmyui-color-primary-800: #084f35;
  --ohmyui-color-primary-900: #053321;
  --ohmyui-color-primary-text: #0b3a27;
  --ohmyui-color-primary-shadow: rgba(69, 179, 132, 0.35);
  --ohmyui-color-primary-focus: rgba(11, 107, 72, 0.75);

  /* Outlined and flat buttons under the mouse */
  --ohmyui-color-outline-hover-bg: rgba(69, 179, 132, 0.08);
  --ohmyui-color-outline-shadow: rgba(69, 179, 132, 0.2);
  --ohmyui-color-flat-hover-bg: rgba(69, 179, 132, 0.08);
}

.dark-theme {
  --ohmyui-color-primary-light: #277a56;
  --ohmyui-color-primary-dark: #14573c;
  --ohmyui-color-primary-text: #d9ffec;
  --ohmyui-color-primary-shadow: rgba(39, 122, 86, 0.4);
  --ohmyui-color-primary-focus: rgba(164, 230, 200, 0.6);
  --ohmyui-color-outline-hover-bg: rgba(122, 217, 174, 0.1);
  --ohmyui-color-outline-shadow: rgba(122, 217, 174, 0.2);
  --ohmyui-color-flat-hover-bg: rgba(122, 217, 174, 0.1);
}
```

:::

To move a color by a little, the palette is enough. When the hue changes, change the roles too, as above: otherwise a green button keeps a blue shadow.

## Change a color in Flutter

`OhmyuiTheme` takes the colors of the two themes. In Flutter every role is a value of the set, so a set lists them all:

::: code-group

```dart [lib/brand.dart]
import 'package:flutter/widgets.dart';
import 'package:ohmyui_flutter/ohmyui_flutter.dart';

const OhmyuiColorSet _green = OhmyuiColorSet(
  shade50: Color(0xFFECFDF5),
  shade100: Color(0xFFD1FAE5),
  shade200: Color(0xFFB3EED2),
  shade300: Color(0xFFA4E6C8),
  shade400: Color(0xFF7AD9AE),
  shade500: Color(0xFF54C994),
  shade600: Color(0xFF45B384),
  shade700: Color(0xFF0B6B48),
  shade800: Color(0xFF084F35),
  shade900: Color(0xFF053321),
  light: Color(0xFFA4E6C8),
  dark: Color(0xFF45B384),
  strong: Color(0xFF0B6B48),
  onStrong: Color(0xFFFFFFFF),
  text: Color(0xFF0B3A27),
  shadow: Color(0x5945B384),
  focus: Color(0xBF0B6B48),
);

final OhmyuiColors brandLight = OhmyuiColors.light.copyWith(
  primary: _green,
  outlineHoverBg: const Color(0x1445B384),
  outlineShadow: const Color(0x3345B384),
  flatHoverBg: const Color(0x1445B384),
);

final OhmyuiColors brandDark = OhmyuiColors.dark.copyWith(
  primary: _green.copyWith(
    light: const Color(0xFF277A56),
    dark: const Color(0xFF14573C),
    strong: const Color(0xFFA4E6C8),
    onStrong: const Color(0xFF053321),
    text: const Color(0xFFD9FFEC),
    shadow: const Color(0x66277A56),
    focus: const Color(0x99A4E6C8),
  ),
  outlineHoverBg: const Color(0x1A7AD9AE),
  outlineShadow: const Color(0x337AD9AE),
  flatHoverBg: const Color(0x1A7AD9AE),
);
```

```dart [lib/main.dart]
OhmyuiTheme(light: brandLight, dark: brandDark, child: const App());
```

:::

## Keep the contrast

A color is easy to read when it keeps these ratios, as the default ones do. Check yours in both themes, for example with the [WebAIM contrast checker](https://webaim.org/resources/contrastchecker/). The green above keeps them all.

| Color       | On                                              | At least |
| ----------- | ----------------------------------------------- | -------- |
| `strong`    | The page, `surface-default` or `surface-subtle` | 4.5:1    |
| `on-strong` | `strong`                                        | 4.5:1    |
| `text`      | Both ends of the gradient, `light` and `dark`   | 4.5:1    |
| `focus`     | The page                                        | 3:1      |

## Change one component

On the web every component also has custom properties of its own, named `--ohmyui-<component>-*`. They are declared on the element of the component, so the rule that changes them starts from an element around it:

```css
.gallery ohmyui-carousel {
  --ohmyui-carousel-gap: var(--ohmyui-spacing-2);
  --ohmyui-carousel-peek: 48px;
}
```

Put the rule in the global styles, also in Angular. The inspector of the browser lists the properties of a component on its element.

## Change the fonts

OhMyUI! uses Outfit for the titles and Quicksand for the texts. To use others, load them in the application and set their names:

::: code-group

```css [Web]
:root {
  --ohmyui-font-family-heading: 'Fraunces', serif;
  --ohmyui-font-family-body: 'Inter', sans-serif;
}
```

```dart [Flutter]
OhmyuiTheme(
  headingFontFamily: 'Fraunces',
  bodyFontFamily: 'Inter',
  child: const App(),
);
```

:::
