<!--
  Written in 2026 by The OhMyOpenSource! Authors

  To the extent possible under law, the authors have dedicated all copyright
  and related and neighboring rights to this file to the public domain
  worldwide. This file is distributed without any warranty. See
  https://creativecommons.org/publicdomain/zero/1.0/.

  SPDX-License-Identifier: CC0-1.0
-->

<!--
  @file TokenTable.vue
  @description Table of design tokens: a sample, the names on the web and in
  Flutter, and the value, or the two values when the dark theme has its own.
-->

<script setup lang="ts">
import { computed } from 'vue';
import { tokensLike } from '../tokens';

const props = defineProps<{
  /** Regular expression for the names of the tokens, without `--ohmyui-`. */
  tokens: string;
  /** What to draw next to each token. */
  sample?: 'color' | 'size' | 'radius' | 'shadow' | 'font-size' | 'font-weight';
}>();

const rows = computed(() => tokensLike(props.tokens));
const themes = computed<('light' | 'dark')[]>(() =>
  rows.value.some((token) => token.light !== token.dark)
    ? ['light', 'dark']
    : ['light'],
);
const hasSample = computed(() => props.sample && props.sample !== 'color');

/** Style of the sample of a token, which the page draws with its value. */
function sampleStyle(name: string): Record<string, string> {
  const value = `var(--ohmyui-${name})`;
  switch (props.sample) {
    case 'size':
      return { width: value };
    case 'radius':
      return { borderRadius: value };
    case 'shadow':
      return { boxShadow: value };
    case 'font-size':
      return { fontSize: value };
    case 'font-weight':
      return { fontWeight: value };
    default:
      return {};
  }
}
</script>

<template>
  <table>
    <thead>
      <tr>
        <th v-if="hasSample">Sample</th>
        <th>Token</th>
        <th>{{ themes.length > 1 ? 'Light' : 'Value' }}</th>
        <th v-if="themes.length > 1">Dark</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="token in rows" :key="token.name">
        <td v-if="hasSample">
          <span
            :class="['sample', `sample--${sample}`]"
            :style="sampleStyle(token.name)"
            aria-hidden="true"
            >{{ sample?.startsWith('font') ? 'Aa' : '' }}</span
          >
        </td>
        <td>
          <code>--ohmyui-{{ token.name }}</code>
          <span v-if="token.dartName" class="dart">{{ token.dartName }}</span>
        </td>
        <td v-for="theme in themes" :key="theme">
          <span
            v-if="sample === 'color'"
            class="swatch"
            :style="{ background: token[theme] }"
            aria-hidden="true"
          />
          {{ token[theme] }}
        </td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
td {
  white-space: nowrap;
}

.dart {
  display: block;
  margin-top: 4px;
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  color: var(--vp-c-text-2);
}

.swatch {
  display: inline-block;
  width: 20px;
  height: 20px;
  margin-right: 6px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  vertical-align: middle;
}

.sample {
  display: inline-block;
  vertical-align: middle;
}

.sample--size {
  height: 12px;
  background: var(--vp-c-brand-1);
}

.sample--radius {
  width: 56px;
  height: 40px;
  border: 2px solid var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.sample--shadow {
  width: 56px;
  height: 40px;
  margin: 12px;
  border-radius: var(--ohmyui-radius-md);
  background: var(--vp-c-bg-elv);
}

.sample--font-size,
.sample--font-weight {
  font-family: var(--site-font-family-heading);
  line-height: 1;
}

.sample--font-weight {
  font-size: 24px;
}
</style>
