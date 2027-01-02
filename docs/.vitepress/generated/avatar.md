<PlatformTabs>
<template #angular>

**`AvatarComponent`**, `ohmyui-avatar`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | `''` | URL of the image. |
| `alt` | `string` | `''` | Text alternative of the image. `ariaLabel` wins when both are set. |
| `name` | `string` | `''` | Name of the person or entity: the source of the initials and the label. |
| `size` | `xs` `sm` `md` `lg` `xl` `2xl` | `md` | Size. |
| `shape` | `circle` `rounded` `square` | `circle` | Shape. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the initials and icon fallback, and of the ring. |
| `showRing` | `boolean` | `false` | Whether the avatar has a ring around it. |
| `ringSize` | `sm` `md` `lg` | `md` | Thickness of the ring. |
| `ringColor` | `string` | `''` | CSS color of the ring, in place of the color of the variant. |
| `ringGap` | `boolean` | `true` | Whether a gap in the color of the surface separates the ring. |
| `dotStatus` | `online` `offline` `busy` `away` `none` | `none` | Presence shown by the dot and added to the accessible label. |
| `clickable` | `boolean` | `false` | Whether the avatar acts as a button and emits `clicked`. |
| `ariaLabel` | `string` | `''` | Accessible label, in place of `alt` and `name`. |

| Output | Type | Description |
| --- | --- | --- |
| `clicked` | `MouseEvent` | Emitted on click and on Enter or Space when the avatar is clickable. |

**`AvatarGroupComponent`**, `ohmyui-avatar-group`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `avatars` | `AvatarGroupItem[]` | `[]` | Avatars of the group, in order. |
| `max` | `number` | `4` | Number of avatars shown; the others are counted in "+N". |
| `size` | `xs` `sm` `md` `lg` `xl` `2xl` | `md` | Size of the avatars and of the counter. |
| `shape` | `circle` `rounded` `square` | `circle` | Shape of the avatars and of the counter. |
| `ariaLabel` | `string` | `''` | Name of the list for screen readers, such as "Team members". |

**`AvatarGroupItem`**: An avatar of the group.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` |  | Full name, which gives the initials and the accessible name. |
| `src` | `string` |  | Address of the picture. |
| `alt` | `string` |  | Text alternative of the picture, in place of the name. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` |  | Color of the initials and of the icon. |

</template>
<template #react>

**`OhmyuiAvatar`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | `''` | URL of the image. |
| `alt` | `string` | `''` | Text alternative of the image. `ariaLabel` wins when both are set. |
| `name` | `string` | `''` | Name of the person or entity: the source of the initials and the label. |
| `size` | `xs` `sm` `md` `lg` `xl` `2xl` | `md` | Size. |
| `shape` | `circle` `rounded` `square` | `circle` | Shape. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the initials and icon fallback, and of the ring. |
| `showRing` | `boolean` | `false` | Whether the avatar has a ring around it. |
| `ringSize` | `sm` `md` `lg` | `md` | Thickness of the ring. |
| `ringColor` | `string` | `''` | CSS color of the ring, in place of the color of the variant. |
| `ringGap` | `boolean` | `true` | Whether a gap in the color of the surface separates the ring. |
| `dotStatus` | `online` `offline` `busy` `away` `none` | `none` | Presence shown by the dot and added to the accessible label. |
| `clickable` | `boolean` | `false` | Whether the avatar acts as a button and calls `onClicked`. |
| `ariaLabel` | `string` | `''` | Accessible label, in place of `alt` and `name`. |
| `ariaHidden` | `boolean` | `false` | Whether screen readers skip the avatar, because the text next to it says the same. A clickable avatar is never hidden. |
| `ref` | `Ref<HTMLSpanElement>` |  | Avatar element inside the host element. |

| Callback | Type | Description |
| --- | --- | --- |
| `onClicked` | `(event: MouseEvent<HTMLElement>) => void` | Called on click and on Enter or Space when the avatar is clickable. |

**`OhmyuiAvatarGroup`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `avatars` | `OhmyuiAvatarGroupItem[]` | `[]` | Avatars of the group, in order. |
| `max` | `number` | `4` | Number of avatars shown; the others are counted in "+N". |
| `size` | `xs` `sm` `md` `lg` `xl` `2xl` | `md` | Size of the avatars and of the counter. |
| `shape` | `circle` `rounded` `square` | `circle` | Shape of the avatars and of the counter. |
| `ariaLabel` | `string` | `''` | Name of the list for screen readers, such as "Team members". |

**`OhmyuiAvatarGroupItem`**: An avatar of the group.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` |  | Full name, which gives the initials and the accessible name. |
| `src` | `string` |  | Address of the picture. |
| `alt` | `string` |  | Text alternative of the picture, in place of the name. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` |  | Color of the initials and of the icon. |

</template>
<template #flutter>

**`OhmyuiAvatar`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `image` | `ImageProvider<Object>?` | `null` | Image, such as a `NetworkImage` or an `AssetImage`. |
| `name` | `String` | `''` | Name of the person or of the entity: the source of the initials and what screen readers read. |
| `size` | `.xs` `.sm` `.md` `.lg` `.xl` `.xxl` | `.md` | Size of the avatar, without the ring. |
| `shape` | `.circle` `.rounded` `.square` | `.circle` | Shape. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the initials, of the icon and of the ring. |
| `showRing` | `bool` | `false` | Whether the avatar has a ring around it. |
| `ringSize` | `.sm` `.md` `.lg` | `.md` | Thickness of the ring. |
| `ringColor` | `Color?` | `null` | Color of the ring. When null, the one of the `variant`. |
| `ringGap` | `bool` | `true` | Whether a space in the color of the surface is between the avatar and the ring. |
| `dotStatus` | `.none` `.online` `.offline` `.busy` `.away` | `.none` | Presence that the dot shows. Screen readers read it after the name. |
| `semanticLabel` | `String` | `''` | Name that screen readers read, in place of the `name`. |

| Callback | Type | Description |
| --- | --- | --- |
| `onPressed` | `VoidCallback?` | Called when the avatar is pressed. When null, it is only an image. |

**`OhmyuiAvatarGroup`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `avatars` | `List<OhmyuiAvatarGroupItem>` | Required | Avatars, in order. |
| `max` | `int` | `4` | Highest number of avatars shown. A counter replaces the others. |
| `size` | `.xs` `.sm` `.md` `.lg` `.xl` `.xxl` | `.md` | Size of the avatars and of the counter. |
| `shape` | `.circle` `.rounded` `.square` | `.circle` | Shape of the avatars and of the counter. |
| `semanticLabel` | `String` | `''` | Name of the list for screen readers, such as "Members of the team". |

**`OhmyuiAvatarGroupItem`**: Avatar of an `OhmyuiAvatarGroup`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `String` | `''` | Name of the person or of the entity: the source of the initials and what screen readers read. |
| `image` | `ImageProvider<Object>?` | `null` | Image, such as a `NetworkImage` or an `AssetImage`. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the initials and of the icon. |
| `semanticLabel` | `String` | `''` | Name that screen readers read, in place of the `name`. |

</template>
</PlatformTabs>
