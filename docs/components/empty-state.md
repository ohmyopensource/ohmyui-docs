---
description: EmptyState of OhMyUI! for Angular, React and Flutter, a message in place of a list, a table or a search without results.
components: [EmptyState]
---

<script setup>
import examples from '../.vitepress/generated/empty-state.json';
</script>

# EmptyState

A message in place of a content that is not there: a list without items, a search without results. Say why it is empty and what the user can do.

<Example :html="examples.basic" layout="full" />

::: code-group

```html [Angular]
<ohmyui-empty-state
  title="No exam found"
  description="Check the spelling, or look for the professor."
  variant="neutral"
  [icon]="searchIcon"
>
  <ohmyui-button
    ohmyuiEmptyStateActions
    label="Clear the search"
    variant="outline"
    (clicked)="clear()"
  />
</ohmyui-empty-state>
```

```tsx [React]
<OhmyuiEmptyState
  icon={<SearchX />}
  title="No exam found"
  description="Check the spelling, or look for the professor."
  variant="neutral"
  actions={
    <OhmyuiButton
      label="Clear the search"
      variant="outline"
      onClicked={clear}
    />
  }
/>
```

```dart [Flutter]
OhmyuiEmptyState(
  icon: const Icon(OhmyuiIcons.searchX),
  title: 'No exam found',
  description: 'Check the spelling, or look for the professor.',
  variant: .neutral,
  actions: <Widget>[
    OhmyuiButton(
      label: 'Clear the search',
      variant: .outline,
      onPressed: clear,
    ),
  ],
);
```

:::

The icon is an inbox unless you choose another one, and null leaves it out. How to choose and pass an icon is in [Icons](/guides/icons).

## A place to fill

With `dashed` the area has a border, as an empty place that waits for something. `size` changes the icon and the texts.

<Example :html="examples.dashed" layout="full" />

::: code-group

```html [Angular]
<ohmyui-empty-state
  title="No documents yet"
  description="Upload your identity card to complete the enrollment."
  appearance="dashed"
  size="sm"
>
  <ohmyui-button ohmyuiEmptyStateActions label="Upload" size="sm" />
</ohmyui-empty-state>
```

```tsx [React]
<OhmyuiEmptyState
  title="No documents yet"
  description="Upload your identity card to complete the enrollment."
  appearance="dashed"
  size="sm"
  actions={<OhmyuiButton label="Upload" size="sm" />}
/>
```

```dart [Flutter]
OhmyuiEmptyState(
  title: 'No documents yet',
  description: 'Upload your identity card to complete the enrollment.',
  appearance: .dashed,
  size: .sm,
  actions: <Widget>[
    OhmyuiButton(label: 'Upload', size: .sm, onPressed: uploadFile),
  ],
);
```

:::

## Screen readers

The title is a heading of level 3. Change `headingLevel` when the page needs another one: see [Accessibility](/guides/accessibility). After a search, tell also how many results there are, in a text that screen readers read by themselves.

## Options

<!--@include: ../.vitepress/generated/empty-state.md-->
