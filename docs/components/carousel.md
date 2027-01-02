---
description: Carousel of OhMyUI! for Angular, React and Flutter, slides in a row, one or more at a time, with arrows and dots.
components: [Carousel, CarouselSlide]
---

<script setup>
import examples from '../.vitepress/generated/carousel.json';
</script>

# Carousel

Slides in a row, one or more at a time, that the user moves with the arrows, with a swipe or with the keyboard.

<Example :html="examples.basic" layout="full" />

::: code-group

```html [Angular]
<ohmyui-carousel label="Places of the campus" [perView]="2">
  <ohmyui-carousel-slide label="Entrance">
    <ohmyui-image src="/examples/campus.svg" alt="The entrance" />
  </ohmyui-carousel-slide>
  <ohmyui-carousel-slide label="Library">
    <ohmyui-image src="/examples/library.svg" alt="The library" />
  </ohmyui-carousel-slide>
  <ohmyui-carousel-slide label="Lake">
    <ohmyui-image src="/examples/lake.svg" alt="The lake" />
  </ohmyui-carousel-slide>
</ohmyui-carousel>
```

```tsx [React]
<OhmyuiCarousel
  label="Places of the campus"
  perView={2}
  slides={[
    {
      label: 'Entrance',
      content: <OhmyuiImage src="/examples/campus.svg" alt="The entrance" />,
    },
    {
      label: 'Library',
      content: <OhmyuiImage src="/examples/library.svg" alt="The library" />,
    },
    {
      label: 'Lake',
      content: <OhmyuiImage src="/examples/lake.svg" alt="The lake" />,
    },
  ]}
/>
```

```dart [Flutter]
const OhmyuiCarousel(
  semanticLabel: 'Places of the campus',
  perView: 2,
  slides: <OhmyuiCarouselSlide>[
    OhmyuiCarouselSlide(
      label: 'Entrance',
      child: OhmyuiImage(
        image: AssetImage('assets/campus.png'),
        semanticLabel: 'The entrance',
      ),
    ),
    OhmyuiCarouselSlide(
      label: 'Library',
      child: OhmyuiImage(
        image: AssetImage('assets/library.png'),
        semanticLabel: 'The library',
      ),
    ),
    OhmyuiCarouselSlide(
      label: 'Lake',
      child: OhmyuiImage(
        image: AssetImage('assets/lake.png'),
        semanticLabel: 'The lake',
      ),
    ),
  ],
);
```

:::

Many users never go past the first slide. Put there what matters, and do not leave only in a carousel what the user needs: a grid shows everything at once.

A slide can hold anything, such as a [Card](./card). `perView` is how many are in view: on a phone show one. With `arrowPlacement` to `below` the arrows do not cover the content.

## Slides that move by themselves

`autoplay` is the time between two slides: milliseconds on the web, a `Duration` in Flutter. They stop under the mouse and when the focus enters the carousel, and a button stops them for good. They do not start for people who ask for less motion.

Use it seldom, and give the user the time to read: something that moves takes the eyes away from the rest of the page.

## Keyboard

The arrows and the dots are buttons. The row of the slides takes the focus too:

| Key         | What it does                     |
| ----------- | -------------------------------- |
| Left, Right | Go to the previous or next slide |
| Home, End   | Go to the first or last slide    |

## Options

<!--@include: ../.vitepress/generated/carousel.md-->
