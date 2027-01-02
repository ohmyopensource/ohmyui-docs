---
description: Breadcrumb of OhMyUI! for Angular, React and Flutter, the path of pages that leads to the current one, also when it is long.
components: [Breadcrumb]
---

<script setup>
import examples from '../.vitepress/generated/breadcrumb.json';
</script>

# Breadcrumb

The path from the first page to the current one. It helps in an application with at least three levels; with fewer, a link to go back is enough.

<Example :html="examples.basic" layout="full" />

::: code-group

```ts [Angular]
import { Component } from '@angular/core';
import { LucideHouse } from '@lucide/angular';
import {
  BreadcrumbComponent,
  type BreadcrumbItem,
} from '@ohmyopensource/ohmyui-angular';

@Component({
  selector: 'app-path',
  imports: [BreadcrumbComponent],
  template: `<ohmyui-breadcrumb [items]="items" />`,
})
export class PathComponent {
  readonly items: BreadcrumbItem[] = [
    { label: 'Home', href: '/', icon: LucideHouse.icon, iconOnly: true },
    { label: 'Courses', href: '/courses' },
    { label: 'Algebra' },
  ];
}
```

```tsx [React]
<OhmyuiBreadcrumb
  items={[
    { label: 'Home', href: '/', icon: <House />, iconOnly: true },
    { label: 'Courses', href: '/courses' },
    { label: 'Algebra' },
  ]}
/>
```

```dart [Flutter]
const OhmyuiBreadcrumb(
  items: <OhmyuiBreadcrumbItem>[
    OhmyuiBreadcrumbItem(
      label: 'Home',
      href: '/',
      icon: Icon(OhmyuiIcons.house),
      iconOnly: true,
    ),
    OhmyuiBreadcrumbItem(label: 'Courses', href: '/courses'),
    OhmyuiBreadcrumbItem(label: 'Algebra'),
  ],
);
```

:::

The last item is the page already open, so it is a text and not a link. The others open with the router of the application, as a [Link](./link) does.

## Long paths

With more pages than `maxItems`, the middle of the path hides behind a button that shows it. `itemsBeforeCollapse` and `itemsAfterCollapse` say how many pages stay on each side.

<Example :html="examples.long" layout="full" />

::: code-group

```html [Angular]
<ohmyui-breadcrumb [items]="items" [maxItems]="4" />
```

```tsx [React]
<OhmyuiBreadcrumb
  items={[
    { label: 'Home', href: '/' },
    { label: 'Courses', href: '/courses' },
    { label: 'Mathematics', href: '/courses/mathematics' },
    { label: 'First year', href: '/courses/mathematics/1' },
    { label: 'Algebra', href: '/courses/mathematics/1/algebra' },
    { label: 'Lessons' },
  ]}
  maxItems={4}
/>
```

```dart [Flutter]
OhmyuiBreadcrumb(items: items, maxItems: 4);
```

:::

## Appearances

`plain` leaves the path on the page, `soft` puts it on a bar, `pill` makes a chip of each page. `separator` changes the sign between them.

<Example :html="examples.appearances" layout="full" />

::: code-group

```html [Angular]
<ohmyui-breadcrumb [items]="items" appearance="soft" />
<ohmyui-breadcrumb [items]="items" appearance="pill" separator="slash" />
```

```tsx [React]
<OhmyuiBreadcrumb
  items={[
    { label: 'Courses', href: '/courses' },
    { label: 'Algebra', href: '/courses/algebra' },
    { label: 'Lessons' },
  ]}
  appearance="soft"
/>
<OhmyuiBreadcrumb
  items={[
    { label: 'Courses', href: '/courses' },
    { label: 'Algebra', href: '/courses/algebra' },
    { label: 'Lessons' },
  ]}
  appearance="pill"
  separator="slash"
/>
```

```dart [Flutter]
OhmyuiBreadcrumb(items: items, appearance: .soft);
OhmyuiBreadcrumb(items: items, appearance: .pill, separator: .slash);
```

:::

## Options

<!--@include: ../.vitepress/generated/breadcrumb.md-->
