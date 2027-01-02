---
description: SpeedDial of OhMyUI! for Angular, React and Flutter, a floating button that opens a few related actions in four directions.
components: [SpeedDial]
---

<script setup>
import examples from '../.vitepress/generated/speed-dial.json';
</script>

# SpeedDial

A floating button that opens a few related actions, such as the ways to create something. Three to six actions work best. For a single one use a [Fab](./fab).

<Example :html="examples.basic" style="padding-top: 200px" />

::: code-group

```ts [Angular]
import { Component } from '@angular/core';
import { LucideCamera, LucidePencil, LucideUpload } from '@lucide/angular';
import {
  SpeedDialComponent,
  type SpeedDialAction,
} from '@ohmyopensource/ohmyui-angular';

@Component({
  selector: 'app-create',
  imports: [SpeedDialComponent],
  template: `
    <ohmyui-speed-dial
      label="Create"
      [actions]="actions"
      (selected)="create($event)"
    />
  `,
})
export class CreateComponent {
  readonly actions: SpeedDialAction[] = [
    { id: 'note', label: 'Note', icon: LucidePencil.icon },
    { id: 'photo', label: 'Photo', icon: LucideCamera.icon },
    { id: 'file', label: 'File', icon: LucideUpload.icon },
  ];

  create(action: SpeedDialAction): void {
    console.log(action.id);
  }
}
```

```tsx [React]
<OhmyuiSpeedDial
  label="Create"
  actions={[
    { id: 'note', label: 'Note', icon: <Pencil /> },
    { id: 'photo', label: 'Photo', icon: <Camera /> },
    { id: 'file', label: 'File', icon: <Upload /> },
  ]}
  defaultExpanded
  onSelected={(action) => create(action.id)}
/>
```

```dart [Flutter]
OhmyuiSpeedDial(
  semanticLabel: 'Create',
  actions: <OhmyuiSpeedDialAction>[
    OhmyuiSpeedDialAction(
      label: 'Note',
      icon: const Icon(OhmyuiIcons.pencil),
      onPressed: createNote,
    ),
    OhmyuiSpeedDialAction(
      label: 'Photo',
      icon: const Icon(OhmyuiIcons.camera),
      onPressed: takePhoto,
    ),
    OhmyuiSpeedDialAction(
      label: 'File',
      icon: const Icon(OhmyuiIcons.upload),
      onPressed: uploadFile,
    ),
  ],
);
```

:::

The picture shows it open: in React `defaultExpanded` does it. On the web the speed dial tells which action was chosen, in Flutter each action has a callback of its own. In both cases it closes by itself.

## Directions

The actions open `up`, `down`, or toward the `start` or the `end` of the line. Up and down they have their labels beside them. In the other directions there is no room, and a label shows above its action with the mouse and with the keyboard.

<Example :html="examples.directions" style="padding-left: 180px" />

::: code-group

```html [Angular]
<ohmyui-speed-dial label="Create" direction="start" [actions]="actions" />
```

```tsx [React]
<OhmyuiSpeedDial
  label="Create"
  direction="start"
  actions={[
    { label: 'Note', icon: <Pencil /> },
    { label: 'Photo', icon: <Camera /> },
    { label: 'File', icon: <Upload /> },
  ]}
  defaultExpanded
/>
```

```dart [Flutter]
OhmyuiSpeedDial(
  semanticLabel: 'Create',
  direction: .start,
  actions: actions,
);
```

:::

`placement` keeps it in a corner of the page, as in a [Fab](./fab#in-a-corner-of-the-page).

## Keyboard

The button follows the [menu button](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/) pattern:

| Key                                        | What it does                                   |
| ------------------------------------------ | ---------------------------------------------- |
| Enter, Space                               | Opens the actions, or chooses one              |
| The arrow that points away from the button | Opens the actions, or moves to the next one    |
| The opposite arrow                         | Goes back, up to the button                    |
| Home, End                                  | Moves to the first action, or to the last      |
| Escape                                     | Closes, and gives the focus back to the button |

## Options

<!--@include: ../.vitepress/generated/speed-dial.md-->
