---
description: VirtualList of OhMyUI! for Angular, React and Flutter, a list of thousands of rows that draws only the ones in view.
components: [VirtualList, VirtualItem]
---

<script setup>
import examples from '../.vitepress/generated/virtual-list.json';
</script>

# VirtualList

A list of thousands of rows that draws only the ones in view. Use it when a [List](./list) gets slow, and when rows arrive while the user scrolls.

<Example :html="examples.basic" layout="full" />

::: code-group

```html [Angular]
<ohmyui-virtual-list
  ariaLabel="Students"
  height="240px"
  [items]="students"
  [framed]="true"
>
  <ng-template ohmyuiVirtualItem let-student>
    <div style="padding: 12px 16px">{{ student.name }}</div>
  </ng-template>
</ohmyui-virtual-list>
```

```tsx [React]
<OhmyuiVirtualList
  ariaLabel="Students"
  height="240px"
  items={students}
  framed
  renderItem={(student) => (
    <div style={{ padding: '12px 16px' }}>{student.name}</div>
  )}
/>
```

```dart [Flutter]
OhmyuiVirtualList<Student>(
  semanticLabel: 'Students',
  height: 240,
  items: students,
  itemKey: (Student student) => student.id,
  framed: true,
  itemBuilder: (BuildContext context, Student student, int index) => Padding(
    padding: const EdgeInsets.symmetric(vertical: 12, horizontal: 16),
    child: OhmyuiText(student.name),
  ),
);
```

:::

The rows are yours, and can have different heights: the list measures them as it draws them. `itemSize` is the height to start from, before it has measured any.

Each item needs a key, so that the rows stay in their place when others arrive above them. On the web it is the `id` of the item, and `itemKey` changes it. In Angular import `VirtualItemDirective` too.

## Load more rows

The list tells when the user is near the end, or near the start. While the next rows are loading, `loading` shows it at the bottom.

::: code-group

```html [Angular]
<ohmyui-virtual-list
  ariaLabel="Students"
  [items]="students"
  [loading]="isLoading"
  (endReached)="loadMore()"
>
  <ng-template ohmyuiVirtualItem let-student>{{ student.name }}</ng-template>
</ohmyui-virtual-list>
```

```tsx [React]
<OhmyuiVirtualList
  ariaLabel="Students"
  items={students}
  loading={isLoading}
  renderItem={(student) => student.name}
  onEndReached={loadMore}
/>
```

```dart [Flutter]
OhmyuiVirtualList<Student>(
  semanticLabel: 'Students',
  items: students,
  itemKey: (Student student) => student.id,
  itemBuilder: (BuildContext context, Student student, int index) =>
      OhmyuiText(student.name),
  loading: isLoading,
  onEndReached: loadMore,
);
```

:::

`threshold` is how many rows before the end it calls you, five unless you say something else.

## Start from the end

With `stickToEnd` the list opens on the last row and stays there when new ones arrive, as in a chat. If the user has scrolled up it does not move. Load the older rows when the start is near: the ones in view stay where they are.

## Go to a row

| Angular                   | React                             | Flutter                         |
| ------------------------- | --------------------------------- | ------------------------------- |
| `list.scrollToIndex(120)` | `list.current.scrollToIndex(120)` | `controller.scrollToIndex(120)` |
| `list.scrollToEnd()`      | `list.current.scrollToEnd()`      | `controller.scrollToEnd()`      |

In Angular `list` is the component, `#list` in the template. In React it is a ref that you pass as `handleRef`. In Flutter it is an `OhmyuiVirtualListController`.

## Accessibility

Screen readers know how many rows there are, also when only a few are drawn. What the browser finds with Ctrl + F is only what is drawn: for a long list, add a search of yours.

## Options

<!--@include: ../.vitepress/generated/virtual-list.md-->
