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
 * @file tokens.ts
 * @description The design tokens read from their stylesheets, with the value of
 * each one in the light and in the dark theme and its name in Flutter.
 */

import darkCss from './tokens/theme-dark.css?raw';
import lightCss from './tokens/variables.css?raw';

/** A design token. */
export interface Token {
  /** Name of the custom property, without `--ohmyui-`. */
  name: string;
  /** Name in Flutter, or null when Flutter does not have it. */
  dartName: string | null;
  /** Value in the light theme. */
  light: string;
  /** Value in the dark theme. */
  dark: string;
}

type Values = Map<string, string>;

const lightValues = valuesOf(lightCss);
const darkValues: Values = new Map([...lightValues, ...valuesOf(darkCss)]);

/** Every token, in the order of the stylesheet. */
const tokens: Token[] = Array.from(lightValues.keys(), (name) => ({
  name,
  dartName: dartNameOf(name),
  light: resolve(name, lightValues),
  dark: resolve(name, darkValues),
}));

/**
 * Tokens with a name that matches a regular expression.
 *
 * @param pattern The expression, for the whole name.
 * @returns The tokens.
 */
export function tokensLike(pattern: string): Token[] {
  const expression = new RegExp(`^(?:${pattern})$`);
  return tokens.filter((token) => expression.test(token.name));
}

/** Custom properties of a stylesheet, by name without `--ohmyui-`. */
function valuesOf(css: string): Values {
  const declarations = css.matchAll(/--ohmyui-([\w-]+):\s*([^;]+);/g);
  return new Map(Array.from(declarations, ([, name, value]) => [name, value]));
}

/** Value of a token, with the tokens that it refers to replaced. */
function resolve(name: string, values: Values): string {
  return (values.get(name) ?? '').replace(
    /var\(--ohmyui-([\w-]+)\)/g,
    (_, reference: string) => resolve(reference, values),
  );
}

/** Name of a token in Flutter. */
function dartNameOf(name: string): string | null {
  if (/^(z-|shadow-(inner|focus))/.test(name)) return null;
  if (!name.startsWith('color-') || name.startsWith('color-teal-')) {
    return `OhmyuiTokens.${camelCase(name)}`;
  }
  const color = name.slice('color-'.length);
  const [, palette, shade] =
    /^(primary|secondary|tertiary|success|warning|error|info|neutral)-(.+)$/.exec(
      color,
    ) ?? [];
  if (!palette) return `colors.${camelCase(color)}`;
  const member = /^\d/.test(shade) ? `shade${shade}` : camelCase(shade);
  return `colors.${palette}.${member}`;
}

/** A name such as `spacing-0-5` as `spacing0_5`. */
function camelCase(name: string): string {
  return name
    .replace(/(\d)-(\d)/g, '$1_$2')
    .replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase());
}
