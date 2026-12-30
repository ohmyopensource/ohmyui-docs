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
 * @file config.mts
 * @description VitePress configuration of the site.
 */

import { defineConfig, postcssIsolateStyles } from 'vitepress';
import {
  docFooter,
  editLink,
  footer,
  outline,
  search,
  socialLinks,
} from './config/extras';
import { head, pageHead } from './config/head';
import { nav } from './config/nav';
import { sidebar } from './config/sidebars';
import { PROJECT, SITE } from './constants';

export default defineConfig({
  title: PROJECT.NAME,
  description: SITE.DESCRIPTION,
  lang: 'en-US',

  outDir: '../dist',
  cleanUrls: true,
  sitemap: { hostname: SITE.URL },

  head,
  transformHead: pageHead,

  vite: {
    css: {
      postcss: {
        plugins: [
          // Keep the styles of the site out of the examples.
          postcssIsolateStyles({ includeFiles: [/base\.css/, /vp-doc\.css/] }),
        ],
      },
    },
  },

  themeConfig: {
    logo: SITE.LOGO,
    siteTitle: PROJECT.NAME,
    nav,
    sidebar,
    socialLinks,
    footer,
    editLink,
    search,
    docFooter,
    outline,
    returnToTopLabel: 'Back to top',
    sidebarMenuLabel: 'Menu',
    darkModeSwitchLabel: 'Theme',
  },
});
