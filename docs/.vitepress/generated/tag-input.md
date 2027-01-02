<PlatformTabs>
<template #angular>

**`TagInputComponent`**, `ohmyui-tag-input`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string[] \| null \| undefined` |  | Tags, in the order they were added. |
| `suggestions` | `string[] \| null \| undefined` | `null` | Suggestions shown in a list while the user types. Null for a field without a list; an empty array for suggestions that come later, for example from a server through `searchChange`. |
| `label` | `string` | `''` | Label above the field. |
| `ariaLabel` | `string` | `''` | Accessible name of the field when it has no label. |
| `placeholder` | `string` | `''` | Text of the empty field, shown while there are no tags. |
| `hint` | `string` | `''` | Help text below the field. |
| `errorMessage` | `string` | `''` | Error message below the field; it sets the error state. |
| `successMessage` | `string` | `''` | Success message below the field; it sets the success state. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` | `primary` | Color of the focused field and of the focused tag. |
| `appearance` | `outline` `filled` `ghost` | `outline` | Look of the field. |
| `size` | `xs` `sm` `md` `lg` `xl` | `md` | Size of the field and of the tags. |
| `separators` | `string[]` | `[',']` | Keys that add the typed text as a tag, besides Enter. |
| `maxTags` | `number` | `0` | Maximum number of tags, with a counter below the field; 0 for none. |
| `allowDuplicates` | `boolean` | `false` | Whether the same tag can be added twice, compared without case. |
| `allowCustom` | `boolean` | `true` | Whether any text can be a tag, or only the suggestions. |
| `addOnBlur` | `boolean` | `true` | Whether the typed text becomes a tag when the field loses the focus. |
| `clearable` | `boolean` | `false` | Whether a button removes all the tags. |
| `disabled` | `boolean` | `false` | Whether the tag input is disabled. |
| `required` | `boolean` | `false` | Whether a tag is required; it adds a mark to the label. |
| `loading` | `boolean` | `false` | Whether the suggestions are loading. |
| `debounce` | `number` | `300` | Pause in milliseconds after the last key before `searchChange`. |
| `maxHeight` | `number` | `280` | Maximum height of the list of suggestions in pixels. |
| `tagInputId` | `string` |  | Id of the field, for the label and the messages. |

| Output | Type | Description |
| --- | --- | --- |
| `valueChange` | `string[]` | Emits the tags when the user changes them. |
| `added` | `string` | Emits a tag that the user added. |
| `removed` | `string` | Emits a tag that the user removed. |
| `searchChange` | `string` | Emits the typed text after a pause, to load the suggestions from a server. |

</template>
<template #react>

**`OhmyuiTagInput`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string[]` |  | Tags, in the order they were added, set by the application together with `onValueChange`. Leave them out to let the field keep its tags. |
| `defaultValue` | `string[]` | `[]` | Tags at the start when `value` is left out. The reset of the form brings the field back to them. |
| `suggestions` | `string[] \| null` | `null` | Suggestions shown in a list while the user types. Leave them out for a field without a list; an empty array is for suggestions that come later, for example from a server through `onSearchChange`. |
| `label` | `string` | `''` | Label above the field. |
| `ariaLabel` | `string` | `''` | Accessible name of the field when it has no label. |
| `placeholder` | `string` | `''` | Text of the empty field, shown while there are no tags. |
| `hint` | `string` | `''` | Help text below the field. |
| `errorMessage` | `string` | `''` | Error message below the field; it sets the error state. |
| `successMessage` | `string` | `''` | Success message below the field; it sets the success state. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` | `primary` | Color of the focused field and of the focused tag. |
| `appearance` | `outline` `filled` `ghost` | `outline` | Look of the field. |
| `size` | `xs` `sm` `md` `lg` `xl` | `md` | Size of the field and of the tags. |
| `separators` | `string[]` | `[',']` | Keys that add the typed text as a tag, besides Enter. |
| `maxTags` | `number` | `0` | Maximum number of tags, with a counter below the field; 0 for none. |
| `allowDuplicates` | `boolean` | `false` | Whether the same tag can be added twice, compared without case. |
| `allowCustom` | `boolean` | `true` | Whether any text can be a tag, or only the suggestions. |
| `addOnBlur` | `boolean` | `true` | Whether the typed text becomes a tag when the field loses the focus. |
| `clearable` | `boolean` | `false` | Whether a button removes all the tags. |
| `disabled` | `boolean` | `false` | Whether the tag input is disabled. |
| `required` | `boolean` | `false` | Whether a tag is required; it adds a mark to the label. |
| `loading` | `boolean` | `false` | Whether the suggestions are loading. |
| `debounce` | `number` | `300` | Pause in milliseconds after the last key before `onSearchChange`. |
| `maxHeight` | `number` | `280` | Maximum height of the list of suggestions in pixels. |
| `tagInputId` | `string` | `''` | Id of the field. When empty, an id unique on the page is used. |
| `name` | `string` | `''` | Key of the tags in the form data, with one entry for each tag. |
| `ref` | `Ref<HTMLInputElement>` |  | Native text input. |

