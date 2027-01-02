---
description: Skeleton of OhMyUI! for Angular, React and Flutter, gray shapes in place of the content that is loading, also ready for cards and lists.
components: [Skeleton, SkeletonCard, SkeletonListItem, SkeletonStat, SkeletonIf]
---

<script setup>
import examples from '../.vitepress/generated/skeleton.json';
</script>

# Skeleton

Gray shapes in place of the content that is loading. The page has its final layout from the start, and nothing jumps when the content arrives.

<Example :html="examples.basic" layout="stack" />

::: code-group

```html [Angular]
<p *ohmyuiSkeleton="isLoading">{{ course.description }}</p>
```

```tsx [React]
<div>
  {isLoading ? <OhmyuiSkeleton count={3} /> : <p>{course.description}</p>}
</div>
```

```dart [Flutter]
isLoading ? const OhmyuiSkeleton(count: 3) : OhmyuiText(course.description);
```

:::

In Angular the directive `SkeletonIfDirective` swaps the two: without anything else it shows three lines of text. For other shapes give it a template: `*ohmyuiSkeleton="isLoading; skeleton: card"`, where `card` is an `ng-template` with them.

Show a skeleton for what takes more than a moment. When the content arrives almost at once, shapes that appear and go away are worse than nothing.

## Shapes

<Example :html="examples.shapes" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-skeleton variant="text" />
<ohmyui-skeleton variant="circle" />
<ohmyui-skeleton variant="rect" size="sm" />
<ohmyui-skeleton variant="button" />
<ohmyui-skeleton variant="badge" rounded="full" />
```

```tsx [React]
<OhmyuiSkeleton variant="text" />
<OhmyuiSkeleton variant="circle" />
<OhmyuiSkeleton variant="rect" size="sm" />
<OhmyuiSkeleton variant="button" />
<OhmyuiSkeleton variant="badge" rounded="full" />
```

```dart [Flutter]
const OhmyuiSkeleton(variant: .text);
const OhmyuiSkeleton(variant: .circle);
const OhmyuiSkeleton(variant: .rect, size: .sm);
const OhmyuiSkeleton(variant: .button);
const OhmyuiSkeleton(variant: .badge, rounded: .full);
```

:::

`width` and `height` give a shape the exact size of what it stands for. In Flutter `widthFactor` is a part of the width of the container, such as 0.5.

## Ready ones

Three skeletons are already composed: a card, a row of a list and a card with a number.

<Example :html="examples.ready" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-skeleton-list-item />
<ohmyui-skeleton-card />
<ohmyui-skeleton-stat />
```

```tsx [React]
<OhmyuiSkeletonListItem />
<OhmyuiSkeletonCard />
<OhmyuiSkeletonStat />
```

```dart [Flutter]
const OhmyuiSkeletonListItem();
const OhmyuiSkeletonCard();
const OhmyuiSkeletonStat();
```

:::

## Animation

`shimmer` is a light that crosses the shapes, `wave` a wider one, and with `pulse` they fade. `none` keeps them still, and `spinner` puts a [Spinner](./spinner) in their place.

## Screen readers

Each skeleton says "Loading content" once, in the language of the application. When you put more of them together, let only one speak and hide the others: `aria-hidden="true"` in Angular, `ariaHidden` in React, an `ExcludeSemantics` around them in Flutter.

## Options

<!--@include: ../.vitepress/generated/skeleton.md-->
