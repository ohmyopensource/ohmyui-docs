---
description: Every color of OhMyUI! in the light and in the dark theme, palettes, roles, text, surfaces and borders, with the names on the web and in Flutter.
---

# Colors

## Text, surfaces and borders

The colors of the structure. Start from these: they cover most of a page.

<TokenTable tokens="color-(text|surface|border)-.+" sample="color" />

- **`surface-default`** is the background of a panel, a menu or a page. **`surface-subtle`** is quieter, for a page with panels on it.
- **`text-subtle`** is the lightest gray for a text. The steps of the palette below it are too light to read.
- **`border-control`** is for the fields, whose border must stand out more than a divider.

## Roles

Each color has seven roles, with the same names for all of them. These are the ones of `primary`:

<TokenTable tokens="color-primary-(light|dark|strong|on-strong|text|shadow|focus)" sample="color" />

What each role is for, and which contrast it keeps, is in [Colors and fonts](/guides/colors#how-a-color-is-built).

## Palettes

Use a step of a palette when no role fits, for example in a chart.

### Primary

<TokenPalette name="primary" />

### Secondary

<TokenPalette name="secondary" />

### Tertiary

<TokenPalette name="tertiary" />

### Success

<TokenPalette name="success" />

### Warning

<TokenPalette name="warning" />

### Error

<TokenPalette name="error" />

### Info

<TokenPalette name="info" />

### Neutral

The grays turn around in the dark theme, from 50 to 900: a step that is light in one theme is dark in the other. White, `0`, and black, `1000`, stay the same, so never use them for a text on the page.

<TokenPalette name="neutral" />

### Teal

<TokenPalette name="teal" />

## Buttons without a fill and disabled controls

<TokenTable tokens="color-(ghost|outline|flat|disabled)-.+" sample="color" />
