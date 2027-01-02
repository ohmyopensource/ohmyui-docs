<PlatformTabs>
<template #angular>

**`TreeViewComponent`**, `ohmyui-tree-view`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `nodes` | `readonly TreeNode[]` | `[]` | Nodes at the top of the tree. |
| `label` | `string` | `''` | Name of the tree for screen readers. |
| `expanded` | `readonly string[]` | `[]` | Keys of the open nodes. |
| `selection` | `none` `single` `multiple` | `none` | How many nodes can be chosen. |
| `selected` | `readonly string[]` | `[]` | Keys of the chosen nodes. |
| `expandOnClick` | `boolean` | `true` | Whether a click on a node with children opens or closes it. |
| `guides` | `boolean` | `true` | Whether lines join the nodes of each level. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the chosen nodes, of the checkboxes and of the focus. |
| `size` | `sm` `md` `lg` | `md` | Height of the rows and size of the text. |

| Output | Type | Description |
| --- | --- | --- |
| `expandedChange` | `string[]` | Emitted with the keys of the open nodes. |
| `selectedChange` | `string[]` | Emitted with the keys of the chosen nodes. |
| `activated` | `TreeNode` | Emitted with a node clicked or activated with Enter. |
| `loadChildren` | `TreeNode` | Emitted with a node opened whose children are not given yet. |

**`TreeNode`**: A node of the tree.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | Required | Key of the node, unique in the tree. |
| `label` | `string` | Required | Text of the node. |
| `description` | `string` |  | Short text at the end of the row, as a size or a count. |
| `icon` | `LucideIconData \| null` |  | Icon before the text. |
| `openIcon` | `LucideIconData \| null` |  | Icon before the text while the node is open; `icon` without it. |
| `children` | `readonly TreeNode[]` |  | Children of the node; `undefined` with `hasChildren` loads them. |
| `hasChildren` | `boolean` |  | Whether the node has children not given yet: opening it emits `loadChildren` and shows a spinner until `children` is set. |
| `disabled` | `boolean` |  | Whether the node cannot be chosen nor activated; it keeps the focus. |

</template>
<template #react>

**`OhmyuiTreeView`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nodes` | `readonly OhmyuiTreeNode[]` | `[]` | Nodes at the top of the tree. |
| `label` | `string` | `''` | Name of the tree for screen readers. |
| `expanded` | `readonly string[]` |  | Keys of the open nodes, set by the application together with `onExpandedChange`. Leave it out to let the tree keep them. |
| `defaultExpanded` | `readonly string[]` | `[]` | Keys of the nodes open at the start when `expanded` is left out. |
| `selection` | `none` `single` `multiple` | `none` | How many nodes can be chosen. |
| `selected` | `readonly string[]` |  | Keys of the chosen nodes, set by the application together with `onSelectedChange`. Leave it out to let the tree keep them. |
| `defaultSelected` | `readonly string[]` | `[]` | Keys of the nodes chosen at the start when `selected` is left out. |
| `expandOnClick` | `boolean` | `true` | Whether a click on a node with children opens or closes it. |
| `guides` | `boolean` | `true` | Whether lines join the nodes of each level. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the chosen nodes, of the checkboxes and of the focus. |
| `size` | `sm` `md` `lg` | `md` | Height of the rows and size of the text. |
| `ref` | `Ref<HTMLUListElement>` |  | List of the nodes, there when the tree is not empty. |

| Callback | Type | Description |
| --- | --- | --- |
| `onExpandedChange` | `(keys: string[]) => void` | Called with the keys of the open nodes. |
| `onSelectedChange` | `(keys: string[]) => void` | Called with the keys of the chosen nodes. |
| `onActivated` | `(node: OhmyuiTreeNode) => void` | Called with a node clicked or activated with Enter. |
| `onLoadChildren` | `(node: OhmyuiTreeNode) => void` | Called with a node opened whose children are not given yet. |

**`OhmyuiTreeNode`**: A node of the tree.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | Required | Key of the node, unique in the tree. |
| `label` | `string` | Required | Text of the node. |
| `description` | `string` |  | Short text at the end of the row, as a size or a count. |
| `icon` | `ReactNode` |  | Icon before the text, such as `<Folder />` from lucide-react. |
| `openIcon` | `ReactNode` |  | Icon before the text while the node is open; `icon` without it. |
| `children` | `readonly OhmyuiTreeNode[]` |  | Children of the node; `undefined` with `hasChildren` loads them. |
| `hasChildren` | `boolean` |  | Whether the node has children not given yet: opening it calls `onLoadChildren` and shows a spinner until `children` is set. |
| `disabled` | `boolean` |  | Whether the node cannot be chosen nor activated; it keeps the focus. |

</template>
<template #flutter>

**`OhmyuiTreeView`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `nodes` | `List<OhmyuiTreeNode>` | Required | Nodes at the top, in order. |
| `expanded` | `Set<Object>` | `<Object>{}` | Keys of the open nodes. |
| `selection` | `Set<Object>` | `<Object>{}` | Keys of the chosen or checked nodes. |
| `multiple` | `bool` | `false` | Whether the user can choose more than one node, with checkboxes. |
| `expandOnPress` | `bool` | `true` | Whether a tap on a row opens it too. Otherwise, and with `multiple`, only its arrow does. |
| `guides` | `bool` | `true` | Whether lines join the nodes with the same parent. |
| `empty` | `Widget?` | `null` | Widget in place of the tree when there are no nodes. When null, a message in the language of the application. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the chosen nodes, of the checkboxes, of the icons and of the focus. |
| `size` | `.sm` `.md` `.lg` | `.md` | Size of the rows, of the texts and of the icons. |
| `semanticLabel` | `String` | `''` | Name of the tree that screen readers read. |

| Callback | Type | Description |
| --- | --- | --- |
| `onExpandedChanged` | `ValueChanged<Set<Object>>?` | Called with the keys of the open nodes when the user opens or closes some. When null, the nodes stay as they are. |
| `onSelectionChanged` | `ValueChanged<Set<Object>>?` | Called with the keys of the chosen nodes when the user changes them. When null, the nodes are not to choose. |
| `onActivated` | `ValueChanged<OhmyuiTreeNode>?` | Called when the user presses a node or Enter on it, such as to open a file. |
| `onLoadChildren` | `ValueChanged<OhmyuiTreeNode>?` | Called when a node with `OhmyuiTreeNode.hasChildren` opens and its children are not there. The node shows a spinner until they are given. |

**`OhmyuiTreeNode`**: Node of an `OhmyuiTreeView`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `Object` | Required | Key of the node, different for each one of the tree. |
| `label` | `String` | Required | Text of the node. |
| `description` | `String` | `''` | Short text at the end of the row, such as the size of a file. |
| `icon` | `Widget?` | `null` | Icon before the text, usually an `Icon`. |
| `openIcon` | `Widget?` | `null` | Icon while the node is open. When null, the `icon`. |
| `children` | `List<OhmyuiTreeNode>?` | `null` | Nodes inside this one. |
| `hasChildren` | `bool` | `false` | Whether the node has `children` that the application does not have yet: it can load them when the node opens. |
| `disabled` | `bool` | `false` | Whether the node cannot be chosen. |

</template>
</PlatformTabs>
