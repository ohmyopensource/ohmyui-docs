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
 * @description The sidebars of the site, one for each folder of pages.
 */

import type { DefaultTheme } from 'vitepress';
import { gettingStartedSidebar } from './getting-started';

export const sidebar: DefaultTheme.SidebarMulti = {
  ...gettingStartedSidebar,
};
