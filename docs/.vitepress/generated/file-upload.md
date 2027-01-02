<PlatformTabs>
<template #angular>

**`FileUploadComponent`**, `ohmyui-file-upload`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `FileUploadItem[] \| null \| undefined` | `[]` | The chosen files and the state of their upload. |
| `accept` | `string` | `''` | Types that the picker shows and the component accepts: extensions (`.pdf`), MIME types (`image/png`) and groups (`image/*`), separated by commas. Empty for every type. |
| `multiple` | `boolean` | `false` | Whether more than one file can be chosen. |
| `maxSize` | `number \| null` | `null` | Largest size of a file in bytes; null for no limit. |
| `maxFiles` | `number \| null` | `null` | Largest number of files with `multiple`; null for no limit. |
| `label` | `string` | `''` | Label above the drop area. |
| `ariaLabel` | `string` | `''` | Accessible name of the component when it has no label. |
| `hint` | `string` | `''` | Help text below the drop area, such as the accepted types and sizes. |
| `errorMessage` | `string` | `''` | Error message below the drop area; it sets the error state. |
| `successMessage` | `string` | `''` | Success message below the drop area; it sets the success state. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` | `primary` | Color of the drop area while a file is dragged over it. |
| `size` | `sm` `md` `lg` | `md` | Size of the drop area and of the list. |
| `disabled` | `boolean` | `false` | Whether no file can be added or removed. |
| `required` | `boolean` | `false` | Whether a file is required; it adds a mark to the label. |
| `inputId` | `string` |  | Id of the native file input. |

| Output | Type | Description |
| --- | --- | --- |
| `valueChange` | `FileUploadItem[]` | Emits the list when the user adds or removes a file. |
| `added` | `File[]` | Emits the files that were added, to upload them. |
| `removed` | `FileUploadItem` | Emits an item that the user removed, or that a new file replaced without `multiple`, to stop or undo its upload. |
| `rejected` | `FileUploadRejection[]` | Emits the files that were not added, and why. |

**`FileUploadItem`**: A chosen file and the state of its upload.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `file` | `File` | Required | The file. |
| `status` | `ready` `uploading` `done` `error` |  | State of the upload; `ready` when missing. |
| `progress` | `number \| null` |  | Share of the upload done, from 0 to 100, while `status` is `uploading`; null when unknown. |
| `error` | `string` |  | Message shown when `status` is `error`, in place of the default one. |

**`FileUploadRejection`**: A file that was not added, and why.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `file` | `File` | Required | The file that was not added. |
| `reason` | `type` `size` `count` | Required | The rule that the file breaks: its type, its size or the number of files. |

</template>
<template #react>

**`OhmyuiFileUpload`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `OhmyuiFileUploadItem[]` |  | Chosen files and the state of their upload, set by the application together with `onValueChange`. Leave them out to let the component keep the files; the progress of an upload needs them. |
| `defaultValue` | `OhmyuiFileUploadItem[]` | `[]` | Files at the start when `value` is left out. The reset of the form brings the component back to them. |
| `accept` | `string` | `''` | Types that the picker shows and the component accepts: extensions (`.pdf`), MIME types (`image/png`) and groups (`image/*`), separated by commas. Empty for every type. |
| `multiple` | `boolean` | `false` | Whether more than one file can be chosen. |
| `maxSize` | `number \| null` | `null` | Largest size of a file in bytes; no limit when left out. |
| `maxFiles` | `number \| null` | `null` | Largest number of files with `multiple`; no limit when left out. |
| `label` | `string` | `''` | Label above the drop area. |
| `ariaLabel` | `string` | `''` | Accessible name of the component when it has no label. |
| `hint` | `string` | `''` | Help text below the drop area, such as the accepted types and sizes. |
| `errorMessage` | `string` | `''` | Error message below the drop area; it sets the error state. |
| `successMessage` | `string` | `''` | Success message below the drop area; it sets the success state. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` | `primary` | Color of the drop area while a file is dragged over it. |
| `size` | `sm` `md` `lg` | `md` | Size of the drop area and of the list. |
| `disabled` | `boolean` | `false` | Whether no file can be added or removed. |
| `required` | `boolean` | `false` | Whether a file is required; it adds a mark to the label. |
| `inputId` | `string` | `''` | Id of the native file input. When empty, a unique one is used. |
| `name` | `string` | `''` | Key of the files in the form data, with one entry for each file. |
| `ref` | `Ref<HTMLInputElement>` |  | Native file input. |

| Callback | Type | Description |
| --- | --- | --- |
| `onValueChange` | `(value: OhmyuiFileUploadItem[]) => void` | Called with the list when the user adds or removes a file. |
| `onAdded` | `(files: File[]) => void` | Called with the files that were added, to upload them. |
| `onRemoved` | `(item: OhmyuiFileUploadItem) => void` | Called with an item that the user removed, or that a new file replaced without `multiple`, to stop or undo its upload. |
| `onRejected` | `(rejections: OhmyuiFileUploadRejection[]) => void` | Called with the files that were not added, and why. |

**`OhmyuiFileUploadItem`**: A chosen file and the state of its upload.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `file` | `File` | Required | The file. |
| `status` | `ready` `uploading` `done` `error` |  | State of the upload; `ready` when missing. |
| `progress` | `number \| null` |  | Share of the upload done, from 0 to 100, while `status` is `uploading`; null when unknown. |
| `error` | `string` |  | Message shown when `status` is `error`, in place of the default one. |

**`OhmyuiFileUploadRejection`**: A file that was not added, and why.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `file` | `File` | Required | The file that was not added. |
| `reason` | `type` `size` `count` | Required | The rule that the file breaks: its type, its size or the number of files. |

</template>
<template #flutter>

**`OhmyuiFileUpload`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `List<OhmyuiFileUploadItem>` | Required | Chosen files, with the state of their upload. |
| `accept` | `List<String>` | `<String>[]` | Accepted types: extensions (`.pdf`), MIME types (`image/png`) and groups (`image/*`). When empty, every type. |
| `multiple` | `bool` | `false` | Whether the user can choose more files. Without it, a new file takes the place of the old one. |
| `maxSize` | `int?` | `null` | Largest size of a file in bytes. When null, there is no limit. |
| `maxFiles` | `int?` | `null` | Highest number of files with `multiple`. When null, there is no limit. |
| `label` | `String` | `''` | Text above the area. |
| `semanticLabel` | `String` | `''` | Name that screen readers read without a `label`. |
| `hint` | `String` | `''` | Help text below the area, such as the accepted types. An error or success message replaces it. |
| `errorMessage` | `String` | `''` | Error message below the area. When set, it is in the error state. |
| `successMessage` | `String` | `''` | Success message below the area. When set without an error message, it is in the success state. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` | `.primary` | Color of the icons, and of the area while files are dragged on it. |
| `size` | `.sm` `.md` `.lg` | `.md` | Size of the area and of the list. |
| `disabled` | `bool` | `false` | Whether no file can be added or removed. It is also disabled when its group is, or without `onChanged`. |
| `required` | `bool` | `false` | Whether a file is required. |
| `pickFiles` | `Future<List<OhmyuiFile>> Function()` | Required | Opens the picker of the application, and returns the files that the user chooses, or an empty list. |
| `dropBuilder` | `Widget Function( BuildContext context, OhmyuiFileDrop drop, Widget child, )? ` | `null` | Builds the area around its content, with a plugin that tells `drop` when files are dragged on it. When null, the user can only choose the files. |

| Callback | Type | Description |
| --- | --- | --- |
| `onChanged` | `ValueChanged<List<OhmyuiFileUploadItem>>?` | Called with the list when the user adds or removes a file. |
| `onAdded` | `ValueChanged<List<OhmyuiFile>>?` | Called after `onChanged` with the files that were added, to upload them. |
| `onRemoved` | `ValueChanged<OhmyuiFileUploadItem>?` | Called after `onChanged` with a file that the user removed, or that a new one replaced, to stop or undo its upload. |
| `onRejected` | `ValueChanged<List<OhmyuiFileRejection>>?` | Called with the files that were not added, and why. |

**`OhmyuiFileUploadItem`**: File of an upload field, with the state of its upload.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `file` | `OhmyuiFile` | Required | The file. |
| `status` | `.ready` `.uploading` `.done` `.error` | `.ready` | State of the upload. |
| `progress` | `double?` | `null` | How much is uploaded, from 0 to 100. Null when nobody knows it. |
| `errorMessage` | `String` | `''` | Why the upload failed. When empty, "Upload failed" in the language of the application. |

**`OhmyuiFile`**: File that the user chose.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `String` | Required | Name with its extension, such as "report.pdf". |
| `size` | `int` | Required | Size in bytes. |
| `type` | `String` | `''` | MIME type, such as `application/pdf`. When empty, the one of the extension of the `name`: on a phone many pickers do not tell it. |
| `source` | `Object?` | `null` | What the application needs to read the file, such as the object of its picker. The widget does not use it. |

**`OhmyuiFileDrop`**: What a plugin tells an `OhmyuiFileUpload` when files are dragged on it.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `onEntered` | `VoidCallback` | Required | To call when files come over the area. |
| `onExited` | `VoidCallback` | Required | To call when they leave it. |
| `onDropped` | `ValueChanged<List<OhmyuiFile>>` | Required | To call with the files dropped on the area. |

**`OhmyuiFileRejection`**: File that an upload field does not take.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `file` | `OhmyuiFile` | Required | The file. |
| `reason` | `.type` `.size` `.count` | Required | Why the field does not take it. |

</template>
</PlatformTabs>
