---
description: Change or add a design token of OhMyUI!, for the web and for Flutter, in the light and in the dark theme.
---

# Tokens

This page is about the tokens of OhMyUI! itself. To give an application its own colors, see [Colors and fonts](/guides/colors).

## Where they are

The tokens are JSON files in `packages/ohmyui-tokens/src`, one for each kind:

| File                                            | Contents                                                      |
| ----------------------------------------------- | ------------------------------------------------------------- |
| `colors.json`                                   | The palettes, from 50 to 900                                  |
| `semantic.json`                                 | The roles, such as the color of a text, in the light theme    |
| `semantic-dark.json`                            | The roles with another value in the dark theme, and the grays |
| `spacing.json`, `radius.json`, `shadow.json`, … | The rest, with the same values in both themes                 |

A token has a value and a type. A value in braces reads another token:

```json
{
  "color": {
    "surface": {
      "default": { "value": "{color.neutral.100}", "type": "color" }
    }
  }
}
```

The path is the name: this one is `--ohmyui-color-surface-default` on the web, and `colors.surfaceDefault` in Flutter.

## Change a value

Edit the JSON, then write the stylesheets and the Dart files again:

```bash
pnpm nx build ohmyui-tokens
pnpm nx run ohmyui_flutter:generate
```

Commit the Dart files, `tokens.dart` and `colors.dart`: they are part of the package that Flutter downloads. The stylesheets are not in the repository, because every build writes them.

After a change to a color, look at the components in both themes and [check the contrast](/guides/colors#keep-the-contrast). A role is used in many places, and `pnpm nx run ohmyui-angular:a11y` checks every story.

## Add a token

First look for one that is close enough. A scale is useful because it is short, and a size that only one component needs can be a custom property of that component.

When the token is needed:

1. Add it to the file of its kind, next to the ones that it resembles.
2. If it is a role, let it read a palette. In the dark theme the grays turn around on their own, so many roles need nothing in `semantic-dark.json`.
3. If it is a role, write what it is for in `COLOR_DOCS`, in `tools/flutter/tokens.mjs`. The text becomes its comment in Flutter, and the second command stops without it.
4. Run the two commands of [Change a value](#change-a-value).

The names are public: applications use them. Changing or removing one is a change to write in the [changelog](https://github.com/ohmyopensource/ohmyui/blob/main/CHANGELOG.md).
