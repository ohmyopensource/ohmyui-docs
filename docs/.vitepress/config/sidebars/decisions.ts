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
 * @file decisions.ts
 * @description Sidebar of the pages in `decisions`.
 */

import type { DefaultTheme } from 'vitepress';

export const decisionsSidebar: DefaultTheme.SidebarMulti = {
  '/decisions/': [
    {
      text: 'Decisions',
      items: [
        { text: 'Overview', link: '/decisions/overview' },
        { text: 'License', link: '/decisions/license' },
        { text: 'Styles', link: '/decisions/styles' },
        { text: 'Platforms', link: '/decisions/platforms' },
        { text: 'Components', link: '/decisions/components' },
      ],
    },
  ],
};
