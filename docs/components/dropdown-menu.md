---
description: DropdownMenu and ContextMenu of OhMyUI! for Angular, React and Flutter, with submenus, checks, choices, links and shortcuts.
components: [DropdownMenu, DropdownMenuTrigger, ContextMenu, ContextMenuTrigger]
---

<script setup>
import examples from '../.vitepress/generated/dropdown-menu.json';
</script>

# DropdownMenu

A button that opens a list of actions. Use it for the ones that do not deserve a button each. To choose a value of a form, use a [Select](./select).

<Example :html="examples.basic" open />

::: code-group

```ts [Angular]
import { Component } from '@angular/core';
import { LucidePencil, LucideShare2, LucideTrash } from '@lucide/angular';
import {
  DropdownMenuComponent,
  DropdownMenuTriggerDirective,
  type DropdownMenuItem,
} from '@ohmyopensource/ohmyui-angular';

@Component({
  selector: 'app-note-menu',
  imports: [DropdownMenuComponent, DropdownMenuTriggerDirective],
  template: `
    <button type="button" [ohmyuiMenuTrigger]="menu">Actions</button>
    <ohmyui-dropdown-menu
      #menu
      [items]="items"
      (selected)="run($event.item.id)"
    />
  `,
})
export class NoteMenuComponent {
  readonly items: DropdownMenuItem[] = [
    { id: 'rename', label: 'Rename', icon: LucidePencil.icon, shortcut: 'F2' },
    {
      label: 'Share',
      icon: LucideShare2.icon,
      children: [
        { id: 'email', label: 'By email' },
        { id: 'link', label: 'Copy the link' },
      ],
    },
    { type: 'separator' },
    { id: 'delete', label: 'Delete', icon: LucideTrash.icon, danger: true },
  ];

  run(action?: string): void {
    console.log(action);
  }
}
```

```tsx [React]
<OhmyuiDropdownMenu
  trigger={<OhmyuiButton label="Actions" variant="outline" />}
  items={[
    { id: 'rename', label: 'Rename', icon: <Pencil />, shortcut: 'F2' },
    {
      label: 'Share',
      icon: <Share2 />,
      children: [
        { id: 'email', label: 'By email' },
        { id: 'link', label: 'Copy the link' },
      ],
    },
    { type: 'separator' },
    { id: 'delete', label: 'Delete', icon: <Trash />, danger: true },
  ]}
  onSelected={({ item }) => run(item.id)}
/>
```

```dart [Flutter]
OhmyuiDropdownMenu(
  trigger: (BuildContext context, VoidCallback toggle) =>
      OhmyuiButton(label: 'Actions', variant: .outline, onPressed: toggle),
  items: <OhmyuiMenuEntry>[
    OhmyuiMenuItem(
      label: 'Rename',
      icon: const Icon(OhmyuiIcons.pencil),
      shortcut: 'F2',
      onPressed: rename,
    ),
    OhmyuiMenuItem(
      label: 'Share',
      icon: const Icon(OhmyuiIcons.share2),
      children: <OhmyuiMenuEntry>[
        OhmyuiMenuItem(label: 'By email', onPressed: shareByEmail),
        OhmyuiMenuItem(label: 'Copy the link', onPressed: copyLink),
      ],
    ),
    const OhmyuiMenuSeparator(),
    OhmyuiMenuItem(
      label: 'Delete',
      icon: const Icon(OhmyuiIcons.trash),
      danger: true,
      onPressed: delete,
    ),
  ],
);
```

:::

On the web the menu tells which item was chosen, in Flutter each item has a callback of its own. An item with an `href` is a link, as in a [Link](./link).

A `shortcut` is only a text next to the item: the application handles the key. In Angular the directive that opens the menu goes on a native `button`.

## Checks and choices

A `checkbox` turns something on and off, a `radio` is one of more choices. They keep the menu open, so the user can change more than one. A `label` names the items below it.

<Example :html="examples.checks" open />

::: code-group

