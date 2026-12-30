<!--
  Written in 2026 by The OhMyOpenSource! Authors

  To the extent possible under law, the authors have dedicated all copyright
  and related and neighboring rights to this file to the public domain
  worldwide. This file is distributed without any warranty. See
  https://creativecommons.org/publicdomain/zero/1.0/.

  SPDX-License-Identifier: CC0-1.0
-->

<!--
  @file TypeScale.vue
  @description Table of the typography scale: each style drawn at its smallest
  size, with its sizes, weight, line height and letter spacing.
-->

<script setup lang="ts">
import { tokensLike } from '../tokens';

/** Value of a token of the scale, or an empty text when it does not exist. */
function valueOf(name: string): string {
  return tokensLike(`typescale-${name}`)[0]?.light ?? '';
}

const styles = tokensLike('typescale-.+-weight').map((token) => {
  const name = token.name.replace(/^typescale-|-weight$/g, '');
  const min = valueOf(`${name}-size-min`);
  return {
    name,
    size: min
      ? `${min} to ${valueOf(`${name}-size-max`)}`
      : valueOf(`${name}-size`),
    weight: token.light,
    lineHeight: valueOf(`${name}-line-height`),
    letterSpacing: valueOf(`${name}-letter-spacing`),
    sample: {
      fontSize: min || valueOf(`${name}-size`),
      fontWeight: token.light,
      letterSpacing: valueOf(`${name}-letter-spacing`),
    },
  };
});
</script>

<template>
  <table>
    <thead>
      <tr>
        <th>Style</th>
        <th>Size</th>
        <th>Weight</th>
        <th>Line height</th>
        <th>Letter spacing</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="style in styles" :key="style.name">
        <td class="sample" :style="style.sample">{{ style.name }}</td>
        <td>{{ style.size }}</td>
        <td>{{ style.weight }}</td>
        <td>{{ style.lineHeight }}</td>
        <td>{{ style.letterSpacing }}</td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
td {
  white-space: nowrap;
}

.sample {
  font-family: var(--site-font-family-heading);
  line-height: 1.2;
}
</style>
