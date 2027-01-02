<PlatformTabs>
<template #angular>

**`EmbedComponent`**, `ohmyui-embed`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | `''` | Address of the page: `http` or `https`. |
| `title` | `string` | `''` | Name of the iframe for screen readers. "Embedded content" when empty. |
| `shape` | `square` `rounded` | `rounded` | Shape of the frame. |
| `ratio` | `1/1` `4/3` `3/2` `16/9` `3/4` `auto` | `16/9` | Aspect ratio of the frame, unless `height` is set. |
| `shadow` | `none` `sm` `md` `lg` | `none` | Shadow of the frame. |
| `bordered` | `boolean` | `true` | Whether the frame has a border. |
| `sandbox` | `strict` `safe` `forms` `popups` `full` `none` | `safe` | What the embedded page may do. |
| `allowCamera` | `boolean` | `false` | Whether the page may use the camera. |
| `allowMicrophone` | `boolean` | `false` | Whether the page may use the microphone. |
| `allowFullscreen` | `boolean` | `true` | Whether the page may go fullscreen. |
| `allowAutoplay` | `boolean` | `false` | Whether the page may play media on its own. |
| `height` | `number` | `0` | Height of the frame in pixels; it replaces the aspect ratio. |
| `lazy` | `boolean` | `true` | Whether the browser loads the page only when it nears the viewport. |
| `errorMessage` | `string` | `''` | Message when the page cannot load. A default message when empty. |

| Output | Type | Description |
| --- | --- | --- |
| `loaded` |  | Emits when the page has loaded. |
| `failed` |  | Emits when the page cannot load. |

</template>
<template #react>

**`OhmyuiEmbed`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | `''` | Address of the page: `http` or `https`. |
| `title` | `string` | `''` | Name of the iframe for screen readers. "Embedded content" when empty. |
| `shape` | `square` `rounded` | `rounded` | Shape of the frame. |
| `ratio` | `1/1` `4/3` `3/2` `16/9` `3/4` `auto` | `16/9` | Aspect ratio of the frame, unless `height` is set. |
| `shadow` | `none` `sm` `md` `lg` | `none` | Shadow of the frame. |
| `bordered` | `boolean` | `true` | Whether the frame has a border. |
| `sandbox` | `strict` `safe` `forms` `popups` `full` `none` | `safe` | What the embedded page may do. |
| `allowCamera` | `boolean` | `false` | Whether the page may use the camera. |
| `allowMicrophone` | `boolean` | `false` | Whether the page may use the microphone. |
| `allowFullscreen` | `boolean` | `true` | Whether the page may go fullscreen. |
| `allowAutoplay` | `boolean` | `false` | Whether the page may play media on its own. |
| `height` | `number` | `0` | Height of the frame in pixels; it replaces the aspect ratio. |
| `lazy` | `boolean` | `true` | Whether the browser loads the page only when it nears the viewport. |
| `errorMessage` | `string` | `''` | Message when the page cannot load. A default message when empty. |
| `ref` | `Ref<HTMLIFrameElement>` |  | Native iframe, while there is one. |

| Callback | Type | Description |
| --- | --- | --- |
| `onLoaded` | `() => void` | Called when the page has loaded. |
| `onFailed` | `() => void` | Called when the page cannot load. |

</template>
<template #flutter>

**`OhmyuiEmbed`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `String` | Required | Address of the page. |
| `semanticLabel` | `String` | `''` | Name of the page for screen readers. When empty, "Embedded content" in the language of the application. |
| `shape` | `.square` `.rounded` | `.rounded` | Shape of the frame. |
| `ratio` | `double?` | `16 / 9` | Width of the frame divided by its height, used without a `height`. When null, the frame is 320 pixels high. |
| `height` | `double?` | `null` | Height of the frame, in place of the `ratio`. |
| `shadow` | `.none` `.sm` `.md` `.lg` | `.none` | Shadow of the frame. |
| `bordered` | `bool` | `true` | Whether the frame has a border. |
| `errorMessage` | `String` | `''` | Message when the page cannot load. When empty, the one of the language. |
| `builder` | `Widget Function(BuildContext context, OhmyuiEmbedPage page)` | Required | Builds the web view. |

| Callback | Type | Description |
| --- | --- | --- |
| `onLoaded` | `VoidCallback?` | Called when the page is there. |
| `onFailed` | `VoidCallback?` | Called when the page cannot load. |

**`OhmyuiEmbedPage`**: Page that an `OhmyuiEmbed` shows, for the web view of the application.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `url` | `Uri` | Required | Address to open, always `http` or `https`. |
| `onLoaded` | `VoidCallback` | Required | To call when the page is there: the loader goes away. |
| `onFailed` | `VoidCallback` | Required | To call when the page cannot load: the message takes its place. |

</template>
</PlatformTabs>
