<!--
  Written in 2026 by The OhMyOpenSource! Authors

  To the extent possible under law, the authors have dedicated all copyright
  and related and neighboring rights to this file to the public domain
  worldwide. This file is distributed without any warranty. See
  https://creativecommons.org/publicdomain/zero/1.0/.

  SPDX-License-Identifier: CC0-1.0
-->

<!--
  @file TokenPalette.vue
  @description Steps of a palette in a row, from the lightest to the darkest,
  with a second row when the dark theme has its own.
-->

<script setup lang="ts">
import { computed } from 'vue';
import { tokensLike } from '../tokens';

const props = defineProps<{
  /** Name of the palette, such as `primary`. */
  name: string;
}>();

const steps = computed(() => tokensLike(`color-${props.name}-\\d+`));
const themes = computed<('light' | 'dark')[]>(() =>
  steps.value.some((token) => token.light !== token.dark)
    ? ['light', 'dark']
    : ['light'],
);
</script>

<template>
  <figure v-for="theme in themes" :key="theme" class="palette">
    <figcaption v-if="themes.length > 1">
      {{ theme === 'light' ? 'Light theme' : 'Dark theme' }}
    </figcaption>
    <ul>
      <li v-for="token in steps" :key="token.name">
        <span
          class="swatch"
          :style="{ background: token[theme] }"
          aria-hidden="true"
        />
        <strong>{{ token.name.split('-').at(-1) }}</strong>
        <span class="value">{{ token[theme] }}</span>
      </li>
    </ul>
  </figure>
</template>

<style scoped>
.palette {
  margin: 16px 0;
}

figcaption {
  margin-bottom: 8px;
  font-size: 14px;
  color: var(--vp-c-text-2);
}

ul {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(76px, 1fr));
  gap: 12px 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

li {
  display: flex;
  flex-direction: column;
  margin: 0;
  font-size: 13px;
  line-height: 1.5;
}

.swatch {
  height: 44px;
  margin-bottom: 6px;
  border: 1px solid var(--vp-c-divider);
  border-radius: var(--ohmyui-radius-md);
}

.value {
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  color: var(--vp-c-text-2);
}
</style>
