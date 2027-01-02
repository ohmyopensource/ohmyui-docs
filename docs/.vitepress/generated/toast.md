<PlatformTabs>
<template #angular>

**`ToastContainerComponent`**, `ohmyui-toast-container`

</template>
<template #react>

**`OhmyuiToastContainer`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `duration` | `number` |  | Milliseconds before a toast closes. 4000 when not set. |
| `errorDuration` | `number` |  | Milliseconds before an error toast closes. 6000 when not set. |
| `position` | `top-right` `top-left` `top-center` `bottom-right` `bottom-left` `bottom-center` |  | Screen position. `top-right` when not set. |
| `maxPerPosition` | `number` |  | Toasts that fit in one position. A new toast closes the oldest one beyond this number. 5 when not set. |

</template>
<template #flutter>

**`OhmyuiToastContainer`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `controller` | `OhmyuiToastController?` | `null` | Controller of the toasts. When null, `ohmyuiToast`. |
| `duration` | `Duration` | `Duration(seconds: 4)` | Time before a toast closes, zero for the toasts that stay. |
| `errorDuration` | `Duration` | `Duration(seconds: 6)` | Time before an error toast closes. |
| `position` | `.topStart` `.topCenter` `.topEnd` `.bottomStart` `.bottomCenter` `.bottomEnd` | `.topEnd` | Place of the screen. |
| `maxPerPosition` | `int` | `5` | Toasts that fit in one place. A new one closes the oldest. |
| `child` | `Widget` | Required | The application. |

**`OhmyuiToastController`**: Shows and closes toasts. `ohmyuiToast` is the one of the application.

</template>
</PlatformTabs>
