---
description: What the design tokens of OhMyUI! are, how they are named on the web and in Flutter and how to use them in your own components.
---

# Design tokens

A design token is a value with a name: the blue of the brand, the space between two fields, the corner of a card. OhMyUI! draws every component from its tokens, and so can you. A page built with the same tokens looks like one piece with the components.

There is one source for the three platforms. The web gets CSS custom properties and Flutter gets constants, from the same files.

## Names

On the web every token starts with `--ohmyui-`. In Flutter the same name is written in camel case, without the prefix:

| Web                             | Flutter                 |
| ------------------------------- | ----------------------- |
| `--ohmyui-spacing-4`            | `OhmyuiTokens.spacing4` |
| `--ohmyui-radius-md`            | `OhmyuiTokens.radiusMd` |
| `--ohmyui-color-text-muted`     | `colors.textMuted`      |
| `--ohmyui-color-primary-strong` | `colors.primary.strong` |

The colors change with the theme, so in Flutter they come from the context:

```dart
final OhmyuiColors colors = OhmyuiTheme.of(context).colors;
```

The tables of the next pages have both names.

## Two layers

- **Values**: the palettes, the spaces, the sizes. `--ohmyui-color-neutral-900` says what a color is.
- **Roles**: the colors with a purpose. `--ohmyui-color-text-default` says what a color is for, and points to a value.

Use the roles where there is one. They change with the theme, so a component drawn with roles has its dark theme for free.

## Use them

A panel of your own, which fits next to the components:

::: code-group

```css [Web]
.panel {
  padding: var(--ohmyui-spacing-4);
  border: 1px solid var(--ohmyui-color-border-default);
  border-radius: var(--ohmyui-radius-md);
  color: var(--ohmyui-color-text-default);
  background-color: var(--ohmyui-color-surface-default);
  box-shadow: var(--ohmyui-shadow-sm);
}
```

```dart [Flutter]
class Panel extends StatelessWidget {
  const Panel({super.key, required this.child});

  final Widget child;

  @override
  Widget build(BuildContext context) {
    final OhmyuiColors colors = OhmyuiTheme.of(context).colors;
    return Container(
      padding: const EdgeInsets.all(OhmyuiTokens.spacing4),
      decoration: BoxDecoration(
        color: colors.surfaceDefault,
        border: Border.all(color: colors.borderDefault),
        borderRadius: BorderRadius.circular(OhmyuiTokens.radiusMd),
        boxShadow: OhmyuiTokens.shadowSm,
      ),
      child: child,
    );
  }
}
```

:::

To change the tokens instead, see [Colors and fonts](/guides/colors).

## The tokens

- [Colors](./colors): palettes, roles, text, surfaces and borders
- [Typography](./typography): fonts, sizes, weights and the scale of the styles
- [Spacing and sizes](./sizes): spaces, controls, icons, corners and borders
- [Shadows, motion, layers](./effects): depth, durations, curves and stacking order
