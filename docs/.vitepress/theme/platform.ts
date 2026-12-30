/**
 * Written in 2026 by The OhMyOpenSource! Authors
 *
 * To the extent possible under law, the authors have dedicated all copyright
 * and related and neighboring rights to this file to the public domain
 * worldwide. This file is distributed without any warranty. See
 * https://creativecommons.org/publicdomain/zero/1.0/.
 *
 * SPDX-License-Identifier: CC0-1.0
 */

/**
 * @file platform.ts
 * @description Platform that the reader chooses. The choice moves the tabs of
 * every example and of every table, and stays for the next visit.
 */

import { onContentUpdated } from 'vitepress';
import { onMounted, ref } from 'vue';

/** Platforms of OhMyUI!, with the names that the tabs have. */
export const PLATFORMS = ['Angular', 'React', 'Flutter'] as const;

/** A platform of OhMyUI!. */
export type Platform = (typeof PLATFORMS)[number];

const STORAGE_KEY = 'ohmyui-docs-platform';

/** The chosen platform. */
export const platform = ref<Platform>('Angular');

/**
 * Changes the platform on the whole site.
 *
 * @param choice The new platform.
 */
export function choosePlatform(choice: Platform): void {
  platform.value = choice;
  showPlatform();
  try {
    localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // Without a storage the choice lasts until the page is closed.
  }
}

/** Keeps the blocks of code on the chosen platform, from the setup of the site. */
export function usePlatform(): void {
  onContentUpdated(showPlatform);
  onMounted(() => {
    const saved = PLATFORMS.find((name) => name === savedPlatform());
    if (saved) platform.value = saved;
    showPlatform();
    window.addEventListener('click', (event) => {
      const input = event.target;
      if (!(input instanceof HTMLInputElement)) return;
      if (!input.matches('.vp-code-group input')) return;
      const title = input.labels?.[0]?.textContent?.trim();
      const choice = PLATFORMS.find((name) => name === title);
      if (choice) choosePlatform(choice);
    });
  });
}

function savedPlatform(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

/** Shows the tab of the platform in each group of blocks of code that has it. */
function showPlatform(): void {
  const titles =
    platform.value === 'Flutter' ? ['Flutter'] : [platform.value, 'Web'];
  for (const group of document.querySelectorAll('.vp-code-group')) {
    const inputs = Array.from(group.querySelectorAll('input'));
    const index = inputs.findIndex((input) =>
      titles.includes(input.labels?.[0]?.textContent?.trim() ?? ''),
    );
    if (index < 0) continue;
    inputs[index].checked = true;
    const blocks = Array.from(group.querySelector('.blocks')?.children ?? []);
    blocks.forEach((block, position) => {
      block.classList.toggle('active', position === index);
    });
  }
}
