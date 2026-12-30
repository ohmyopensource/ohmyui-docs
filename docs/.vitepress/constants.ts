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
 * @file constants.ts
 * @description Names and links of the site. The rest of the configuration
 * reads them from here, so that another documentation site starts from a copy
 * of the `.vitepress` folder and changes this file and the navigation.
 */

/** The organization on GitHub. */
export const ORGANIZATION = {
  NAME: 'OhMyOpenSource!',
  URL: 'https://github.com/ohmyopensource',
} as const;

/** The project that the site documents. */
export const PROJECT = {
  NAME: 'OhMyUI!',
  VERSION: '0.5.0',
  URL: `${ORGANIZATION.URL}/ohmyui`,
  LICENSE: 'MPL 2.0',
} as const;

/** The site and its repository. */
export const SITE = {
  URL: 'https://docs.ui.ohmyopensource.org',
  DESCRIPTION:
    'Documentation of OhMyUI!, the open source design system for Angular, React and Flutter: setup, design tokens, components and guides.',
  REPOSITORY_URL: `${ORGANIZATION.URL}/ohmyui-docs`,
  LICENSE: 'CC0 1.0',
  LOGO: '/omos-logo.png',
} as const;
