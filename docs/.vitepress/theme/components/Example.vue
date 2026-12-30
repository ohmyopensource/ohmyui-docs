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
     * below the other with the width of a form.
     */
    layout?: 'row' | 'columns' | 'stack';
  }>(),
  { layout: 'row' },
);
</script>

<template>
  <div
    :class="['example', 'vp-raw', `example--${layout}`]"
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
