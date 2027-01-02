---
description: Slider of OhMyUI! for Angular, React and Flutter, for a value or a range chosen by dragging, with marks and a text for the value.
components: [Slider]
---

<script setup>
import examples from '../.vitepress/generated/slider.json';
</script>

# Slider

A slider is for a value where the position matters more than the exact number: a volume, a zoom, a budget. For an exact number use a [NumberInput](./number-input).

<Example :html="examples.basic" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-slider label="Volume" [showValue]="true" [(value)]="volume" />
```

```tsx [React]
<OhmyuiSlider
  label="Volume"
  showValue
  defaultValue={40}
  onValueChange={setVolume}
/>
```

```dart [Flutter]
OhmyuiSlider(
  label: 'Volume',
  showValue: true,
  value: volume,
  onChanged: (double value) => setState(() => volume = value),
);
```

:::

It goes from 0 to 100 by 1, unless `min`, `max` and `step` say otherwise.

## A range

With `range` there are two thumbs, and the value is a start and an end. In Flutter it is a constructor of its own, `OhmyuiSlider.range`, with a record as value. `formatValue` writes the value as people read it, also for screen readers.

<Example :html="examples.range" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-slider
  label="Price"
  [range]="true"
  [max]="500"
  [step]="10"
  [showValue]="true"
  [formatValue]="euro"
  [(value)]="price"
/>
```

```tsx [React]
<OhmyuiSlider
  label="Price"
  range
  max={500}
  step={10}
  showValue
  formatValue={(value) => `€ ${value}`}
  defaultValue={[80, 320]}
/>
```

```dart [Flutter]
OhmyuiSlider.range(
  label: 'Price',
  max: 500,
  step: 10,
  showValue: true,
  formatValue: (double value) => '€ ${value.round()}',
  value: (start: 80, end: 320),
  onChanged: changePrice,
);
```

:::

## Marks

Marks show the points that matter on the track, with or without a text.

<Example :html="examples.marks" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-slider
  label="Difficulty"
  [step]="50"
  [marks]="[
    { value: 0, label: 'Easy' },
    { value: 50, label: 'Medium' },
    { value: 100, label: 'Hard' },
  ]"
  [(value)]="difficulty"
/>
```

```tsx [React]
<OhmyuiSlider
  label="Difficulty"
  step={50}
  marks={[
    { value: 0, label: 'Easy' },
    { value: 50, label: 'Medium' },
    { value: 100, label: 'Hard' },
  ]}
  defaultValue={50}
/>
```

```dart [Flutter]
OhmyuiSlider(
  label: 'Difficulty',
  step: 50,
  marks: const <OhmyuiSliderMark>[
    OhmyuiSliderMark(0, label: 'Easy'),
    OhmyuiSliderMark(50, label: 'Medium'),
    OhmyuiSliderMark(100, label: 'Hard'),
  ],
  value: difficulty,
  onChanged: changeDifficulty,
);
```

:::

## When the user lets go

The value changes many times during a drag. To save it or to ask a server, wait for the end:

::: code-group

```html [Angular]
<ohmyui-slider label="Volume" [(value)]="volume" (committed)="save($event)" />
```

```tsx [React]
<OhmyuiSlider
  label="Volume"
  value={volume}
  onValueChange={setVolume}
  onCommitted={save}
/>
```

```dart [Flutter]
OhmyuiSlider(
  label: 'Volume',
  value: volume,
  onChanged: changeVolume,
  onChangeEnd: save,
);
```

:::

## Keyboard

The arrows move by one step, Page Up and Page Down by more, Home and End go to the limits.

## Options

<!--@include: ../.vitepress/generated/slider.md-->
