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
 * @file contributing.ts
 * @description Sidebar of the pages in `contributing`.
 */

import type { DefaultTheme } from 'vitepress';

export const contributingSidebar: DefaultTheme.SidebarMulti = {
  '/contributing/': [
    {
      text: 'Contributing',
      items: [
        { text: 'Contribute', link: '/contributing/overview' },
        { text: 'Components', link: '/contributing/components' },
        { text: 'Tokens', link: '/contributing/tokens' },
        { text: 'Texts and languages', link: '/contributing/texts' },
      ],
    },
  ],
};
