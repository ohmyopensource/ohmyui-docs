<PlatformTabs>
<template #angular>

**`StepperComponent`**, `ohmyui-stepper`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `activeIndex` | `number` | `0` | Index of the active step. |
| `linear` | `boolean` | `false` | Whether a step opens only when the steps before it are completed. A step with `completed` set to `false` stops the stepper. |
| `orientation` | `horizontal` `vertical` | `horizontal` | Direction of the steps. |
| `labelPosition` | `end` `bottom` | `end` | Place of the label in a horizontal stepper. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the active and completed steps, of the lines and the buttons. |
| `size` | `xs` `sm` `md` `lg` | `md` | Size of the text and of the circles. |
| `showNavigation` | `boolean` | `true` | Whether the content of the active step ends with the buttons to go back and forward, and to finish on the last step. |
| `backLabel` | `string` | `''` | Text of the button that goes back, in place of the current language. |
| `nextLabel` | `string` | `''` | Text of the button that goes forward, in place of the current language. |
| `finishLabel` | `string` | `''` | Text of the button on the last step, in place of the current language. |
| `ariaLabel` | `string` | `''` | Accessible name of the list of the steps, in place of the text of the current language. |

| Output | Type | Description |
| --- | --- | --- |
| `activeIndexChange` | `number` | Emitted with the index of the new active step. |
| `finished` |  | Emitted when the stepper finishes, from its last button or `finish()`. |
| `blocked` | `number` | Emitted with the index of the step that keeps a linear stepper from moving forward or finishing. |

**`StepComponent`**, `ohmyui-step`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `''` | Name of the step. |
| `description` | `string` | `''` | Second line under the label. |
| `icon` | `LucideIconData \| null` | `null` | Icon in place of the number of the step. |
| `completed` | `boolean \| null` | `null` | Whether the step is completed. `null` marks it completed once the user moves past it; `false` keeps a linear stepper from moving past it. |
| `optional` | `boolean` | `false` | Whether the step shows that it is optional. |
| `errorMessage` | `string` | `''` | Error of the step, shown under the label in place of the description. It marks the step with the error icon. |

</template>
<template #react>

**`OhmyuiStepper`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `readonly OhmyuiStepItem[]` | `[]` | Steps, in order. |
| `activeIndex` | `number` |  | Index of the active step, set by the application together with `onActiveIndexChange`. Leave it out to let the stepper keep it. |
| `defaultActiveIndex` | `number` | `0` | Index of the step active at the start when `activeIndex` is left out. |
| `linear` | `boolean` | `false` | Whether a step opens only when the steps before it are completed. A step with `completed` set to `false` stops the stepper. |
| `orientation` | `horizontal` `vertical` | `horizontal` | Direction of the steps. |
| `labelPosition` | `end` `bottom` | `end` | Place of the label in a horizontal stepper. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the active and completed steps, of the lines and the buttons. |
| `size` | `xs` `sm` `md` `lg` | `md` | Size of the text and of the circles. |
| `showNavigation` | `boolean` | `true` | Whether the content of the active step ends with the buttons to go back and forward, and to finish on the last step. |
| `backLabel` | `string` | `''` | Text of the button that goes back, in place of the current language. |
| `nextLabel` | `string` | `''` | Text of the button that goes forward, in place of the current language. |
| `finishLabel` | `string` | `''` | Text of the button on the last step, in place of the current language. |
| `ariaLabel` | `string` | `''` | Accessible name of the list of the steps, in place of the text of the current language. |
| `ref` | `Ref<HTMLDivElement>` |  | Root element inside the host element. |

| Callback | Type | Description |
| --- | --- | --- |
| `onActiveIndexChange` | `(index: number) => void` | Called with the index of the step that the user opens. |
| `onFinished` | `() => void` | Called when the user finishes, from the button of the last step. |
| `onBlocked` | `(index: number) => void` | Called with the index of the step that keeps a linear stepper from moving forward or finishing. |

**`OhmyuiStepItem`**: Step of a stepper, with its content.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | Required | Name of the step. |
| `description` | `string` |  | Second line under the label. |
| `icon` | `ReactNode` |  | Icon in place of the number of the step, such as `<Truck />` from lucide-react. |
| `completed` | `boolean` |  | Whether the step is completed. Leave it out to complete the step once the user moves past it; `false` keeps a linear stepper from moving past it. |
| `optional` | `boolean` |  | Whether the step shows that it is optional. |
| `errorMessage` | `string` |  | Error of the step, shown under the label in place of the description. It marks the step with the error icon. |
| `content` | `ReactNode` |  | Content shown while the step is active. It stays on the page, hidden, when the user moves to another step, so a form inside it keeps its values. |

</template>
<template #flutter>

**`OhmyuiStepper`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `List<OhmyuiStep>` | Required | Steps, in order. |
| `activeIndex` | `int` | Required | Index of the active step. |
| `linear` | `bool` | `false` | Whether a step opens only when the ones before it are completed. |
| `orientation` | `Axis` | `Axis.horizontal` | Direction of the steps: in a row with the content below them, or in a column with the content under the active one. |
| `labelPosition` | `.end` `.bottom` | `.end` | Place of the labels in a row. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the active and completed steps, of the lines and of the buttons. |
| `size` | `.xs` `.sm` `.md` `.lg` | `.md` | Size of the texts, of the circles and of the buttons. |
| `showNavigation` | `bool` | `true` | Whether the content ends with the buttons to go back and forward, and to finish on the last step. |
| `backLabel` | `String` | `''` | Text of the button that goes back. When empty, the one of the language. |
| `nextLabel` | `String` | `''` | Text of the button that goes forward. When empty, the one of the language. |
| `finishLabel` | `String` | `''` | Text of the button of the last step. When empty, the one of the language. |
| `semanticLabel` | `String` | `''` | Name of the list of the steps that screen readers read. When empty, the one of the language. |

| Callback | Type | Description |
| --- | --- | --- |
| `onChanged` | `ValueChanged<int>?` | Called with the index of the step that the user opens. When null, the stepper does not respond. |
| `onFinished` | `VoidCallback?` | Called when the user finishes, from the button of the last step. |
| `onBlocked` | `ValueChanged<int>?` | Called with the index of the step that keeps a linear stepper from going on or from finishing. |

**`OhmyuiStep`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `String` | Required | Name of the step. |
| `description` | `String` | `''` | Second line under the label. |
| `icon` | `Widget?` | `null` | Icon in place of the number of the step, usually an `Icon`. |
| `completed` | `bool?` | `null` | Whether the step is completed. When null, it is once the user moves past it. With false, a linear stepper does not move past it. |
| `optional` | `bool` | `false` | Whether the step shows that it is optional. |
| `errorMessage` | `String` | `''` | Error under the label, in place of the `description`. The step is then in the error state. |
| `child` | `Widget?` | `null` | Content of the step. It keeps its state, such as the text of its fields, when another step is active. |

</template>
</PlatformTabs>
