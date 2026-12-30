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
 * @file index.ts
 * @description Theme of the site: the default one of VitePress with the fonts
 * and the colors of OhMyUI!, and the components that the pages use.
 */

import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme-without-fonts';
import '@fontsource-variable/outfit';
import '@fontsource-variable/quicksand';
import './tokens/variables.css';
import './tokens/theme-dark.css';
import '../generated/components.css';
import './custom.css';
import Example from './components/Example.vue';
import PlatformTabs from './components/PlatformTabs.vue';
import TokenPalette from './components/TokenPalette.vue';
import TokenTable from './components/TokenTable.vue';
import TypeScale from './components/TypeScale.vue';
import { usePlatform } from './platform';

export default {
  extends: DefaultTheme,
  setup: usePlatform,
  enhanceApp({ app }) {
    app.component('Example', Example);
    app.component('PlatformTabs', PlatformTabs);
    app.component('TokenPalette', TokenPalette);
    app.component('TokenTable', TokenTable);
    app.component('TypeScale', TypeScale);
  },
} satisfies Theme;
