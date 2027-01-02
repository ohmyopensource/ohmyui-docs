---
description: Seven ready cards of OhMyUI! for Angular, React and Flutter, for a title, a number, a state, a link, a person and a review.
components:
  [CardSimple, CardMinimal, CardNav, CardStat, CardStatus, CardTeam, CardReview]
---

<script setup>
import examples from '../.vitepress/generated/ready-cards.json';
</script>

# Ready cards

Seven cards with a content that comes back in many applications. Each one is a [Card](./card), with the same colors, spaces and shadows.

| Card        | For                                               |
| ----------- | ------------------------------------------------- |
| CardSimple  | An icon above a title and a text                  |
| CardMinimal | An icon next to a title and a short text          |
| CardNav     | A link or a button to another page, with an arrow |
| CardStat    | A number, and how it changes                      |
| CardStatus  | How something went, or what needs attention       |
| CardTeam    | A person and their role                           |
| CardReview  | What someone thinks, with the stars               |

## Title and text

<Example :html="examples.text" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-card-simple
  title="Exam plan"
  body="Choose the exams of the year and the dates."
  [icon]="bookIcon"
/>
<ohmyui-card-minimal
  title="Degree"
  subtitle="Computer science"
  [icon]="degreeIcon"
/>
```

```tsx [React]
<OhmyuiCardSimple
  icon={<BookOpen />}
  title="Exam plan"
  body="Choose the exams of the year and the dates."
/>
<OhmyuiCardMinimal
  icon={<GraduationCap />}
  title="Degree"
  subtitle="Computer science"
/>
```

```dart [Flutter]
const OhmyuiCardSimple(
  icon: Icon(OhmyuiIcons.bookOpen),
  title: 'Exam plan',
  body: 'Choose the exams of the year and the dates.',
);
const OhmyuiCardMinimal(
  icon: Icon(OhmyuiIcons.graduationCap),
  title: 'Degree',
  subtitle: 'Computer science',
);
```

:::

Below the text there is room for a content of your own, such as a button: put it inside the card, or in its `child` in Flutter. CardStatus and CardTeam have it too.

## Link to a page

<Example :html="examples.nav" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-card-nav
  title="Settings"
  subtitle="Language, theme and notifications"
  mode="link-internal"
  href="/settings"
  [icon]="settingsIcon"
/>
```

```tsx [React]
<OhmyuiCardNav
  icon={<Settings />}
  title="Settings"
  subtitle="Language, theme and notifications"
  mode="link-internal"
  href="/settings"
/>
```

```dart [Flutter]
const OhmyuiCardNav(
  icon: Icon(OhmyuiIcons.settings),
  title: 'Settings',
  subtitle: 'Language, theme and notifications',
  href: '/settings',
);
```

:::

Without an `href` it is a button: listen to `clicked`, or to `onClicked` in React, and in Flutter give it an `onPressed`.

## Number

<Example :html="examples.stat" />

::: code-group

```html [Angular]
<ohmyui-card-stat
  value="28.4"
  suffix="/30"
  label="Average grade"
  [trend]="{ direction: 'up', value: '+0.3' }"
/>
<ohmyui-card-stat
  value="126"
  label="Credits"
  variant="primary"
  [icon]="degreeIcon"
/>
```

```tsx [React]
<OhmyuiCardStat
  value="28.4"
  suffix="/30"
  label="Average grade"
  trend={{ direction: 'up', value: '+0.3' }}
/>
<OhmyuiCardStat
  icon={<GraduationCap />}
  value="126"
  label="Credits"
  variant="primary"
/>
```

```dart [Flutter]
const OhmyuiCardStat(
  value: '28.4',
  suffix: '/30',
  label: 'Average grade',
  trend: .new(direction: .up, value: '+0.3'),
);
const OhmyuiCardStat(
  icon: Icon(OhmyuiIcons.graduationCap),
  value: '126',
  label: 'Credits',
  variant: .primary,
);
```

:::

Write the number as the user reads it, with its separators. Screen readers say also whether it goes up or down.

## State

<Example :html="examples.status" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-card-status
  variant="warning"
  title="Payment due"
  description="The second instalment is due on 31 October."
/>
```

```tsx [React]
<OhmyuiCardStatus
  variant="warning"
  title="Payment due"
  description="The second instalment is due on 31 October."
/>
```

```dart [Flutter]
const OhmyuiCardStatus(
  variant: .warning,
  title: 'Payment due',
  description: 'The second instalment is due on 31 October.',
);
```

:::

It is a part of the page, and screen readers do not read it by themselves. For a message that appears while the user works, use an [Alert](./alert).

## People

<Example :html="examples.people" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-card-team
  description="She teaches Algorithms and follows the theses."
  [member]="{ name: 'Anna Ricci', role: 'Professor' }"
/>
<ohmyui-card-review
  body="Clear lessons and a lot of practice."
  [rating]="4.5"
  [reviewer]="{ name: 'Giulia Serra', detail: 'Computer science' }"
/>
```

```tsx [React]
<OhmyuiCardTeam
  member={{ name: 'Anna Ricci', role: 'Professor' }}
  description="She teaches Algorithms and follows the theses."
/>
<OhmyuiCardReview
  rating={4.5}
  body="Clear lessons and a lot of practice."
  reviewer={{ name: 'Giulia Serra', detail: 'Computer science' }}
/>
```

```dart [Flutter]
const OhmyuiCardTeam(
  member: .new(name: 'Anna Ricci', role: 'Professor'),
  description: 'She teaches Algorithms and follows the theses.',
);
const OhmyuiCardReview(
  rating: 4.5,
  body: 'Clear lessons and a lot of practice.',
  reviewer: .new(name: 'Giulia Serra', detail: 'Computer science'),
);
```

:::

A photo goes in `avatarSrc`, or in `image` in Flutter. Without one the card shows the initials, as an [Avatar](./avatar). To ask for a rating, use [Rating](./rating).

## Options

<!--@include: ../.vitepress/generated/ready-cards.md-->
