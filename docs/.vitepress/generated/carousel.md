<PlatformTabs>
<template #angular>

**`CarouselComponent`**, `ohmyui-carousel`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `''` | Name of the carousel for screen readers, as "Featured courses". |
| `perView` | `number` | `1` | Number of slides in view. |
| `index` | `number` | `0` | Position shown first, from 0. |
| `loop` | `boolean` | `false` | Whether the arrows go from the last position to the first. |
| `autoplay` | `number` | `0` | Time between two slides when they change by themselves, in ms. |
| `arrows` | `boolean` | `true` | Whether the arrows show. |
| `arrowPlacement` | `sides` `below` | `sides` | Where the arrows are: over the sides of the slides, or under them, at the end of the dots, so they cover no content. |
| `indicators` | `boolean` | `true` | Whether the dots show. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the current dot and of the focus. |

| Output | Type | Description |
| --- | --- | --- |
| `indexChange` | `number` | Emitted with the new position. |

**`CarouselSlideComponent`**, `ohmyui-carousel-slide`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `''` | Name of the slide, said before its position. |

</template>
<template #react>

**`OhmyuiCarousel`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `slides` | `readonly OhmyuiCarouselSlide[]` | `[]` | Slides, in order. |
| `label` | `string` | `''` | Name of the carousel for screen readers, as "Featured courses". |
| `perView` | `number` | `1` | Number of slides in view. |
| `index` | `number` |  | Position shown, from 0, set by the application together with `onIndexChange`: the carousel moves when it changes. Leave it out to let the carousel keep it. |
| `defaultIndex` | `number` | `0` | Position shown first when `index` is left out. |
| `loop` | `boolean` | `false` | Whether the arrows go from the last position to the first. |
| `autoplay` | `number` | `0` | Time between two slides when they change by themselves, in ms. |
| `arrows` | `boolean` | `true` | Whether the arrows show. |
| `arrowPlacement` | `sides` `below` | `sides` | Where the arrows are: over the sides of the slides, or under them, at the end of the dots, so they cover no content. |
| `indicators` | `boolean` | `true` | Whether the dots show. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` | `primary` | Color of the current dot and of the focus. |
| `ref` | `Ref<HTMLElement>` |  | Section around the slides and the buttons, inside the host element. |

| Callback | Type | Description |
| --- | --- | --- |
| `onIndexChange` | `(index: number) => void` | Called with the new position when the user, the rotation or the size of the carousel changes it. |

**`OhmyuiCarouselSlide`**: Slide of a carousel.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string \| number` |  | Key of the slide, so that its content keeps its state when slides are added or removed before it; its position without it. |
| `label` | `string` |  | Name of the slide, said before its position. |
| `content` | `ReactNode` | Required | Content of the slide. |

</template>
<template #flutter>

**`OhmyuiCarousel`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `slides` | `List<OhmyuiCarouselSlide>` | Required | Slides, in order. |
| `semanticLabel` | `String` | `''` | Name of the carousel for screen readers. When empty, "Slide show" in the language of the application. |
| `index` | `int` | `0` | Position shown: the first slide in view, from 0. The carousel keeps the position by itself, and moves when the application changes this value. |
| `perView` | `int` | `1` | Number of slides in view. |
| `gap` | `double` | `.spacing4` | Space between two slides. |
| `peek` | `double` | `0` | Part of the next slide that shows at the end of the row, in pixels. |
| `loop` | `bool` | `false` | Whether the arrows go from the last position to the first. |
| `autoplay` | `Duration?` | `null` | Time between two slides when they change by themselves. When null, they do not. |
| `showArrows` | `bool` | `true` | Whether the arrows show. |
| `arrowPlacement` | `.sides` `.below` | `.sides` | Place of the arrows. |
| `showIndicators` | `bool` | `true` | Whether the dots show: one for each position. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the current dot and of the focus. |

| Callback | Type | Description |
| --- | --- | --- |
| `onIndexChanged` | `ValueChanged<int>?` | Called with the new position when the user, the time or a change of the slides moves the carousel. |

**`OhmyuiCarouselSlide`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `Object?` | `null` | Key of the slide, so that its content keeps its state when other slides are added or removed before it. When null, its position. |
| `label` | `String` | `''` | Name of the slide, which screen readers read before its position. |
| `child` | `Widget` | Required | Content of the slide. |

</template>
</PlatformTabs>
