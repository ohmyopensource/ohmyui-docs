---
description: Timeline of OhMyUI! for Angular, React and Flutter, events in order along a line, with their dates and the state of a process.
components: [Timeline]
---

<script setup>
import examples from '../.vitepress/generated/timeline.json';
</script>

# Timeline

Events in order along a line: a history, or the steps of something that goes on by itself. When the user goes from a step to the next one, use a [Stepper](./stepper).

<Example :html="examples.basic" layout="full" />

::: code-group

```ts [Angular]
import { Component } from '@angular/core';
import {
  TimelineComponent,
  type TimelineItem,
} from '@ohmyopensource/ohmyui-angular';

@Component({
  selector: 'app-application-status',
  imports: [TimelineComponent],
  template: `<ohmyui-timeline ariaLabel="Application" [items]="items" />`,
})
export class ApplicationStatusComponent {
  readonly items: TimelineItem[] = [
    {
      title: 'Application sent',
      description: 'With the identity card and the grades.',
      date: '2026-10-01',
      status: 'done',
    },
    {
      title: 'Checked by the office',
      date: '2026-10-05',
      status: 'current',
    },
    { title: 'Answer', dateLabel: 'By 30 October', status: 'upcoming' },
  ];
}
```

```tsx [React]
<OhmyuiTimeline
  ariaLabel="Application"
  items={[
    {
      title: 'Application sent',
      description: 'With the identity card and the grades.',
      date: '2026-10-01',
      status: 'done',
    },
    {
      title: 'Checked by the office',
      date: '2026-10-05',
      status: 'current',
    },
    { title: 'Answer', dateLabel: 'By 30 October', status: 'upcoming' },
  ]}
/>
```

```dart [Flutter]
OhmyuiTimeline(
  semanticLabel: 'Application',
  items: <OhmyuiTimelineItem>[
    OhmyuiTimelineItem(
      title: 'Application sent',
      description: 'With the identity card and the grades.',
      date: DateTime(2026, 10, 1),
      status: .done,
    ),
    OhmyuiTimelineItem(
      title: 'Checked by the office',
      date: DateTime(2026, 10, 5),
      status: .current,
    ),
    const OhmyuiTimelineItem(
      title: 'Answer',
      dateLabel: 'By 30 October',
      status: .upcoming,
    ),
  ],
);
```

:::

The dates are written in the language of the application. `dateLabel` is for anything that is not a date, such as "Yesterday". In Flutter the time shows with `showTime`, on the web when the date has one.

Without a `status` all the events look the same, as in a history. An event can have its own `icon` and its own `variant`.

## Direction

With `horizontal` the events are in a row, and scroll when they do not fit. Use it for three or four short ones.

<Example :html="examples.horizontal" layout="full" />

::: code-group

```html [Angular]
<ohmyui-timeline orientation="horizontal" [items]="items" />
```

```tsx [React]
<OhmyuiTimeline
  orientation="horizontal"
  items={[
    { title: 'Ordered', date: '2026-10-01', icon: <ShoppingCart /> },
    { title: 'Shipped', date: '2026-10-02', icon: <Truck /> },
    { title: 'Delivered', date: '2026-10-05', icon: <House /> },
  ]}
/>
```

```dart [Flutter]
OhmyuiTimeline(
  orientation: .horizontal,
  items: <OhmyuiTimelineItem>[
    OhmyuiTimelineItem(
      title: 'Ordered',
      date: DateTime(2026, 10, 1),
      icon: const Icon(OhmyuiIcons.shoppingCart),
    ),
    OhmyuiTimelineItem(
      title: 'Shipped',
      date: DateTime(2026, 10, 2),
      icon: const Icon(OhmyuiIcons.truck),
    ),
    OhmyuiTimelineItem(
      title: 'Delivered',
      date: DateTime(2026, 10, 5),
      icon: const Icon(OhmyuiIcons.house),
    ),
  ],
);
```

:::

In a vertical timeline `align` to `alternate` puts the events on both sides of the line in turn, where there is room.

For a content of your own there is `itemTemplate` in Angular, `renderItem` in React and the `child` of an event in Flutter.

## Options

<!--@include: ../.vitepress/generated/timeline.md-->
