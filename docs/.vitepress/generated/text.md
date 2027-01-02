<PlatformTabs>
<template #angular>

**`TextComponent`**

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `display` `h1` `h2` `h3` `h4` `h5` `h6` `body-lg` `body` `body-sm` `caption` `label` `overline` `code` `blockquote` | `body` | Step of the typography scale. |
| `color` | `default` `muted` `subtle` `primary` `secondary` `tertiary` `success` `warning` `error` `info` `white` `inherit` | `default` | Text color. |
| `weight` | `normal` `medium` `semibold` `bold` `extrabold` `` | `''` | Font weight. When empty, the weight of the variant is used. |
| `align` | `left` `center` `right` `justify` `` | `''` | Text alignment. When empty, the text inherits it. |
| `italic` | `boolean` | `false` | Whether the text is italic. |
| `underline` | `boolean` | `false` | Whether the text is underlined. |
| `truncate` | `boolean` | `false` | Whether the text stays on one line and ends with an ellipsis. |
| `noWrap` | `boolean` | `false` | Whether the text stays on one line. |
| `gradient` | `boolean` | `false` | Whether the text is filled with a gradient of its color, primary by default. |
| `lineClamp` | `number` | `0` | Maximum number of visible lines, from 1 to 6. 0 shows every line. |
| `extraClass` | `string` | `''` | Extra CSS classes added to the element. |

</template>
<template #react>

**`OhmyuiText`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `h1` `h2` `h3` `h4` `h5` `h6` `p` `span` `small` `label` `strong` `em` `blockquote` `div` | `span` | HTML element of the text. Choose the element that gives the text its meaning, such as `h2` for a section title: the variant changes only the look. |
| `variant` | `display` `h1` `h2` `h3` `h4` `h5` `h6` `body-lg` `body` `body-sm` `caption` `label` `overline` `code` `blockquote` | `body` | Step of the typography scale. |
| `color` | `default` `muted` `subtle` `primary` `secondary` `tertiary` `success` `warning` `error` `info` `white` `inherit` | `default` | Text color. |
| `weight` | `normal` `medium` `semibold` `bold` `extrabold` `` | `''` | Font weight. When empty, the weight of the variant is used. |
| `align` | `left` `center` `right` `justify` `` | `''` | Text alignment. When empty, the text inherits it. |
| `italic` | `boolean` | `false` | Whether the text is italic. |
| `underline` | `boolean` | `false` | Whether the text is underlined. |
| `truncate` | `boolean` | `false` | Whether the text stays on one line and ends with an ellipsis. |
| `noWrap` | `boolean` | `false` | Whether the text stays on one line. |
| `gradient` | `boolean` | `false` | Whether the text is filled with a gradient of its color, primary by default. |
| `lineClamp` | `number` | `0` | Maximum number of visible lines, from 1 to 6. 0 shows every line. |
| `extraClass` | `string` | `''` | Extra CSS classes added to the element. |
| `htmlFor` | `string` |  | Id of the field that a `label` names. |
| `children` | `ReactNode` |  | Content of the text. |
| `ref` | `Ref<HTMLElement>` |  | Element of the text. |

</template>
<template #flutter>

**`OhmyuiText`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `String?` | Required | Text shown, or null when the widget has a `span`. |
| `variant` | `.display` `.h1` `.h2` `.h3` `.h4` `.h5` `.h6` `.bodyLg` `.body` `.bodySm` `.caption` `.label` `.overline` `.code` `.blockquote` | `.body` | Step of the typography scale. |
| `color` | `.muted` `.subtle` `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.white` `.inherit` | `null` | Text color. When null, the color of the variant. |
| `weight` | `FontWeight?` | `null` | Font weight. When null, the weight of the variant. |
| `align` | `TextAlign?` | `null` | Alignment in the width of the container. When null, the text takes the width of its content. |
| `italic` | `bool` | `false` | Whether the text is italic. |
| `underline` | `bool` | `false` | Whether the text is underlined. |
| `truncate` | `bool` | `false` | Whether the text stays on one line and ends with an ellipsis. |
| `noWrap` | `bool` | `false` | Whether the text stays on one line. |
| `gradient` | `bool` | `false` | Whether the text is filled with a gradient of its color, primary by default. |
| `maxLines` | `int?` | `null` | Maximum number of visible lines. When null, every line is visible. |
| `headingLevel` | `int?` | `null` | Level of the heading, from 1 to 6, or 0 for a text that is not a heading. When null, the one of the variant. |

</template>
</PlatformTabs>