```html [Angular]
<button type="button" [ohmyuiMenuTrigger]="view">View</button>
<ohmyui-dropdown-menu
  #view
  [items]="[
    { type: 'label', label: 'Columns' },
    { type: 'checkbox', id: 'grade', label: 'Grade', checked: true },
    { type: 'checkbox', id: 'professor', label: 'Professor' },
    { type: 'separator' },
    { type: 'label', label: 'Order' },
    { type: 'radio', id: 'date', label: 'By date', checked: true },
    { type: 'radio', id: 'name', label: 'By name' },
  ]"
  (selected)="change($event.item.id, $event.checked)"
/>
```

```tsx [React]
<OhmyuiDropdownMenu
  trigger={<OhmyuiButton label="View" variant="outline" />}
  items={[
    { type: 'label', label: 'Columns' },
    { type: 'checkbox', id: 'grade', label: 'Grade', checked: true },
    { type: 'checkbox', id: 'professor', label: 'Professor' },
    { type: 'separator' },
    { type: 'label', label: 'Order' },
    { type: 'radio', id: 'date', label: 'By date', checked: true },
    { type: 'radio', id: 'name', label: 'By name' },
  ]}
  onSelected={({ item, checked }) => change(item.id, checked)}
/>
```

```dart [Flutter]
OhmyuiDropdownMenu(
  trigger: (BuildContext context, VoidCallback toggle) =>
      OhmyuiButton(label: 'View', variant: .outline, onPressed: toggle),
  items: <OhmyuiMenuEntry>[
    const OhmyuiMenuLabel('Columns'),
    OhmyuiMenuCheckbox(
      label: 'Grade',
      checked: showGrade,
      onChanged: (bool checked) => setState(() => showGrade = checked),
    ),
    OhmyuiMenuCheckbox(
      label: 'Professor',
      checked: showProfessor,
      onChanged: (bool checked) => setState(() => showProfessor = checked),
    ),
    const OhmyuiMenuSeparator(),
    const OhmyuiMenuLabel('Order'),
    OhmyuiMenuRadio(
      label: 'By date',
      selected: isByDate,
      onSelected: () => setState(() => isByDate = true),
    ),
    OhmyuiMenuRadio(
      label: 'By name',
      selected: !isByDate,
      onSelected: () => setState(() => isByDate = false),
    ),
  ],
);
```

:::

On the web the menu keeps the state, starting from `checked`. In Flutter the application keeps it.

## The right button

A context menu opens where the user presses the right button, or holds a finger. It takes the same items, and needs a name, because there is no button to give it one. Here it is on the row of a file, which has to take the focus for the keyboard:

::: code-group

```html [Angular]
<div tabindex="0" [ohmyuiContextMenu]="menu" [ohmyuiContextMenuData]="file">
  {{ file.name }}
</div>
<ohmyui-dropdown-menu
  #menu
  ariaLabel="Actions of the file"
  [items]="items"
  (selected)="runOn($event.context, $event.item.id)"
/>
```

```tsx [React]
<OhmyuiContextMenu
  ariaLabel={`Actions of ${file.name}`}
  items={items}
  onSelected={({ item }) => runOn(file, item.id)}
>
  <button type="button">{file.name}</button>
</OhmyuiContextMenu>
```

```dart [Flutter]
OhmyuiContextMenu(
  semanticLabel: 'Actions of ${file.name}',
  items: <OhmyuiMenuEntry>[
    OhmyuiMenuItem(label: 'Rename', onPressed: () => rename(file)),
    OhmyuiMenuItem(
      label: 'Delete',
      danger: true,
      onPressed: () => delete(file),
    ),
  ],
  child: FileRow(file),
);
```

:::

Nobody sees that a context menu is there. Keep the same actions in a place that shows, such as a DropdownMenu in the row. In Angular a button of the row opens the same menu with `ohmyuiMenuTrigger`, and `ohmyuiMenuTriggerData` tells which file it is.

## Keyboard

| Key                 | What it does                                         |
| ------------------- | ---------------------------------------------------- |
| Enter, Space, Down  | On the button, open the menu                         |
| Up, Down, Home, End | Move through the items                               |
| Letters             | Go to the item that starts with them                 |
| Right, Left         | Open and close a submenu                             |
| Enter, Space        | Choose the item; after a check, Space leaves it open |
| Shift + F10, Menu   | Open the context menu of the element with the focus  |
| Escape              | Closes the menu, and gives the focus back            |

## Options

<!--@include: ../.vitepress/generated/dropdown-menu.md-->
