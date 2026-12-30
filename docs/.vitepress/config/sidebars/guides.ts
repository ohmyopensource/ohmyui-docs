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
 * @file guides.ts
 * @description Sidebar of the pages in `guides`.
 */

import type { DefaultTheme } from 'vitepress';

export const guidesSidebar: DefaultTheme.SidebarMulti = {
  '/guides/': [
    {
      text: 'Guides',
      items: [
        { text: 'Colors and fonts', link: '/guides/colors' },
        { text: 'Dark theme', link: '/guides/dark-theme' },
        { text: 'Icons', link: '/guides/icons' },
        { text: 'Languages', link: '/guides/languages' },
        { text: 'Forms', link: '/guides/forms' },
        { text: 'Accessibility', link: '/guides/accessibility' },
      ],
    },
  ],
};
