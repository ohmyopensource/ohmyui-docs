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
 * @file tokens.ts
 * @description Sidebar of the pages in `tokens`.
 */

import type { DefaultTheme } from 'vitepress';

export const tokensSidebar: DefaultTheme.SidebarMulti = {
  '/tokens/': [
    {
      text: 'Design tokens',
      items: [
        { text: 'Overview', link: '/tokens/overview' },
        { text: 'Colors', link: '/tokens/colors' },
        { text: 'Typography', link: '/tokens/typography' },
        { text: 'Spacing and sizes', link: '/tokens/sizes' },
        { text: 'Shadows, motion, layers', link: '/tokens/effects' },
      ],
    },
  ],
};
