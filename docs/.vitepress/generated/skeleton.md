<PlatformTabs>
<template #angular>

**`SkeletonComponent`**, `ohmyui-skeleton`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `text` `circle` `rect` `button` `badge` | `text` | Shape of the placeholders. |
| `animation` | `shimmer` `pulse` `wave` `spinner` `none` | `shimmer` | Animation of the placeholders, or a spinner in their place. |
| `size` | `sm` `md` `lg` `full` | `md` | Size of the placeholders when `width` and `height` are not set. |
| `width` | `number \| string` | `''` | Width: pixels or a CSS length. Empty for the width of the size. |
| `height` | `number \| string` | `''` | Height: pixels or a CSS length. Empty for the height of the size. |
| `rounded` | `none` `sm` `md` `lg` `full` | `md` | Corner radius. Circles stay round. |
| `count` | `number` | `1` | Number of placeholders, such as the lines of a paragraph. |
| `gap` | `string` | `''` | Space between the placeholders: a CSS length. Empty for the default. |
| `lastLineWidth` | `string` | `70%` | Width of the last line of a text with more than one line. |
| `inline` | `boolean` | `false` | Whether the placeholders are in a row instead of a column. |
| `ariaLabel` | `string` | `''` | Loading message for screen readers, in place of the default one. |

**`SkeletonCardComponent`**, `ohmyui-skeleton-card`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `withIcon` | `boolean` | `true` | Whether the placeholder has an icon tile above the lines. |
| `padding` | `none` `sm` `md` `lg` | `md` | Inner padding. |
| `shadow` | `none` `sm` `md` `lg` | `md` | Elevation. |
| `bordered` | `boolean` | `true` | Whether the card has a border. |
| `ariaLabel` | `string` | `''` | Loading message for screen readers, in place of the default one. |

**`SkeletonListItemComponent`**, `ohmyui-skeleton-list-item`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `avatarSize` | `sm` `md` `lg` | `md` | Size of the avatar circle. |
| `ariaLabel` | `string` | `''` | Loading message for screen readers, in place of the default one. |

**`SkeletonStatComponent`**, `ohmyui-skeleton-stat`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `padding` | `none` `sm` `md` `lg` | `md` | Inner padding. |
| `shadow` | `none` `sm` `md` `lg` | `md` | Elevation. |
| `bordered` | `boolean` | `true` | Whether the card has a border. |
| `ariaLabel` | `string` | `''` | Loading message for screen readers, in place of the default one. |

**`SkeletonIfDirective`**, `[ohmyuiSkeleton]`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `ohmyuiSkeleton` | `boolean` | `true` | Whether the content is loading: true shows the skeleton. |
| `ohmyuiSkeletonSkeleton` | `TemplateRef<unknown> \| null` | `null` | Template shown while loading, in place of three lines of text. |

</template>
<template #react>

**`OhmyuiSkeleton`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `text` `circle` `rect` `button` `badge` | `text` | Shape of the placeholders. |
| `animation` | `shimmer` `pulse` `wave` `spinner` `none` | `shimmer` | Animation of the placeholders, or a spinner in their place. |
| `size` | `sm` `md` `lg` `full` | `md` | Size of the placeholders when `width` and `height` are not set. |
| `width` | `number \| string` | `''` | Width: pixels or a CSS length. Empty for the width of the size. |
| `height` | `number \| string` | `''` | Height: pixels or a CSS length. Empty for the height of the size. |
| `rounded` | `none` `sm` `md` `lg` `full` | `md` | Corner radius. Circles stay round. |
| `count` | `number` | `1` | Number of placeholders, such as the lines of a paragraph. |
| `gap` | `string` | `''` | Space between the placeholders: a CSS length. Empty for the default. |
| `lastLineWidth` | `string` | `70%` | Width of the last line of a text with more than one line. |
| `inline` | `boolean` | `false` | Whether the placeholders are in a row instead of a column. |
| `ariaLabel` | `string` | `''` | Loading message for screen readers, in place of the default one. |
| `ariaHidden` | `boolean` | `false` | Whether screen readers skip the skeleton, because it is a part of a bigger placeholder that has the loading message. |
| `ref` | `Ref<HTMLDivElement>` |  | Group of the placeholders inside the host element. |

