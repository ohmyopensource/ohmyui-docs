<!--
  Written in 2026 by The OhMyOpenSource! Authors

  To the extent possible under law, the authors have dedicated all copyright
  and related and neighboring rights to this file to the public domain
  worldwide. This file is distributed without any warranty. See
  https://creativecommons.org/publicdomain/zero/1.0/.

  SPDX-License-Identifier: CC0-1.0
-->

<!--
  @file Example.vue
  @description A component as it looks, above the code that draws it. It is a
  picture made with the HTML and the styles of the component: it does not react.
-->

<script setup lang="ts">
withDefaults(
  defineProps<{
    /** HTML of the example, which `pnpm docs:generate` writes. */
    html: string;
    /**
     * Place of the items: in a row with their own width, in columns, or one
     * below the other, with the width of a form or the full one. With `screen`
     * the example is the screen that a modal covers.
     */
    layout?: 'row' | 'columns' | 'stack' | 'full' | 'screen';
    /** Whether the menus and the dialogs are open, below their buttons. */
    open?: boolean;
  }>(),
  { layout: 'row' },
);
</script>

<template>
  <div
    :class="[
      'example',
      'vp-raw',
      `example--${layout}`,
      { 'example--open': open },
    ]"
    inert
    v-html="html"
  />
</template>

<style>
.example {
  --ohmyui-font-family-heading: var(--site-font-family-heading);
  --ohmyui-font-family-body: var(--vp-font-family-base);
  /* Keep the layers of the component under the ones of the site. */
  isolation: isolate;
  overflow: hidden;
  margin-top: 16px;
  padding: 32px 24px;
  border: 1px solid var(--vp-c-divider);
  border-bottom: none;
  border-radius: 8px 8px 0 0;
  color: var(--ohmyui-color-text-default);
  background-color: var(--ohmyui-color-surface-default);
}

.example--row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.example--columns {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 180px));
  align-items: center;
  justify-content: center;
  justify-items: center;
  gap: 16px;
}

.example--stack {
  display: grid;
  grid-template-columns: minmax(0, 360px);
  justify-content: center;
  gap: 24px;
}

.example--full {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 24px;
}

/* What has a fixed position stays inside an element with a layout of its own. */
.example--screen {
  contain: layout;
  height: 400px;
}

/* Only a script opens a menu or a dialog, and a picture does not have one. */
.example--open {
  display: grid;
  grid-template-columns: minmax(0, max-content);
  justify-content: center;
  gap: 8px;
}

.example--open :is([popover], dialog) {
  position: static;
  display: block;
  max-width: 100%;
  margin: 0;
}

.example--open dialog {
  display: flex;
  flex-direction: column;
}

.example--open [popover] [popover] {
  display: none;
}

/* A tooltip is above its control. */
.example--open:has([role='tooltip']) {
  justify-items: center;
}

.example--open [role='tooltip'] {
  order: -1;
}

.example + .vp-code-group {
  margin-top: 0;
}

.example + .vp-code-group .tabs {
  border-radius: 0;
}

@media (max-width: 639px) {
  .example {
    margin-right: -24px;
    margin-left: -24px;
    border-right: none;
    border-left: none;
    border-radius: 0;
  }
}
</style>
