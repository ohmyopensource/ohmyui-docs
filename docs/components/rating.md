---
description: Rating of OhMyUI! for Angular, React and Flutter, stars or other icons to give a rating or to show an average.
components: [Rating]
---

<script setup>
import examples from '../.vitepress/generated/rating.json';
</script>

# Rating

Stars that ask for a rating, or show the average of many.

<Example :html="examples.basic" />

::: code-group

```html [Angular]
<ohmyui-rating label="How was the course?" [(value)]="rating" />
```

```tsx [React]
<OhmyuiRating
  label="How was the course?"
  defaultValue={4}
  onValueChange={setRating}
/>
```

```dart [Flutter]
OhmyuiRating(
  label: 'How was the course?',
  value: rating,
  onChanged: (double? value) => setState(() => rating = value),
);
```

:::

Without a rating the value is `null`, not 0. A second press on the same star takes the rating away, unless `clearable` is off.

## Halves and texts

`allowHalf` makes a value of the first half of each star. `labels` gives a name to the values, which helps people to give them the same meaning.

<Example :html="examples.labels" />

::: code-group

```html [Angular]
<ohmyui-rating
  label="Difficulty"
  [allowHalf]="true"
  [labels]="['Very easy', 'Easy', 'Medium', 'Hard', 'Very hard']"
  [(value)]="difficulty"
/>
```

```tsx [React]
<OhmyuiRating
  label="Difficulty"
  allowHalf
  labels={['Very easy', 'Easy', 'Medium', 'Hard', 'Very hard']}
  defaultValue={3.5}
/>
```

```dart [Flutter]
OhmyuiRating(
  label: 'Difficulty',
  allowHalf: true,
  labels: const <String>['Very easy', 'Easy', 'Medium', 'Hard', 'Very hard'],
  value: difficulty,
  onChanged: changeDifficulty,
);
```

:::

## An average

With `readonly` the rating only shows a value, with any part of a star filled. In Flutter it is a constructor of its own, `OhmyuiRating.readOnly`.

<Example :html="examples.average" />

::: code-group

```html [Angular]
<ohmyui-rating
  ariaLabel="Average of the reviews"
  [value]="4.3"
  [readonly]="true"
  [showValue]="true"
/>
```

```tsx [React]
<OhmyuiRating
  ariaLabel="Average of the reviews"
  value={4.3}
  readonly
  showValue
/>
```

```dart [Flutter]
const OhmyuiRating.readOnly(
  semanticLabel: 'Average of the reviews',
  value: 4.3,
  showValue: true,
);
```

:::

## Another icon

Any [icon](/guides/icons) can take the place of the star, and `variant` changes its color.

<Example :html="examples.icon" />

::: code-group

```ts [Angular]
import { Component } from '@angular/core';
import { LucideHeart } from '@lucide/angular';
import { RatingComponent } from '@ohmyopensource/ohmyui-angular';

@Component({
  selector: 'app-mood',
  imports: [RatingComponent],
  template: `
    <ohmyui-rating
      label="How do you like it?"
      variant="error"
      size="lg"
      [icon]="heart"
      [(value)]="mood"
    />
  `,
})
export class MoodComponent {
  readonly heart = LucideHeart.icon;
  mood: number | null = null;
}
```

```tsx [React]
<OhmyuiRating
  label="How do you like it?"
  variant="error"
  size="lg"
  icon={<Heart />}
  defaultValue={3}
/>
```

```dart [Flutter]
OhmyuiRating(
  label: 'How do you like it?',
  variant: .error,
  size: .lg,
  icon: const Icon(OhmyuiIcons.heart),
  value: mood,
  onChanged: changeMood,
);
```

:::

## Keyboard

Tab reaches the rating, the arrows change it, and Space on the current value takes it away.

## Options

<!--@include: ../.vitepress/generated/rating.md-->
