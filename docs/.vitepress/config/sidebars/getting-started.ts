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
 * @file getting-started.ts
 * @description Sidebar of the pages in `getting-started`.
 */

import type { DefaultTheme } from 'vitepress';

export const gettingStartedSidebar: DefaultTheme.SidebarMulti = {
  '/getting-started/': [
    {
      text: 'Getting started',
      items: [
        { text: 'Introduction', link: '/getting-started/introduction' },
        { text: 'Angular', link: '/getting-started/angular' },
        { text: 'React', link: '/getting-started/react' },
        { text: 'Flutter', link: '/getting-started/flutter' },
      ],
    },
  ],
};
