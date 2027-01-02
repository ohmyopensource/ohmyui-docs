---
description: Pagination of OhMyUI! for Angular, React and Flutter, to move between the pages of a list and choose how many items to see.
components: [Pagination]
---

<script setup>
import examples from '../.vitepress/generated/pagination.json';
</script>

# Pagination

The buttons below a list that comes in pages. The component knows how many items there are, and draws the right buttons; loading the page is up to your application.

<Example :html="examples.basic" layout="full" />

::: code-group

```html [Angular]
<ohmyui-pagination
  [totalItems]="237"
  [currentPage]="page"
  [pageSize]="size"
  (pageChange)="page = $event"
  (pageSizeChange)="size = $event"
/>
```

```tsx [React]
<OhmyuiPagination
  totalItems={237}
  defaultCurrentPage={4}
  onPageChange={setPage}
  onPageSizeChange={setSize}
/>
```

```dart [Flutter]
OhmyuiPagination(
  totalItems: 237,
  currentPage: page,
  pageSize: size,
  onPageChanged: (int value) => setState(() => page = value),
  onPageSizeChanged: (int value) => setState(() => size = value),
);
```

:::

The pages start from 1. A new number of items per page also goes back to the first page, because the old one would show other items.

On a phone only the arrows and the current page stay.

## Only the pages

The choice of the items per page, the range of the items and the buttons of the first and last page can go away. `emphasis` makes the current page quieter.

<Example :html="examples.small" layout="full" />

::: code-group

```html [Angular]
<ohmyui-pagination
  emphasis="soft"
  size="sm"
  [totalItems]="80"
  [currentPage]="page"
  [showPageSizeSelector]="false"
  [showInfo]="false"
  [showFirstLast]="false"
  (pageChange)="page = $event"
/>
```

```tsx [React]
<OhmyuiPagination
  emphasis="soft"
  size="sm"
  totalItems={80}
  defaultCurrentPage={2}
  showPageSizeSelector={false}
  showInfo={false}
  showFirstLast={false}
/>
```

```dart [Flutter]
OhmyuiPagination(
  emphasis: .soft,
  size: .sm,
  totalItems: 80,
  currentPage: page,
  showPageSizeSelector: false,
  showInfo: false,
  showFirstLast: false,
  onPageChanged: changePage,
);
```

:::

## Many pages

`maxVisiblePages` is the highest number of page buttons: an ellipsis takes the place of the others. `showJumpToPage` adds a field to write the page.

<Example :html="examples.many" layout="full" />

::: code-group

```html [Angular]
<ohmyui-pagination
  [totalItems]="5000"
  [currentPage]="page"
  [maxVisiblePages]="7"
  [showJumpToPage]="true"
  [showPageSizeSelector]="false"
  (pageChange)="page = $event"
/>
```

```tsx [React]
<OhmyuiPagination
  totalItems={5000}
  defaultCurrentPage={42}
  maxVisiblePages={7}
  showJumpToPage
  showPageSizeSelector={false}
/>
```

```dart [Flutter]
OhmyuiPagination(
  totalItems: 5000,
  currentPage: page,
  maxVisiblePages: 7,
  showJumpToPage: true,
  showPageSizeSelector: false,
  onPageChanged: changePage,
);
```

:::

When a page has more than one list, give each pagination a name with `ariaLabel`, or `semanticLabel` in Flutter.

## Options

<!--@include: ../.vitepress/generated/pagination.md-->
