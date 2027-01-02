---
description: Use the Lucide icons in the components of OhMyUI!, name the buttons with only an icon and draw icons of your own.
---

# Icons

OhMyUI! uses the icons of [Lucide](https://lucide.dev/icons). A component that takes an icon draws it at the right size and in the right color, so an icon needs nothing but its name.

## Find an icon

Search it on [lucide.dev](https://lucide.dev/icons). Its name becomes the one of your platform:

| On Lucide      | Angular                  | React             | Flutter                   |
| -------------- | ------------------------ | ----------------- | ------------------------- |
| `send`         | `LucideSend.icon`        | `<Send />`        | `OhmyuiIcons.send`        |
| `circle-check` | `LucideCircleCheck.icon` | `<CircleCheck />` | `OhmyuiIcons.circleCheck` |

In Angular the icons come from `@lucide/angular` and in React from `lucide-react`, which you install next to OhMyUI!. In Flutter they are in the package.

## Give an icon to a component

::: code-group

```ts [Angular]
import { Component } from '@angular/core';
import { LucideSend } from '@lucide/angular';
import { ButtonComponent } from '@ohmyopensource/ohmyui-angular';

@Component({
  selector: 'app-send',
  imports: [ButtonComponent],
  template: `<ohmyui-button label="Send" [icon]="sendIcon" />`,
})
export class SendComponent {
  readonly sendIcon = LucideSend.icon;
}
```

```tsx [React]
import { Send } from 'lucide-react';
import { OhmyuiButton } from '@ohmyopensource/ohmyui-react';

export function SendButton() {
  return <OhmyuiButton label="Send" icon={<Send />} />;
}
```

```dart [Flutter]
OhmyuiButton(
  label: 'Send',
  icon: const Icon(OhmyuiIcons.send),
  onPressed: send,
);
```

:::

Leave out the size and the color: the component sets them from its own `size` and `variant`.

## Buttons with only an icon

A button without a text needs a name, or a screen reader says only "button". Write what the button does, not what the icon shows:

::: code-group

```html [Angular]
<ohmyui-button
  [iconOnly]="true"
  [icon]="trashIcon"
  ariaLabel="Delete the message"
/>
```

```tsx [React]
<OhmyuiButton iconOnly icon={<Trash />} ariaLabel="Delete the message" />
```

```dart [Flutter]
OhmyuiButton(
  iconOnly: true,
  icon: const Icon(OhmyuiIcons.trash),
  semanticLabel: 'Delete the message',
  onPressed: delete,
);
```

:::

An icon next to a text needs no name: the components hide it from screen readers, which already read the text.

## Icons in the rest of the page

Outside the components, draw the icon with its package and take the size from the tokens. The color is the one of the text around it.

::: code-group

```html [Angular]
<!-- LucideInfo is in the imports of the component -->
<svg lucideInfo class="note__icon" aria-hidden="true"></svg>
```

```tsx [React]
<Info className="note__icon" aria-hidden="true" />
```

```css [CSS]
.note__icon {
  width: var(--ohmyui-icon-size-md);
  height: var(--ohmyui-icon-size-md);
}
```

```dart [Flutter]
const Icon(OhmyuiIcons.info, size: OhmyuiTokens.iconSizeMd);
```

:::

## An icon of your own

A logo, or an icon that Lucide does not have, goes in the same place. Draw it on a square of 24 by 24, with a line 2 thick, and it matches the others.

::: code-group

```ts [Angular]
import type { LucideIconData } from '@lucide/angular';

export const flagIcon: LucideIconData = {
  name: 'flag',
  node: [['path', { d: 'M4 22V4h14l-3 5 3 5H4' }]],
};
```

```tsx [React]
export function FlagIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 22V4h14l-3 5 3 5H4" />
    </svg>
  );
}
```

:::

In Flutter an icon is any widget: an `Icon` with a font of yours, or a drawing with `CustomPaint`. Read its color from `IconTheme.of(context)`, as `Icon` does.

## What ends up in the application

Only the icons that you use. On the web each one is an import of its own, and the bundler leaves out the others. In Flutter a release build removes the others from the font.
