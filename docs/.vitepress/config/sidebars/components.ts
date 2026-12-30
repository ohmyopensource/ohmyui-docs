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
 * @file components.ts
 * @description Sidebar of the pages in `components`.
 */

import type { DefaultTheme } from 'vitepress';

export const componentsSidebar: DefaultTheme.SidebarMulti = {
  '/components/': [
    {
      text: 'Actions',
      items: [
        { text: 'Button', link: '/components/button' },
        { text: 'CopyButton', link: '/components/copy-button' },
        { text: 'Fab', link: '/components/fab' },
        { text: 'SpeedDial', link: '/components/speed-dial' },
      ],
    },
  ],
};
