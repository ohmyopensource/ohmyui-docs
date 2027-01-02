---
description: NumberInput of OhMyUI! for Angular, React and Flutter, a field for a number with buttons, limits, a step and a unit.
components: [NumberInput]
---

<script setup>
import examples from '../.vitepress/generated/number-input.json';
</script>

# NumberInput

A field for a number that the user can also change by steps: seats, quantities, prices. The user types freely, and the field reads the number when it loses the focus.

<Example :html="examples.basic" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-number-input label="Seats" [min]="1" [max]="10" [(value)]="seats" />
```

```tsx [React]
<OhmyuiNumberInput
  label="Seats"
  min={1}
  max={10}
  defaultValue={2}
  onValueChange={setSeats}
/>
```

```dart [Flutter]
OhmyuiNumberInput(
  label: 'Seats',
  min: 1,
  max: 10,
  value: seats,
  onChanged: (num? seats) => setState(() => this.seats = seats),
);
```

:::

The value is a number, or `null` when the field is empty. One outside the limits moves to the nearest limit.

## Decimals and units

`step` is what a press adds, and `precision` the number of decimals. The decimals have the point or the comma of the [language](/guides/languages).

<Example :html="examples.units" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-number-input
  label="Price"
  prefix="€"
  [step]="0.5"
  [precision]="2"
  [(value)]="price"
/>
<ohmyui-number-input
  label="Weight"
  suffix="kg"
  [step]="0.1"
  [(value)]="weight"
/>
```

```tsx [React]
<OhmyuiNumberInput label="Price" prefix="€" step={0.5} precision={2} defaultValue={12.5} />
<OhmyuiNumberInput label="Weight" suffix="kg" step={0.1} defaultValue={3.2} />
```

```dart [Flutter]
OhmyuiNumberInput(
  label: 'Price',
  prefix: '€',
  step: 0.5,
  precision: 2,
  value: price,
  onChanged: changePrice,
);
OhmyuiNumberInput(
  label: 'Weight',
  suffix: 'kg',
  step: 0.1,
  value: weight,
  onChanged: changeWeight,
);
```

:::

## Buttons

The buttons are on the sides, easy to press with a finger. At the `end` they take less space, and with `none` only the keyboard changes the value.

<Example :html="examples.controls" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-number-input label="At the end" controls="end" [(value)]="seats" />
<ohmyui-number-input
  label="Without buttons"
  controls="none"
  [(value)]="seats"
/>
```

```tsx [React]
<OhmyuiNumberInput label="At the end" controls="end" defaultValue={2} />
<OhmyuiNumberInput label="Without buttons" controls="none" defaultValue={2} />
```

```dart [Flutter]
OhmyuiNumberInput(
  label: 'At the end',
  controls: .end,
  value: seats,
  onChanged: changeSeats,
);
OhmyuiNumberInput(
  label: 'Without buttons',
  controls: .none,
  value: seats,
  onChanged: changeSeats,
);
```

:::

## Keyboard

| Key                | What it does                        |
| ------------------ | ----------------------------------- |
| Up, Down           | Adds or takes away one step         |
| Page Up, Page Down | Adds or takes away ten steps        |
| Home, End          | Goes to the lowest or highest value |
| Enter              | Reads the typed number              |

## Options

<!--@include: ../.vitepress/generated/number-input.md-->
