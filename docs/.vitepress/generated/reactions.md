<PlatformTabs>
<template #angular>

**`ReactionsComponent`**, `ohmyui-reactions`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `reactions` | `readonly Reaction[]` | `[]` | The reactions. |
| `options` | `readonly string[]` | `['👍', '❤️', '😂', '😮', '😢', '🙏']` | Emoji offered by the button that adds a reaction. |
| `addable` | `boolean` | `true` | Whether the button that adds a reaction is shown. |
| `readonly` | `boolean` | `false` | Whether the reactions are only shown and cannot be changed. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the reactions of the current user and of the focus. |
| `size` | `sm` `md` `lg` | `md` | Size of the reactions. |
| `ariaLabel` | `string` | `''` | Name of the toolbar; "Reactions" in the current language without it. |

| Output | Type | Description |
| --- | --- | --- |
| `toggled` | `ReactionToggle` | Emitted with the reaction added or removed by the user. |

**`Reaction`**: A reaction with an emoji.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `emoji` | `string` | Required | The emoji. |
| `count` | `number` | Required | Number of people who reacted with it; under 1 it is not shown. |
| `reacted` | `boolean` |  | Whether the current user reacted with it. |
| `label` | `string` |  | Who reacted, shown in a tooltip: "Luca, Anna and you". |

**`ReactionToggle`**: A reaction added or removed by the current user.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `emoji` | `string` | Required | The emoji. |
| `reacted` | `boolean` | Required | Whether the current user now reacts with it. |

</template>
<template #react>

**`OhmyuiReactions`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `reactions` | `readonly OhmyuiReaction[]` | `[]` | The reactions. |
| `options` | `readonly string[]` | `['👍', '❤️', '😂', '😮', '😢', '🙏']` | Emoji offered by the button that adds a reaction. |
| `addable` | `boolean` | `true` | Whether the button that adds a reaction is shown. |
| `readonly` | `boolean` | `false` | Whether the reactions are only shown and cannot be changed. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the reactions of the current user and of the focus. |
| `size` | `sm` `md` `lg` | `md` | Size of the reactions. |
| `ariaLabel` | `string` | `''` | Name of the toolbar; "Reactions" in the current language without it. |
| `ref` | `Ref<HTMLDivElement>` |  | Toolbar, or the group of the reactions with `readonly`. |

| Callback | Type | Description |
| --- | --- | --- |
| `onToggled` | `(toggle: OhmyuiReactionToggle) => void` | Called with the reaction added or removed by the user. |

**`OhmyuiReaction`**: A reaction with an emoji.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `emoji` | `string` | Required | The emoji. |
| `count` | `number` | Required | Number of people who reacted with it; under 1 it is not shown. |
| `reacted` | `boolean` |  | Whether the current user reacted with it. |
| `label` | `string` |  | Who reacted, shown in a tooltip: "Luca, Anna and you". |

**`OhmyuiReactionToggle`**: A reaction added or removed by the current user.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `emoji` | `string` | Required | The emoji. |
| `reacted` | `boolean` | Required | Whether the current user now reacts with it. |

</template>
<template #flutter>

**`OhmyuiReactions`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `reactions` | `List<OhmyuiReaction>` | Required | The reactions, in order. |
| `options` | `List<String>` | `defaultOptions` | Emoji of the button that adds a reaction. When empty, there is no button. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the reactions of the user and of the focus. |
| `size` | `.sm` `.md` `.lg` | `.md` | Size of the reactions. |
| `semanticLabel` | `String` | `''` | Name that screen readers read. When empty, "Reactions" in the language of the application. |

| Callback | Type | Description |
| --- | --- | --- |
| `onToggled` | `void Function(String emoji, bool isReacted)?` | Called with an emoji, and with whether the user now reacts with it. When null, the reactions are only shown. |

**`OhmyuiReaction`**: Reactions of the people with an emoji.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `emoji` | `String` | Required | The emoji. The ones of a list are all different. |
| `count` | `int` | Required | Number of people who reacted with it. Under 1 it does not show. |
| `reacted` | `bool` | `false` | Whether the current user reacted with it. |
| `label` | `String` | `''` | Who reacted, for the tooltip, such as "Luca, Anna and you". |

</template>
</PlatformTabs>
