---
description: Accordion of OhMyUI! for Angular, React and Flutter, titles that open their content, one at a time or more together.
components: [Accordion]
---

<script setup>
import examples from '../.vitepress/generated/accordion.json';
</script>

# Accordion

Titles that open their content, one at a time. Good for questions and answers, and for details that not everyone needs.

<Example :html="examples.basic" layout="full" />

::: code-group

```ts [Angular]
import { Component } from '@angular/core';
import {
  AccordionComponent,
  type AccordionItem,
} from '@ohmyopensource/ohmyui-angular';

@Component({
  selector: 'app-questions',
  imports: [AccordionComponent],
  template: `<ohmyui-accordion [items]="items" [defaultOpenIndex]="0" />`,
})
export class QuestionsComponent {
  readonly items: AccordionItem[] = [
    {
      title: 'How do I enroll in an exam?',
      content: 'Open the exam and press Enroll, up to a week before it.',
    },
    {
      title: 'Can I change my mind?',
      content: 'Yes, until the day before. After that, write to the office.',
    },
    {
      title: 'Where do I find my grades?',
      content: 'In your profile, as soon as the professor publishes them.',
    },
  ];
}
```

```tsx [React]
<OhmyuiAccordion
  defaultOpenIndex={0}
  items={[
    {
      title: 'How do I enroll in an exam?',
      content: 'Open the exam and press Enroll, up to a week before it.',
    },
    {
      title: 'Can I change my mind?',
      content: 'Yes, until the day before. After that, write to the office.',
    },
    {
      title: 'Where do I find my grades?',
      content: 'In your profile, as soon as the professor publishes them.',
    },
  ]}
/>
```

```dart [Flutter]
const OhmyuiAccordion(
  initialOpenIndexes: <int>[0],
  items: <OhmyuiAccordionItem>[
    OhmyuiAccordionItem(
      title: 'How do I enroll in an exam?',
      body: 'Open the exam and press Enroll, up to a week before it.',
    ),
    OhmyuiAccordionItem(
      title: 'Can I change my mind?',
      body: 'Yes, until the day before. After that, write to the office.',
    ),
    OhmyuiAccordionItem(
      title: 'Where do I find my grades?',
      body: 'In your profile, as soon as the professor publishes them.',
    ),
  ],
);
```

:::

With `multiple` more items stay open together. Use it when the user may want to compare them.

A closed content is easy to miss. Keep in the page what everyone has to read, and what a form needs to be sent.

## Badges and colors

<Example :html="examples.badges" layout="full" />

::: code-group

```html [Angular]
<ohmyui-accordion variant="tertiary" size="sm" [items]="items" />
```

```tsx [React]
<OhmyuiAccordion
  variant="tertiary"
  size="sm"
  items={[
    { title: 'Algorithms', content: '…', badge: '3 new' },
    { title: 'Databases', content: '…', badge: 'Closed', disabled: true },
  ]}
/>
```

```dart [Flutter]
const OhmyuiAccordion(
  variant: .tertiary,
  size: .sm,
  items: <OhmyuiAccordionItem>[
    OhmyuiAccordionItem(title: 'Algorithms', body: '…', badge: '3 new'),
    OhmyuiAccordionItem(
      title: 'Databases',
      body: '…',
      badge: 'Closed',
      disabled: true,
    ),
  ],
);
```

:::

## Content of your own

In React `content` takes any element, and in Flutter the `child` of an item any widget. In Angular write a template, which gets the item and its position:

```html
<ohmyui-accordion [items]="items" [contentTemplate]="panel" />
<ng-template #panel let-item let-index="index">
  <p>{{ item.content }}</p>
</ng-template>
```

## Keyboard

| Key          | What it does                  |
| ------------ | ----------------------------- |
| Enter, Space | Open and close the item       |
| Up, Down     | Move between the titles       |
| Home, End    | Go to the first or last title |

On the web each title is a heading for screen readers. `headingLevel` is its level, 3 unless the page needs another one.

## Options

<!--@include: ../.vitepress/generated/accordion.md-->
