<PlatformTabs>
<template #angular>

**`RatingComponent`**, `ohmyui-rating`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number \| null \| undefined` | `null` | The rating, or `null` without a rating. |
| `max` | `number` | `5` | Number of icons, which is the highest rating. |
| `allowHalf` | `boolean` | `false` | Whether the first half of each icon is a value, as 3.5. |
| `icon` | `LucideIconData \| null` | `null` | Icon of the rating; a star when not set. |
| `labels` | `string[]` | `[]` | Texts of the values, from the first icon to the last ("Poor" to "Excellent"), shown next to the icons and read by screen readers with the value. A half value takes the text of its icon. |
| `showValue` | `boolean` | `false` | Whether the value is shown as a number next to the icons. |
| `clearable` | `boolean` | `true` | Whether a click on the chosen value, or Space, clears the rating. |
| `readonly` | `boolean` | `false` | Whether the rating is only shown, as an image, and cannot change. |
| `label` | `string` | `''` | Label above the icons. |
| `ariaLabel` | `string` | `''` | Accessible name of the rating when it has no label. |
| `hint` | `string` | `''` | Help text below the icons. |
| `errorMessage` | `string` | `''` | Error message below the icons; it sets the error state. |
| `successMessage` | `string` | `''` | Success message below the icons; it sets the success state. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `warning` | Color of the filled icons. |
| `size` | `xs` `sm` `md` `lg` `xl` | `md` | Size of the icons. |
| `required` | `boolean` | `false` | Whether a rating is required; it adds a mark to the label. |
| `disabled` | `boolean` | `false` | Whether the rating cannot change. |
| `name` | `string` | `''` | `name` of the native inputs. A unique name when empty. |

| Output | Type | Description |
| --- | --- | --- |
| `valueChange` | `number \| null` | Emits the rating when the user changes it; `null` when cleared. |

</template>
<template #react>

**`OhmyuiRating`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number \| null` |  | The rating, or `null` without a rating, set by the application together with `onValueChange`. Leave it out to let the rating keep its value. |
| `defaultValue` | `number \| null` | `null` | Rating at the start when `value` is left out. The reset of the form brings the rating back to it. |
| `max` | `number` | `5` | Number of icons, which is the highest rating. |
| `allowHalf` | `boolean` | `false` | Whether the first half of each icon is a value, as 3.5. |
| `icon` | `ReactNode` |  | Icon of the rating, such as `<Heart />`; a star when left out. |
| `labels` | `string[]` | `[]` | Texts of the values, from the first icon to the last ("Poor" to "Excellent"), shown next to the icons and read by screen readers with the value. A half value takes the text of its icon. |
| `showValue` | `boolean` | `false` | Whether the value is shown as a number next to the icons. |
| `clearable` | `boolean` | `true` | Whether a click on the chosen value, or Space, clears the rating. |
| `readonly` | `boolean` | `false` | Whether the rating is only shown, as an image, and cannot change. |
| `label` | `string` | `''` | Label above the icons. |
| `ariaLabel` | `string` | `''` | Accessible name of the rating when it has no label. |
| `hint` | `string` | `''` | Help text below the icons. |
| `errorMessage` | `string` | `''` | Error message below the icons; it sets the error state. |
| `successMessage` | `string` | `''` | Success message below the icons; it sets the success state. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `warning` | Color of the filled icons. |
| `size` | `xs` `sm` `md` `lg` `xl` | `md` | Size of the icons. |
| `required` | `boolean` | `false` | Whether a rating is required; it adds a mark to the label. |
| `disabled` | `boolean` | `false` | Whether the rating cannot change. |
| `name` | `string` | `''` | `name` of the native inputs, the key of the rating in the form data. A unique name when empty. |
| `ref` | `Ref<HTMLFieldSetElement>` |  | Native fieldset; a read-only rating has none. |

| Callback | Type | Description |
| --- | --- | --- |
| `onValueChange` | `(value: number \| null) => void` | Called with the rating when the user changes it; `null` when cleared. |

</template>
<template #flutter>

**`OhmyuiRating`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `double?` | Required | The rating, or null without one. |
| `max` | `int` | `5` | Number of icons, which is the highest rating. |
| `allowHalf` | `bool` | `false` | Whether the first half of each icon is a value, such as 3.5. |
| `icon` | `Widget?` | `null` | Icon of the rating, usually an `Icon`. The rating gives it its size and its color. When null, a star. |
| `filledIcon` | `Widget?` | `null` | Icon of the filled part. When null, the `icon` with the color of the rating. |
| `labels` | `List<String>` | `<String>[]` | Texts of the values, one for each icon, such as from "Poor" to "Excellent". The one of the current value is next to the icons. |
| `showValue` | `bool` | `false` | Whether the value is also a number next to the icons. |
| `clearable` | `bool` | `true` | Whether pressing the chosen value clears the rating. |
| `label` | `String` | `''` | Text above the icons. |
| `semanticLabel` | `String` | `''` | Name that screen readers read without a `label`. When empty, "Rating" in the language of the application. |
| `hint` | `String` | `''` | Help text below the icons. An error or success message replaces it. |
| `errorMessage` | `String` | `''` | Error message below the icons. When set, the rating is in the error state. |
| `successMessage` | `String` | `''` | Success message below the icons. When set without an error message, the rating is in the success state. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.warning` | Color of the filled icons. |
| `size` | `.xs` `.sm` `.md` `.lg` `.xl` | `.md` | Size of the icons. |
| `required` | `bool` | `false` | Whether a rating is required. |
| `disabled` | `bool` | `false` | Whether the rating is disabled. It is also disabled when its group is, or without `onChanged`. |

| Callback | Type | Description |
| --- | --- | --- |
| `onChanged` | `ValueChanged<double?>?` | Called with the rating when the user changes it, or with null when the user clears it. |

</template>
</PlatformTabs>
