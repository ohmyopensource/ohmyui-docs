---
description: Lightbox of OhMyUI! for Angular, React and Flutter, images over the whole page, one at a time, with zoom and thumbnails.
components: [Lightbox]
---

<script setup>
import examples from '../.vitepress/generated/lightbox.json';
</script>

# Lightbox

Images over the whole page, one at a time, to look at them closely.

<Example :html="examples.basic" layout="screen" />

::: code-group

```ts [Angular]
import { Component } from '@angular/core';
import {
  ButtonComponent,
  LightboxComponent,
  type LightboxImage,
} from '@ohmyopensource/ohmyui-angular';

@Component({
  selector: 'app-photos',
  imports: [ButtonComponent, LightboxComponent],
  template: `
    <ohmyui-button label="Open the photos" (clicked)="isOpen = true" />
    <ohmyui-lightbox
      label="Photos of the campus"
      [images]="photos"
      [(visible)]="isOpen"
    />
  `,
})
export class PhotosComponent {
  isOpen = false;
  readonly photos: LightboxImage[] = [
    {
      src: '/examples/campus.svg',
      alt: 'The entrance of the campus',
      caption: 'The entrance, from the square',
    },
    { src: '/examples/library.svg', alt: 'The shelves of the library' },
    { src: '/examples/lake.svg', alt: 'The lake behind the campus' },
  ];
}
```

```tsx [React]
<OhmyuiButton label="Open the photos" onClicked={() => setIsOpen(true)} />
<OhmyuiLightbox
  label="Photos of the campus"
  images={[
    {
      src: '/examples/campus.svg',
      alt: 'The entrance of the campus',
      caption: 'The entrance, from the square',
    },
    { src: '/examples/library.svg', alt: 'The shelves of the library' },
    { src: '/examples/lake.svg', alt: 'The lake behind the campus' },
  ]}
  visible={isOpen}
  onVisibleChange={setIsOpen}
/>
```

```dart [Flutter]
OhmyuiButton(
  label: 'Open the photos',
  onPressed: () => showOhmyuiLightbox(
    context: context,
    semanticLabel: 'Photos of the campus',
    images: const <OhmyuiLightboxImage>[
      OhmyuiLightboxImage(
        image: AssetImage('assets/campus.png'),
        semanticLabel: 'The entrance of the campus',
        caption: 'The entrance, from the square',
      ),
      OhmyuiLightboxImage(
        image: AssetImage('assets/library.png'),
        semanticLabel: 'The shelves of the library',
      ),
      OhmyuiLightboxImage(
        image: AssetImage('assets/lake.png'),
        semanticLabel: 'The lake behind the campus',
      ),
    ],
  ),
);
```

:::

To open it on the image that the user pressed, set `index` on the web, and `initialIndex` in Flutter.

Big images take time to load: give a small one in `thumbnail`, for the row at the bottom. On the web `srcset` and `sizes` let the browser choose the right file for the screen.

## Zoom

The user zooms with the buttons, with a double click or a double tap, with two fingers, or with Ctrl and the wheel, and then drags the image. `maxZoom` is how much, four times unless you say something else. Without it set `zoomable` to false.

## Keyboard

| Key         | What it does                       |
| ----------- | ---------------------------------- |
| Left, Right | Go to the previous or next image   |
| Home, End   | Go to the first or last image      |
| +, -        | Zoom in and out                    |
| 0           | Shows the whole image again        |
| Escape      | Closes it and gives the focus back |

## Options

<!--@include: ../.vitepress/generated/lightbox.md-->
