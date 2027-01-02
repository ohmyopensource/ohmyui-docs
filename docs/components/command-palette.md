---
description: CommandPalette of OhMyUI! for Angular, React and Flutter, a search for the pages and the actions of an application, from the keyboard.
components: [CommandPalette, CommandPaletteTrigger]
---

<script setup>
import examples from '../.vitepress/generated/command-palette.json';
</script>

# CommandPalette

A search for everything that the application can do. Ctrl+K, or Cmd+K on a Mac, opens it from any page, so the people who use the application every day stop looking for the buttons.

<Example :html="examples.basic" open />

::: code-group

```ts [Angular]
import { Component } from '@angular/core';
import {
  LucideBookOpen,
  LucideCalendar,
  LucidePalette,
  LucideUpload,
} from '@lucide/angular';
import {
  CommandPaletteComponent,
  CommandPaletteTriggerDirective,
  type CommandPaletteItem,
} from '@ohmyopensource/ohmyui-angular';

@Component({
  selector: 'app-search',
  imports: [CommandPaletteComponent, CommandPaletteTriggerDirective],
  template: `
    <button type="button" [ohmyuiCommandPaletteTrigger]="palette">
      Search
    </button>
    <ohmyui-command-palette
      #palette
      [commands]="commands"
      (selected)="run($event.item.id)"
    />
  `,
})
export class SearchComponent {
  readonly commands: CommandPaletteItem[] = [
    {
      id: 'exams',
      label: 'Exams',
      icon: LucideBookOpen.icon,
      group: 'Pages',
      keywords: ['grades', 'tests'],
    },
    {
      id: 'calendar',
      label: 'Calendar',
      icon: LucideCalendar.icon,
      group: 'Pages',
    },
    {
      id: 'upload',
      label: 'Upload a file',
      icon: LucideUpload.icon,
      group: 'Actions',
      shortcut: 'Ctrl+U',
    },
    {
      label: 'Change theme',
      icon: LucidePalette.icon,
      group: 'Actions',
      placeholder: 'Choose a theme',
      children: [
        { id: 'light', label: 'Light' },
        { id: 'dark', label: 'Dark' },
      ],
    },
  ];

  run(command?: string): void {
    console.log(command);
  }
}
```

```tsx [React]
<OhmyuiCommandPalette
  trigger={<OhmyuiButton label="Search" variant="outline" />}
  commands={[
    {
      id: 'exams',
      label: 'Exams',
      icon: <BookOpen />,
      group: 'Pages',
      keywords: ['grades', 'tests'],
    },
    {
      id: 'calendar',
      label: 'Calendar',
      icon: <CalendarIcon />,
      group: 'Pages',
    },
    {
      id: 'upload',
      label: 'Upload a file',
      icon: <Upload />,
      group: 'Actions',
      shortcut: 'Ctrl+U',
    },
    {
      label: 'Change theme',
      icon: <Palette />,
      group: 'Actions',
      placeholder: 'Choose a theme',
      children: [
        { id: 'light', label: 'Light' },
        { id: 'dark', label: 'Dark' },
      ],
    },
  ]}
  defaultVisible
  onSelected={({ item }) => run(item.id)}
/>
```

```dart [Flutter]
OhmyuiCommandPalette(
  trigger: (BuildContext context, VoidCallback open) =>
      OhmyuiButton(label: 'Search', variant: .outline, onPressed: open),
  commands: <OhmyuiCommand>[
    OhmyuiCommand(
      label: 'Exams',
      icon: const Icon(OhmyuiIcons.bookOpen),
      group: 'Pages',
      keywords: const <String>['grades', 'tests'],
      onPressed: openExams,
    ),
    OhmyuiCommand(
      label: 'Calendar',
      icon: const Icon(OhmyuiIcons.calendar),
      group: 'Pages',
      onPressed: openCalendar,
    ),
    OhmyuiCommand(
      label: 'Upload a file',
      icon: const Icon(OhmyuiIcons.upload),
      group: 'Actions',
      shortcut: 'Ctrl+U',
      onPressed: uploadFile,
    ),
    OhmyuiCommand(
      label: 'Change theme',
      icon: const Icon(OhmyuiIcons.palette),
      group: 'Actions',
      placeholder: 'Choose a theme',
      children: <OhmyuiCommand>[
        OhmyuiCommand(label: 'Light', onPressed: useLightTheme),
        OhmyuiCommand(label: 'Dark', onPressed: useDarkTheme),
      ],
    ),
  ],
);
```

:::

The picture shows it open: in React `defaultVisible` does it, so leave it out. Put one palette in the application, around or next to its pages, and not one in each page.

- **Words**: `keywords` are other words that find a command, such as "grades" for the exams.
- **Pages**: a command with `children` opens a page of its own. Typing "dark" finds its commands from the first page too.
- **Button**: keep a button that opens the palette, for the people who use a finger or do not know the keys.

## The keys in the button

`hotkey` changes the shortcut, and `null` turns it off. To show it in the button, take the keys with their name on the device of the user: "⌘ K" on a Mac, "Ctrl K" elsewhere.

::: code-group

```html [Angular]
<button type="button" [ohmyuiCommandPaletteTrigger]="palette">
  Search <ohmyui-kbd size="xs" [keys]="palette.hotkeyKeys" />
</button>
<ohmyui-command-palette #palette [commands]="commands" />
```

```tsx [React]
import {
  OhmyuiCommandPalette,
  OhmyuiKbd,
  useOhmyuiHotkeyKeys,
  type OhmyuiCommandPaletteItem,
} from '@ohmyopensource/ohmyui-react';

export function Search({ commands }: { commands: OhmyuiCommandPaletteItem[] }) {
  const keys = useOhmyuiHotkeyKeys();
  return (
    <OhmyuiCommandPalette
      commands={commands}
      trigger={
        <button type="button">
          Search <OhmyuiKbd size="xs" keys={keys} />
        </button>
      }
    />
  );
}
```

```dart [Flutter]
OhmyuiCommandPalette(
  commands: commands,
  trigger: (BuildContext context, VoidCallback open) => GestureDetector(
    onTap: open,
    child: OhmyuiKbd(OhmyuiCommandPalette.hotkeyKeys(), size: .xs),
  ),
);
```

:::

## The last ones first

With an empty field the palette shows the `recent` commands before the others. It does not remember them: keep their ids, the last one first, for example in the storage of the browser.

::: code-group

```html [Angular]
<ohmyui-command-palette
  [commands]="commands"
  [recent]="recent"
  (selected)="remember($event.item.id)"
/>
```

```tsx [React]
<OhmyuiCommandPalette
  commands={commands}
  recent={recent}
  onSelected={({ item }) => remember(item.id)}
/>
```

```dart [Flutter]
OhmyuiCommandPalette(
  commands: commands,
  recent: recent,
  onSelected: (OhmyuiCommand command, List<OhmyuiCommand> path) =>
      remember(command.key),
);
```

:::

To search on a server, such as among the students, set `filter` to `none`, listen to the typed text and change the commands, as in a [Combobox](./combobox#options-from-a-server).

## Keyboard

| Key                       | What it does                           |
| ------------------------- | -------------------------------------- |
| Ctrl + K, Cmd + K         | Opens and closes the palette           |
| Up, Down                  | Move through the commands              |
| Enter                     | Chooses the command, or opens its page |
| Backspace, in empty field | Goes back to the page before           |
| Escape                    | Goes back, or closes the palette       |

## Options

<!--@include: ../.vitepress/generated/command-palette.md-->
