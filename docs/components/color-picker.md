---
description: ColorPicker of OhMyUI! for Angular, React and Flutter, a field for a color, typed or chosen, with suggested colors and the opacity.
components: [ColorPicker]
---

<script setup>
import examples from '../.vitepress/generated/color-picker.json';
</script>

# ColorPicker

A field for a color: the one of a course, of a label, of a brand. The user types it, or chooses it from the dialog that the button opens.

<Example :html="examples.basic" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-color-picker label="Color of the course" [(value)]="color" />
```

```tsx [React]
<OhmyuiColorPicker
  label="Color of the course"
  defaultValue="#3b82f6"
  onValueChange={setColor}
/>
```

```dart [Flutter]
OhmyuiColorPicker(
  label: 'Color of the course',
  value: color,
  onChanged: (Color? value) => setState(() => color = value),
);
```

:::

On the web the value is a text that CSS understands, and in Flutter a `Color`. The field reads every form, hex, `rgb()` and `hsl()`, and writes the one of `format`.

## Suggested colors

`swatches` shows some colors below the sliders, such as the ones of your brand. Give each one a name: a screen reader says "Blue" instead of its code.

::: code-group

```html [Angular]
<ohmyui-color-picker
  label="Color of the course"
  [swatches]="[
    { color: '#3b82f6', label: 'Blue' },
    { color: '#22c55e', label: 'Green' },
    { color: '#f59e0b', label: 'Orange' },
  ]"
  [(value)]="color"
/>
```

```tsx [React]
<OhmyuiColorPicker
  label="Color of the course"
  swatches={[
    { color: '#3b82f6', label: 'Blue' },
    { color: '#22c55e', label: 'Green' },
    { color: '#f59e0b', label: 'Orange' },
  ]}
  onValueChange={setColor}
/>
```

```dart [Flutter]
OhmyuiColorPicker(
  label: 'Color of the course',
  swatches: const <OhmyuiColorSwatch>[
    OhmyuiColorSwatch(Color(0xFF3B82F6), label: 'Blue'),
    OhmyuiColorSwatch(Color(0xFF22C55E), label: 'Green'),
    OhmyuiColorSwatch(Color(0xFFF59E0B), label: 'Orange'),
  ],
  value: color,
  onChanged: changeColor,
);
```

:::

When only the suggested colors are allowed, this is not the right component: use a [RadioGroup](./radio-group) or a [Select](./select).

## Form and opacity

`format` decides how the color is written, and `alpha` adds a slider for the opacity.

<Example :html="examples.formats" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-color-picker label="Text" format="rgb" [(value)]="text" />
<ohmyui-color-picker label="Shadow" [alpha]="true" [(value)]="shadow" />
```

```tsx [React]
<OhmyuiColorPicker label="Text" format="rgb" defaultValue="rgb(17, 24, 39)" />
<OhmyuiColorPicker label="Shadow" alpha defaultValue="#11182766" />
```

```dart [Flutter]
OhmyuiColorPicker(
  label: 'Text',
  format: .rgb,
  value: text,
  onChanged: changeText,
);
OhmyuiColorPicker(
  label: 'Shadow',
  alpha: true,
  value: shadow,
  onChanged: changeShadow,
);
```

:::

## A color from the screen

On the web the dialog has a button that picks a color from anywhere on the screen, in the browsers that can do it, such as Chrome and Edge. Turn it off with `eyeDropper`. In Flutter this needs a plugin: pass its function to `pickFromScreen`, and the button appears.

## Keyboard

| Key            | What it does                                                   |
| -------------- | -------------------------------------------------------------- |
| Enter          | Reads the typed color, or closes the dialog                    |
| Alt + Down     | Opens the dialog                                               |
| Arrows         | Change the saturation and the brightness, or the slider in use |
| Shift + arrows | Change them by more                                            |
| Escape         | Closes the dialog, and brings the last color back              |

## Options

<!--@include: ../.vitepress/generated/color-picker.md-->
