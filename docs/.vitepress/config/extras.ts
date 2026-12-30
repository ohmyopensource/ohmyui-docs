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
 * @file extras.ts
 * @description The other parts of the pages: search, links to GitHub, footer
 * and the list of the titles of a page.
 */

import type { DefaultTheme } from 'vitepress';
import { ORGANIZATION, PROJECT, SITE } from '../constants';

export const socialLinks: DefaultTheme.SocialLink[] = [
  { icon: 'github', link: PROJECT.URL },
];

export const footer: DefaultTheme.Footer = {
  message: `Documentation under ${SITE.LICENSE}, ${PROJECT.NAME} under ${PROJECT.LICENSE}`,
  copyright: `Made by <a href="${ORGANIZATION.URL}">${ORGANIZATION.NAME}</a>`,
};

export const editLink: DefaultTheme.EditLink = {
  pattern: `${SITE.REPOSITORY_URL}/edit/dev/docs/:path`,
  text: 'Edit this page on GitHub',
};

export const search: DefaultTheme.Config['search'] = {
  provider: 'local',
};

export const docFooter: DefaultTheme.DocFooter = {
  prev: 'Previous page',
  next: 'Next page',
};

export const outline: DefaultTheme.Outline = {
  label: 'On this page',
  level: [2, 3],
};
