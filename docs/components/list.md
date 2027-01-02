---
description: List of OhMyUI! for Angular, React and Flutter, rows with a title, an icon or an avatar, to read, to open or to choose.
components: [List]
---

<script setup>
import examples from '../.vitepress/generated/list.json';
</script>

# List

Rows with a title and a few details, to read, to open or to choose. To compare more values for each row, use a [Table](./table).

<Example :html="examples.basic" layout="full" />

::: code-group

```ts [Angular]
import { Component } from '@angular/core';
import { LucideBookOpen, LucideUsers } from '@lucide/angular';
import { ListComponent, type ListItem } from '@ohmyopensource/ohmyui-angular';

@Component({
  selector: 'app-agenda',
  imports: [ListComponent],
  template: `<ohmyui-list ariaLabel="This week" [items]="items" />`,
})
export class AgendaComponent {
  readonly items: ListItem[] = [
    {
      title: 'Algorithms',
      description: 'Exam in room B, with Anna Ricci',
      meta: '19 Oct',
      icon: LucideBookOpen.icon,
      badge: 'Enrolled',
      badgeVariant: 'success',
    },
    {
      title: 'Study group',
      description: 'Databases, in the library',
      meta: '21 Oct',
      icon: LucideUsers.icon,
    },
  ];
}
```

```tsx [React]
<OhmyuiList
  ariaLabel="This week"
  items={[
    {
      title: 'Algorithms',
      description: 'Exam in room B, with Anna Ricci',
      meta: '19 Oct',
      icon: <BookOpen />,
      badge: 'Enrolled',
      badgeVariant: 'success',
    },
    {
      title: 'Study group',
      description: 'Databases, in the library',
      meta: '21 Oct',
      icon: <Users />,
    },
  ]}
/>
```

```dart [Flutter]
const OhmyuiList(
  semanticLabel: 'This week',
  items: <OhmyuiListItem>[
    OhmyuiListItem(
      title: 'Algorithms',
      description: 'Exam in room B, with Anna Ricci',
      meta: '19 Oct',
      icon: Icon(OhmyuiIcons.bookOpen),
      badge: 'Enrolled',
      badgeVariant: .success,
    ),
    OhmyuiListItem(
      title: 'Study group',
      description: 'Databases, in the library',
      meta: '21 Oct',
      icon: Icon(OhmyuiIcons.users),
    ),
  ],
);
```

:::

An `avatar` takes the place of the icon when the row is a person. For a content of your own there is `itemTemplate` in Angular, `renderItem` in React and the `child` of a row in Flutter.

## Rows to open

A row with an `href` is a link, as in a [Link](./link). `current` is the key of the row of the page where the user is.

<Example :html="examples.links" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-list ariaLabel="Courses" current="databases" [items]="courses" />
```

```tsx [React]
<OhmyuiList
  ariaLabel="Courses"
  current="databases"
  items={[
    { id: 'algorithms', title: 'Algorithms', href: '/courses/algorithms' },
    { id: 'databases', title: 'Databases', href: '/courses/databases' },
    { id: 'statistics', title: 'Statistics', href: '/courses/statistics' },
  ]}
/>
```

```dart [Flutter]
const OhmyuiList(
  semanticLabel: 'Courses',
  current: 'databases',
  items: <OhmyuiListItem>[
    OhmyuiListItem(
      id: 'algorithms',
      title: 'Algorithms',
      href: '/courses/algorithms',
    ),
    OhmyuiListItem(
      id: 'databases',
      title: 'Databases',
      href: '/courses/databases',
    ),
    OhmyuiListItem(
      id: 'statistics',
      title: 'Statistics',
      href: '/courses/statistics',
    ),
  ],
);
```

:::

For a row that does something else, on the web set `clickable` and listen to `clicked`, or `onClicked` in React. In Flutter give the row an `onPressed`.

## Rows to choose

With `selectable` the user chooses a row, and with `multiple` more than one. In Flutter the list becomes one to choose from when it has `onSelectionChanged`.

<Example :html="examples.choice" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-list
  ariaLabel="Topics"
  [items]="topics"
  [selectable]="true"
  [multiple]="true"
  [(selection)]="chosen"
/>
```

```tsx [React]
<OhmyuiList
  ariaLabel="Topics"
  items={[
    { id: 'graphs', title: 'Graphs' },
    { id: 'sorting', title: 'Sorting' },
    { id: 'strings', title: 'Strings' },
  ]}
  selectable
  multiple
  defaultSelection={['graphs', 'sorting']}
  onSelectionChange={setChosen}
/>
```

```dart [Flutter]
OhmyuiList(
  semanticLabel: 'Topics',
  items: const <OhmyuiListItem>[
    OhmyuiListItem(id: 'graphs', title: 'Graphs'),
    OhmyuiListItem(id: 'sorting', title: 'Sorting'),
    OhmyuiListItem(id: 'strings', title: 'Strings'),
  ],
  multiple: true,
  selection: chosen,
  onSelectionChanged: (Set<Object> keys) => setState(() => chosen = keys),
);
```

:::

In a form, a [CheckboxGroup](./checkbox#in-a-group) or a [Select](./select) is often clearer.

## Look

`divided` draws a line between the rows, `plain` nothing, and `cards` a card for each. `framed` puts the whole list in a frame.

While the rows arrive, `loading` shows shimmering ones. Without rows there is a message, which changes as the one of a [Table](./table#loading-and-empty). For a very long list use [VirtualList](./virtual-list).

## Keyboard

Links and buttons are in the Tab order, one by one. A list to choose from is one stop, and inside it:

| Key          | What it does                                    |
| ------------ | ----------------------------------------------- |
| Up, Down     | Move between the rows                           |
| Home, End    | Go to the first or last row                     |
| Letters      | Go to the row that starts with them             |
| Space, Enter | Choose the row, or leave it out with `multiple` |
| Ctrl + A     | Chooses all the rows, or none, with `multiple`  |

## Options

<!--@include: ../.vitepress/generated/list.md-->
