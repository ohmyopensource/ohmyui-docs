<!--
  Written in 2026 by The OhMyOpenSource! Authors

  To the extent possible under law, the authors have dedicated all copyright
  and related and neighboring rights to this file to the public domain
  worldwide. This file is distributed without any warranty. See
  https://creativecommons.org/publicdomain/zero/1.0/.

  SPDX-License-Identifier: CC0-1.0
-->

<!--
  @file PlatformTabs.vue
  @description Content for each platform in a tab. The tabs of a page change
  together, with the ones of its blocks of code.
-->

<script setup lang="ts">
import { nextTick, ref, useId } from 'vue';
import { choosePlatform, platform, PLATFORMS } from '../platform';

const id = useId();
const list = ref<HTMLElement>();

/** Moves to the tab before or after with the arrows. */
async function onKeydown(event: KeyboardEvent): Promise<void> {
  const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (!step) return;
  event.preventDefault();
  const count = PLATFORMS.length;
  const index = PLATFORMS.indexOf(platform.value) + step + count;
  choosePlatform(PLATFORMS[index % count]);
  await nextTick();
  list.value?.querySelector<HTMLElement>('[aria-selected="true"]')?.focus();
}
</script>

<template>
  <div class="platform-tabs">
    <div
      ref="list"
      class="list"
      role="tablist"
      aria-label="Platform"
      @keydown="onKeydown"
    >
      <button
        v-for="name in PLATFORMS"
        :id="`${id}-tab-${name}`"
        :key="name"
        class="tab"
        type="button"
        role="tab"
        :aria-selected="name === platform"
        :aria-controls="`${id}-panel-${name}`"
        :tabindex="name === platform ? 0 : -1"
        @click="choosePlatform(name)"
      >
        {{ name }}
      </button>
    </div>
    <div
      v-for="name in PLATFORMS"
      v-show="name === platform"
      :id="`${id}-panel-${name}`"
      :key="name"
      role="tabpanel"
      :aria-labelledby="`${id}-tab-${name}`"
    >
      <slot :name="name.toLowerCase()" />
    </div>
  </div>
</template>

<style scoped>
.platform-tabs {
  margin-top: 16px;
}

.list {
  display: flex;
  gap: 4px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.tab {
  margin-bottom: -1px;
  padding: 10px 14px;
  border-bottom: 2px solid transparent;
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.tab:hover {
  color: var(--vp-c-text-1);
}

.tab[aria-selected='true'] {
  border-bottom-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}
</style>
