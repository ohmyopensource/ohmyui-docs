<PlatformTabs>
<template #angular>

**`ImageComponent`**, `ohmyui-image`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | `''` | URL of the image. |
| `alt` | `string` | `''` | Text alternative. Empty for a decorative image. |
| `description` | `string` | `''` | Longer description for screen readers. |
| `caption` | `string` | `''` | Caption below the image. |
| `shape` | `square` `rounded` `circle` | `rounded` | Shape of the frame. |
| `ratio` | `1/1` `4/3` `3/2` `16/9` `3/4` `auto` | `16/9` | Aspect ratio of the frame. |
| `fit` | `cover` `contain` | `cover` | How the image fills the frame. |
| `shadow` | `none` `sm` `md` `lg` | `none` | Shadow of the frame. |
| `bordered` | `boolean` | `false` | Whether the frame has a border. |
| `lazy` | `boolean` | `true` | Whether the browser loads the image only when it nears the viewport. |
| `width` | `string` | `''` | Intrinsic width for the browser, such as `800`. |
| `height` | `string` | `''` | Intrinsic height for the browser, such as `600`. |

| Output | Type | Description |
| --- | --- | --- |
| `loaded` |  | Emits when the image has loaded. |
| `failed` |  | Emits when the image cannot load. |

</template>
<template #react>

**`OhmyuiImage`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | `''` | URL of the image. |
| `alt` | `string` | `''` | Text alternative. Empty for a decorative image. |
| `description` | `string` | `''` | Longer description for screen readers. |
| `caption` | `string` | `''` | Caption below the image. |
| `shape` | `square` `rounded` `circle` | `rounded` | Shape of the frame. |
| `ratio` | `1/1` `4/3` `3/2` `16/9` `3/4` `auto` | `16/9` | Aspect ratio of the frame. |
| `fit` | `cover` `contain` | `cover` | How the image fills the frame. |
| `shadow` | `none` `sm` `md` `lg` | `none` | Shadow of the frame. |
| `bordered` | `boolean` | `false` | Whether the frame has a border. |
| `lazy` | `boolean` | `true` | Whether the browser loads the image only when it nears the viewport. |
| `width` | `string` | `''` | Intrinsic width for the browser, such as `800`. |
| `height` | `string` | `''` | Intrinsic height for the browser, such as `600`. |
| `ref` | `Ref<HTMLImageElement>` |  | Native image, while there is one. |

| Callback | Type | Description |
| --- | --- | --- |
| `onLoaded` | `() => void` | Called when the image has loaded. |
| `onFailed` | `() => void` | Called when the image cannot load. |

</template>
<template #flutter>

**`OhmyuiImage`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `image` | `ImageProvider<Object>?` | Required | Image, such as a `NetworkImage` or an `AssetImage`. When null, the frame shows that there is no image. |
| `semanticLabel` | `String` | `''` | What the image shows, for screen readers. |
| `description` | `String` | `''` | Longer description, which screen readers read after the `semanticLabel`. |
| `caption` | `String` | `''` | Text below the image. |
| `shape` | `.square` `.rounded` `.circle` | `.rounded` | Shape of the frame. |
| `ratio` | `double?` | `16 / 9` | Width of the frame divided by its height. When null, the one of the image. |
| `fit` | `BoxFit` | `BoxFit.cover` | How the image fills the frame. |
| `shadow` | `.none` `.sm` `.md` `.lg` | `.none` | Shadow of the frame. |
| `bordered` | `bool` | `false` | Whether the frame has a border. |

| Callback | Type | Description |
| --- | --- | --- |
| `onLoaded` | `VoidCallback?` | Called when the image is there. |
| `onFailed` | `VoidCallback?` | Called when the image cannot load. |

</template>
</PlatformTabs>
