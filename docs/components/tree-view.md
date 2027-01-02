---
description: TreeView of OhMyUI! for Angular, React and Flutter, things inside other things, to open, to choose and to load a level at a time.
components: [TreeView]
---

<script setup>
import examples from '../.vitepress/generated/tree-view.json';
</script>

# TreeView

Things inside other things, such as the folders of a project, that the user opens one level at a time.

<Example :html="examples.basic" layout="stack" />

::: code-group

```ts [Angular]
import { Component } from '@angular/core';
import { LucideFile, LucideFolder } from '@lucide/angular';
import {
  TreeViewComponent,
  type TreeNode,
} from '@ohmyopensource/ohmyui-angular';

@Component({
  selector: 'app-documents',
  imports: [TreeViewComponent],
  template: `
    <ohmyui-tree-view
      label="Documents"
      [nodes]="nodes"
      [(expanded)]="expanded"
      (activated)="open($event)"
    />
  `,
})
export class DocumentsComponent {
  expanded: readonly string[] = ['algorithms'];
  readonly nodes: TreeNode[] = [
    {
      id: 'algorithms',
      label: 'Algorithms',
      icon: LucideFolder.icon,
      children: [
        { id: 'notes', label: 'Notes.pdf', icon: LucideFile.icon },
        { id: 'exercises', label: 'Exercises.pdf', icon: LucideFile.icon },
      ],
    },
    {
      id: 'databases',
      label: 'Databases',
      icon: LucideFolder.icon,
      children: [
        { id: 'project', label: 'Project.zip', icon: LucideFile.icon },
      ],
    },
  ];

  open(node: TreeNode): void {
    console.log(node.id);
  }
}
```

```tsx [React]
<OhmyuiTreeView
  label="Documents"
  nodes={[
    {
      id: 'algorithms',
      label: 'Algorithms',
      icon: <Folder />,
      children: [
        { id: 'notes', label: 'Notes.pdf', icon: <File /> },
        { id: 'exercises', label: 'Exercises.pdf', icon: <File /> },
      ],
    },
    {
      id: 'databases',
      label: 'Databases',
      icon: <Folder />,
      children: [{ id: 'project', label: 'Project.zip', icon: <File /> }],
    },
  ]}
  defaultExpanded={['algorithms']}
  onActivated={(node) => open(node.id)}
/>
```

```dart [Flutter]
OhmyuiTreeView(
  semanticLabel: 'Documents',
  nodes: const <OhmyuiTreeNode>[
    OhmyuiTreeNode(
      id: 'algorithms',
      label: 'Algorithms',
      icon: Icon(OhmyuiIcons.folder),
      children: <OhmyuiTreeNode>[
        OhmyuiTreeNode(
          id: 'notes',
          label: 'Notes.pdf',
          icon: Icon(OhmyuiIcons.file),
        ),
        OhmyuiTreeNode(
          id: 'exercises',
          label: 'Exercises.pdf',
          icon: Icon(OhmyuiIcons.file),
        ),
      ],
    ),
    OhmyuiTreeNode(
      id: 'databases',
      label: 'Databases',
      icon: Icon(OhmyuiIcons.folder),
      children: <OhmyuiTreeNode>[
        OhmyuiTreeNode(
          id: 'project',
          label: 'Project.zip',
          icon: Icon(OhmyuiIcons.file),
        ),
      ],
    ),
  ],
  expanded: expanded,
  onExpandedChanged: (Set<Object> ids) => setState(() => expanded = ids),
  onActivated: (OhmyuiTreeNode node) => open(node.id),
);
```

:::

Each `id` is different in the whole tree. `openIcon` is another icon for a node that is open, and `description` a short text at the end of its row, such as a size.

## Choose nodes

On the web `selection` is how many nodes the user can choose, `single` or `multiple`, and `selected` the chosen ones. In Flutter the chosen ones are `selection`, and `multiple` allows more than one.

<Example :html="examples.choice" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-tree-view
  label="Permissions"
  selection="multiple"
  [nodes]="permissions"
  [(expanded)]="expanded"
  [(selected)]="selected"
/>
```

```tsx [React]
<OhmyuiTreeView
  label="Permissions"
  selection="multiple"
  nodes={[
    {
      id: 'courses',
      label: 'Courses',
      children: [
        { id: 'read', label: 'Read the notes' },
        { id: 'write', label: 'Upload the notes' },
      ],
    },
    { id: 'calendar', label: 'Calendar' },
  ]}
  defaultExpanded={['courses']}
  defaultSelected={['read']}
  onSelectedChange={setSelected}
/>
```

```dart [Flutter]
OhmyuiTreeView(
  semanticLabel: 'Permissions',
  multiple: true,
  nodes: permissions,
  expanded: expanded,
  onExpandedChanged: (Set<Object> ids) => setState(() => expanded = ids),
  selection: selected,
  onSelectionChanged: (Set<Object> ids) => setState(() => selected = ids),
);
```

:::

With `multiple` each node has a checkbox. The one of a node checks everything inside it, and shows a line when only a part is checked.

## Load a level when it opens

For a big tree, leave the children out and set `hasChildren`. When the user opens the node the tree calls `loadChildren`, or `onLoadChildren` in React and in Flutter, and shows a spinner until the node has its `children`.

## Keyboard

The tree is one stop in the Tab order.

| Key       | What it does                                   |
| --------- | ---------------------------------------------- |
| Up, Down  | Move between the nodes that are shown          |
| Right     | Opens a node, or goes to its first child       |
| Left      | Closes a node, or goes to its parent           |
| Home, End | Go to the first or last node                   |
| Letters   | Go to the next node that starts with them      |
| \*        | Opens all the nodes of the same level          |
| Enter     | Activates the node                             |
| Space     | Chooses the node, or checks it with `multiple` |

## Options

<!--@include: ../.vitepress/generated/tree-view.md-->
