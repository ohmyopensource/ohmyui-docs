---
description: Change a component of OhMyUI! on the three platforms, with an example from the Angular component to the Flutter widget, and add a new one.
---

# Components

A change to a component starts from Angular, which is the reference for the look and the behavior. Then it goes to React, then to Flutter. This page follows one change along the whole way: a new shape of Badge, `sharp`, without round corners.

## 1. Angular

A component is a folder in `packages/ohmyui-angular/src/lib`. The new shape is a value of a type and a rule of CSS:

::: code-group

```ts [badge.ts]
/** Shape of a badge. */
export type BadgeShape = 'pill' | 'rounded' | 'square' | 'sharp';
```

```css [badge.css]
/* Shapes */
.ohmyui-badge--sharp {
  border-radius: var(--ohmyui-radius-none);
}
```

```ts [badge.stories.ts]
export const ShapeSharp: Story = {
  name: 'Shape / Sharp',
  args: { variant: 'primary', shape: 'sharp', label: 'Sharp' },
};
```

:::

Add `sharp` to the options of `shape` at the top of the stories too, and a test when the change has some logic.

The CSS takes every value from a [token](/tokens/overview). For the dark theme, change a custom property inside `:host-context(.dark-theme)`, as the other components do.

## 2. React

The type changes here too, in `packages/ohmyui-react/src/lib/badge/badge.tsx`, and the story. Here every name that the package exports starts with `Ohmyui`:

::: code-group

```ts [badge.tsx]
/** Shape of a badge. */
export type OhmyuiBadgeShape = 'pill' | 'rounded' | 'square' | 'sharp';
```

```ts [badge.stories.tsx]
export const ShapeSharp: Story = {
  name: 'Shape / Sharp',
  args: { variant: 'primary', shape: 'sharp', label: 'Sharp' },
};
```

:::

The CSS is already there. Storybook and the build convert the one of Angular each time they start, so never write a style in the React package.

When the HTML of the Angular component changes, make the React one draw the same.

## 3. Flutter

In `packages/ohmyui_flutter/lib/src/badge/badge.dart` the shape is a value of an enum:

```dart
/// Shape of an [OhmyuiBadge].
enum OhmyuiBadgeShape {
  // …

  /// Straight corners.
  sharp,
}
```

Now `flutter analyze` points at every `switch` that does not know the new value. Here there is one, with the radius:

```dart
OhmyuiBadgeShape.sharp => OhmyuiTokens.radiusNone,
```

Widgetbook shows the new shape without changes, because it lists every value of the enum.

## Look at the result

Open the component on the three platforms, side by side, in the light and in the dark theme. Then check how it works for everyone:

- **On the web**, this runs [axe](https://github.com/dequelabs/axe-core) on the stories of one component, in both themes:

  ```bash
  pnpm nx run ohmyui-angular:a11y --filter=components-badge
  pnpm nx run ohmyui-react:a11y --filter=components-badge
  ```

- **In Flutter**, the tests of the widget check the touch area, the names and the contrast.

## Add a new component

Before the code, open a [feature request](https://github.com/ohmyopensource/ohmyui/issues/new/choose). It saves work when a component is out of [what OhMyUI! contains](/decisions/overview#what-is-not-in-ohmyui), or when someone is already writing it.

Then the way is the same, and Badge is a good model to copy. A component is ready when it has:

- the colors, the sizes and the names of the options that the others have: `variant`, `size`, `disabled`;
- its texts in [English and Italian](./texts), also the ones that only screen readers read;
- the light and the dark theme, with [enough contrast](/guides/colors#keep-the-contrast);
- the keyboard, following the [ARIA pattern](https://www.w3.org/WAI/ARIA/apg/patterns/) of its kind;
- its stories and its tests;
- an export in the index of the package.

A new component can start with Angular alone: the other two follow in their own pull requests. The steps for each platform, one by one, are in [CONTRIBUTING.md](https://github.com/ohmyopensource/ohmyui/blob/dev/CONTRIBUTING.md#adding-an-angular-component).
