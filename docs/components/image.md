---
description: Image of OhMyUI! for Angular, React and Flutter, a photo in a frame that keeps its place while it loads and says when it is missing.
components: [Image]
---

<script setup>
import examples from '../.vitepress/generated/image.json';
</script>

# Image

An image in a frame that keeps its place while it loads, and says it when the image is missing.

<Example :html="examples.basic" layout="full" />

::: code-group

```html [Angular]
<ohmyui-image
  src="/examples/campus.svg"
  alt="The entrance of the campus, with four columns and a red roof"
  caption="The campus, from the square"
/>
```

```tsx [React]
<OhmyuiImage
  src="/examples/campus.svg"
  alt="The entrance of the campus, with four columns and a red roof"
  caption="The campus, from the square"
/>
```

```dart [Flutter]
const OhmyuiImage(
  image: AssetImage('assets/campus.png'),
  semanticLabel:
      'The entrance of the campus, with four columns and a red roof',
  caption: 'The campus, from the square',
);
```

:::

`alt`, or `semanticLabel` in Flutter, says what the image shows to the people who do not see it. Leave it empty when the image is only a decoration: screen readers then skip it. The `caption` is for everyone, and does not repeat it.

On the web the browser loads the image when it is about to come into view. For one at the top of the page set `lazy` to false, and it shows sooner.

## Frame

<Example :html="examples.frames" layout="columns" />

::: code-group

```html [Angular]
<ohmyui-image src="/examples/lake.svg" alt="" ratio="4/3" shape="square" />
<ohmyui-image src="/examples/lake.svg" alt="" ratio="1/1" shadow="md" />
<ohmyui-image src="/examples/lake.svg" alt="" ratio="1/1" shape="circle" />
```

```tsx [React]
<OhmyuiImage src="/examples/lake.svg" alt="" ratio="4/3" shape="square" />
<OhmyuiImage src="/examples/lake.svg" alt="" ratio="1/1" shadow="md" />
<OhmyuiImage src="/examples/lake.svg" alt="" ratio="1/1" shape="circle" />
```

```dart [Flutter]
const OhmyuiImage(
  image: AssetImage('assets/lake.png'),
  ratio: 4 / 3,
  shape: .square,
);
const OhmyuiImage(
  image: AssetImage('assets/lake.png'),
  ratio: 1,
  shadow: .md,
);
const OhmyuiImage(
  image: AssetImage('assets/lake.png'),
  ratio: 1,
  shape: .circle,
);
```

:::

`ratio` is the shape of the frame, as wide as its container. The image fills it, and what does not fit is cut. With `fit` to `contain` it is all in view, with some space around it.

To open an image over the whole page there is [Lightbox](./lightbox), for more of them in a row [Carousel](./carousel).

## Options

<!--@include: ../.vitepress/generated/image.md-->