| Callback | Type | Description |
| --- | --- | --- |
| `onValueChange` | `(value: string[]) => void` | Called with the tags when the user changes them. |
| `onAdded` | `(tag: string) => void` | Called with each tag that the user adds. |
| `onRemoved` | `(tag: string) => void` | Called with each tag that the user removes. |
| `onSearchChange` | `(text: string) => void` | Called with the typed text after a pause, to load the suggestions from a server. |

</template>
<template #flutter>

**`OhmyuiTagInput`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `tags` | `List<String>` | Required | Tags, in the order in which they were added. |
| `suggestions` | `List<String>?` | `null` | Suggestions in a list below the field, without the ones that are already tags. When null, there is no list; when empty, they come later, such as from a server. |
| `label` | `String` | `''` | Text above the field. |
| `semanticLabel` | `String` | `''` | Name that screen readers read without a `label`. |
| `placeholder` | `String` | `''` | Text shown in the field without tags. |
| `hint` | `String` | `''` | Help text below the field. An error or success message replaces it. |
| `errorMessage` | `String` | `''` | Error message below the field. When set, the field is in the error state. |
| `successMessage` | `String` | `''` | Success message below the field. When set without an error message, the field is in the success state. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` | `.primary` | Color of the focused field and of the focused tag. |
| `appearance` | `.outline` `.filled` `.ghost` | `.outline` | Look of the field. |
| `size` | `.xs` `.sm` `.md` `.lg` `.xl` | `.md` | Size of the field and of the tags. |
| `separators` | `List<String>` | `<String>[',']` | Texts that end a tag while the user types, and that divide a pasted list. |
| `maxTags` | `int?` | `null` | Highest number of tags, with a counter below the field. When null, there is no limit. |
| `allowDuplicates` | `bool` | `false` | Whether the same tag can be there twice. Two tags are the same also with a different case or other accents. |
| `allowCustom` | `bool` | `true` | Whether any text can be a tag, or only the `suggestions`. |
| `addOnUnfocus` | `bool` | `true` | Whether the typed text becomes a tag when the user leaves the field. |
| `clearable` | `bool` | `false` | Whether a button removes all the tags. |
| `disabled` | `bool` | `false` | Whether the field is disabled. It is also disabled when its group is, or without `onChanged`. |
| `required` | `bool` | `false` | Whether a tag is required. |
| `loading` | `bool` | `false` | Whether other suggestions are loading. |
| `searchDebounce` | `Duration` | `Duration(milliseconds: 300)` | Pause after the last letter before `onSearchChanged`. |
| `maxHeight` | `double` | `280` | Highest height of the list of suggestions. |
| `focusNode` | `FocusNode?` | `null` | Focus of the field. |

| Callback | Type | Description |
| --- | --- | --- |
| `onChanged` | `ValueChanged<List<String>>?` | Called with the tags when the user changes them. |
| `onSearchChanged` | `ValueChanged<String>?` | Called with the typed text after a pause, to load the suggestions from a server. |

</template>
</PlatformTabs>