**`OhmyuiSkeletonCard`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `withIcon` | `boolean` | `true` | Whether the placeholder has an icon tile above the lines. |
| `ariaLabel` | `string` | `''` | Loading message for screen readers, in place of the default one. |
| `padding` | `none` `sm` `md` `lg` |  | Inner padding. |
| `shadow` | `none` `sm` `md` `lg` |  | Elevation. |
| `bordered` | `boolean` |  | Whether the card has a border. |
| `ref` | `Ref<HTMLElement>` |  | Card element inside the host element. |

**`OhmyuiSkeletonListItem`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `avatarSize` | `sm` `md` `lg` | `md` | Size of the avatar circle. |
| `ariaLabel` | `string` | `''` | Loading message for screen readers, in place of the default one. |
| `ref` | `Ref<HTMLDivElement>` |  | Row inside the host element. |

**`OhmyuiSkeletonStat`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `ariaLabel` | `string` | `''` | Loading message for screen readers, in place of the default one. |
| `padding` | `none` `sm` `md` `lg` |  | Inner padding. |
| `shadow` | `none` `sm` `md` `lg` |  | Elevation. |
| `bordered` | `boolean` |  | Whether the card has a border. |
| `ref` | `Ref<HTMLElement>` |  | Card element inside the host element. |

</template>
<template #flutter>

**`OhmyuiSkeleton`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `.text` `.circle` `.rect` `.button` `.badge` | `.text` | Shape of the placeholders. |
| `animation` | `.shimmer` `.pulse` `.wave` `.spinner` `.none` | `.shimmer` | Animation of the placeholders, or a spinner in their place. |
| `size` | `.sm` `.md` `.lg` `.full` | `.md` | Size of the placeholders, where `width` and `height` do not set it. |
| `width` | `double?` | `null` | Width in pixels. When null, the one of the `size`. |
| `widthFactor` | `double?` | `null` | Width as a part of the one of the container, from 0 to 1. |
| `height` | `double?` | `null` | Height in pixels. When null, the one of the `size`. |
| `rounded` | `.none` `.sm` `.md` `.lg` `.full` | `.md` | Corner radius. Circles stay round. |
| `count` | `int` | `1` | Number of placeholders, such as the lines of a paragraph. |
| `gap` | `double` | `.spacing2_5` | Space between the placeholders. |
| `lastLineFactor` | `double` | `0.7` | Width of the last line of a text with more lines, as a part of the one of the container. |
| `inline` | `bool` | `false` | Whether the placeholders are in a row instead of a column. |
| `semanticLabel` | `String` | `''` | Loading message that screen readers read. When empty, the one of the language. |

**`OhmyuiSkeletonCard`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `withIcon` | `bool` | `true` | Whether there is an icon above the lines. |
| `padding` | `.none` `.sm` `.md` `.lg` | `.md` | Space around the content. |
| `shadow` | `.none` `.sm` `.md` `.lg` | `.md` | Shadow of the card. |
| `bordered` | `bool` | `true` | Whether the card has a border. |
| `semanticLabel` | `String` | `''` | Loading message that screen readers read. When empty, the one of the language. |

**`OhmyuiSkeletonListItem`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `avatarSize` | `.sm` `.md` `.lg` | `.md` | Size of the avatar. |
| `semanticLabel` | `String` | `''` | Loading message that screen readers read. When empty, the one of the language. |

**`OhmyuiSkeletonStat`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `padding` | `.none` `.sm` `.md` `.lg` | `.md` | Space around the content. |
| `shadow` | `.none` `.sm` `.md` `.lg` | `.md` | Shadow of the card. |
| `bordered` | `bool` | `true` | Whether the card has a border. |
| `semanticLabel` | `String` | `''` | Loading message that screen readers read. When empty, the one of the language. |

</template>
</PlatformTabs>
