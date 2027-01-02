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
 * @file nav.ts
 * @description Links in the bar at the top of the site.
 */

import type { DefaultTheme } from 'vitepress';
import { PROJECT } from '../constants';

export const nav: DefaultTheme.NavItem[] = [
  {
    text: 'Getting started',
    link: '/getting-started/introduction',
    activeMatch: '/getting-started/',
  },
  { text: 'Guides', link: '/guides/colors', activeMatch: '/guides/' },
  {
    text: 'Components',
    link: '/components/overview',
    activeMatch: '/components/',
  },
  { text: 'Tokens', link: '/tokens/overview', activeMatch: '/tokens/' },
  {
    text: 'Project',
    activeMatch: '/(decisions|contributing)/',
    items: [
      { text: 'Decisions', link: '/decisions/overview' },
      { text: 'Contribute', link: '/contributing/overview' },
      {
        text: `Version ${PROJECT.VERSION}`,
        items: [
          { text: 'Changelog', link: `${PROJECT.URL}/blob/main/CHANGELOG.md` },
          { text: 'Releases', link: `${PROJECT.URL}/releases` },
        ],
      },
    ],
  },
];
