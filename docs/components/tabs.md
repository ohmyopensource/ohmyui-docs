---
description: Tabs of OhMyUI! for Angular, React and Flutter, to switch between views of the same page, in four styles, also vertical.
components: [Tabs]
---

<script setup>
import examples from '../.vitepress/generated/tabs.json';
</script>

# Tabs

Tabs switch between views of the same page, one at a time. The component draws the tabs and tells which one is active; the content below is yours.

<Example :html="examples.basic" layout="full" />

::: code-group

```ts [Angular]
import { Component } from '@angular/core';
import { TabsComponent, type TabItem } from '@ohmyopensource/ohmyui-angular';

@Component({
  selector: 'app-course-tabs',
  imports: [TabsComponent],
  template: `
    <ohmyui-tabs
      ariaLabel="Course"
      [tabs]="tabs"
      [activeTab]="active"
      (tabChange)="active = $event"
    />
    @switch (active) {
      @case ('lessons') {
        <p>The lessons</p>
      }
      @case ('exams') {
        <p>The exams</p>
      }
    }
  `,
})
export class CourseTabsComponent {
  readonly tabs: TabItem[] = [
    { id: 'lessons', label: 'Lessons' },
    { id: 'exams', label: 'Exams', badge: 3 },
    { id: 'archive', label: 'Archive', disabled: true },
  ];
  active = 'lessons';
}
```

```tsx [React]
<OhmyuiTabs
  ariaLabel="Course"
  tabs={[
    { id: 'lessons', label: 'Lessons' },
    { id: 'exams', label: 'Exams', badge: 3 },
    { id: 'archive', label: 'Archive', disabled: true },
  ]}
  defaultActiveTab="lessons"
  onTabChange={setActive}
/>
```

```dart [Flutter]
Column(
  children: <Widget>[
    OhmyuiTabs(
      semanticLabel: 'Course',
      tabs: const <OhmyuiTab>[
        OhmyuiTab(id: 'lessons', label: 'Lessons'),
        OhmyuiTab(id: 'exams', label: 'Exams', badge: '3'),
        OhmyuiTab(id: 'archive', label: 'Archive', disabled: true),
      ],
      activeTab: active,
      onChanged: (String id) => setState(() => active = id),
    ),
    if (active == 'lessons') const Lessons() else const Exams(),
  ],
);
```

:::

Keep the labels to one or two words, and do not hide behind a tab what the user has to compare with another one. For a choice that changes how the same content looks, use a [ToggleGroup](./toggle-group).

## Styles

<Example :html="examples.styles" layout="full" />

::: code-group

```html [Angular]
<ohmyui-tabs tabStyle="pill" [tabs]="tabs" [activeTab]="active" />
<ohmyui-tabs tabStyle="card" [tabs]="tabs" [activeTab]="active" />
<ohmyui-tabs tabStyle="underline" [tabs]="tabs" [activeTab]="active" />
```

```tsx [React]
<OhmyuiTabs
  tabStyle="pill"
  tabs={[
    { id: 'lessons', label: 'Lessons' },
    { id: 'exams', label: 'Exams' },
  ]}
  defaultActiveTab="lessons"
/>
<OhmyuiTabs
  tabStyle="card"
  tabs={[
    { id: 'lessons', label: 'Lessons' },
    { id: 'exams', label: 'Exams' },
  ]}
  defaultActiveTab="lessons"
/>
<OhmyuiTabs
  tabStyle="underline"
  tabs={[
    { id: 'lessons', label: 'Lessons' },
    { id: 'exams', label: 'Exams' },
  ]}
  defaultActiveTab="lessons"
/>
```

```dart [Flutter]
OhmyuiTabs(tabStyle: .pill, tabs: tabs, activeTab: active, onChanged: open);
OhmyuiTabs(tabStyle: .card, tabs: tabs, activeTab: active, onChanged: open);
OhmyuiTabs(
  tabStyle: .underline,
  tabs: tabs,
  activeTab: active,
  onChanged: open,
);
```

:::

`fullWidth` makes the tabs share the width of the container, and `vertical` puts them one below the other.

## Keyboard

| Key         | What it does                                          |
| ----------- | ----------------------------------------------------- |
| Tab         | Goes to the active tab, then to the content           |
| Left, Right | Open the previous or next tab; Up, Down when vertical |
| Home, End   | Open the first or last tab                            |

A tab opens as soon as the focus is on it. If its content takes time to load, show that it is loading and do not block the keyboard.

## Options

<!--@include: ../.vitepress/generated/tabs.md-->
