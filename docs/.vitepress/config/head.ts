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
 * @file head.ts
 * @description Tags in the head of the pages: the icon and the colors, the same
 * on every page, and the address, the title and the description that search
 * engines and social networks read.
 */

import type { HeadConfig, TransformContext } from 'vitepress';
import { PROJECT, SITE } from '../constants';

/**
 * Script that keeps the `dark-theme` class of the design tokens next to the
 * `dark` class of VitePress, before the page is drawn and at every change.
 */
const DARK_THEME_SCRIPT = `(() => {
  const root = document.documentElement;
  const sync = () =>
    root.classList.toggle('dark-theme', root.classList.contains('dark'));
  sync();
  new MutationObserver(sync).observe(root, { attributeFilter: ['class'] });
})();`;

/** Tags of every page. */
export const head: HeadConfig[] = [
  ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
  ['link', { rel: 'alternate icon', href: '/favicon.ico' }],
  ['meta', { name: 'theme-color', content: '#166897' }],
  ['meta', { property: 'og:type', content: 'website' }],
  ['meta', { property: 'og:site_name', content: PROJECT.NAME }],
  ['meta', { property: 'og:locale', content: 'en_US' }],
  ['meta', { property: 'og:image', content: `${SITE.URL}${SITE.LOGO}` }],
  ['meta', { name: 'twitter:card', content: 'summary' }],
  ['script', {}, DARK_THEME_SCRIPT],
];

/**
 * Tags of a single page, from its title and its description.
 *
 * @param context The page that VitePress is writing.
 * @returns The tags.
 */
export function pageHead(context: TransformContext): HeadConfig[] {
  const path = context.pageData.relativePath.replace(/(index)?\.md$/, '');
  if (path === '404') return [];
  const url = `${SITE.URL}/${path}`;
  return [
    ['link', { rel: 'canonical', href: url }],
    ['meta', { property: 'og:url', content: url }],
    ['meta', { property: 'og:title', content: context.title }],
    ['meta', { property: 'og:description', content: context.description }],
  ];
}
