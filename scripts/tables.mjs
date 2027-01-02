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
 * @file tables.mjs
 * @description Markdown tables of the options of the components, one tab for
 * each platform.
 */

/** Platforms, with the names that they give to options and events. */
const PLATFORMS = {
  angular: { option: 'Input', event: 'Output' },
  react: { option: 'Prop', event: 'Callback' },
  flutter: { option: 'Parameter', event: 'Callback' },
};

/**
 * Tables of a page.
 *
 * @param {string[]} names Names of the components of the page.
 * @param {Record<string, Map<string, import('./api-web.mjs').Component>>} api
 * Components of each platform.
 * @returns {string} The Markdown.
 */
export function tablesOf(names, api) {
  const tabs = Object.entries(PLATFORMS).map(([platform, words]) => {
    const components = names
      .map((name) => api[platform].get(name))
      .filter((component) => component);
    // The objects that more components take are written once.
    const types = new Map(
      components.flatMap(({ types }) => types.map((type) => [type.name, type])),
    );
    for (const { name } of components) types.delete(name);
    const parts = [
      ...components.map((component) => componentPart(component, platform)),
      ...[...types.values()].map(({ name, doc, options }) =>
        [
          `**\`${name}\`**: ${textOf(doc.split('\n\n')[0])}`,
          options.length > 0 && table('Field', options, platform),
        ]
          .filter((text) => text)
          .join('\n\n'),
      ),
    ];
    return `<template #${platform}>\n\n${parts.join('\n\n')}\n\n</template>`;

    /** Name and tables of a component. */
    function componentPart({ name, tag, options, events }) {
      const title = tag ? `**\`${name}\`**, \`${tag}\`` : `**\`${name}\`**`;
      const tables = [
        options.length > 0 && table(words.option, options, platform),
        events.length > 0 && eventTable(words.event, events, platform),
      ];
      return [title, ...tables.filter((text) => text)].join('\n\n');
    }
  });
  return `<PlatformTabs>\n${tabs.join('\n')}\n</PlatformTabs>\n`;
}

/** Table of the options of a component, or of the fields of an object. */
function table(title, options, platform) {
  const rows = options.map((option) => {
    const { name, type, values, isRequired, doc } = option;
    const initial = initialOf(option.initial ?? '');
    return [
      code(name),
      values
        ? values.map((value) => code(valueOf(value, platform))).join(' ')
        : code(type),
      isRequired ? 'Required' : initial && code(initial),
      textOf(doc),
    ];
  });
  return markdownTable([title, 'Type', 'Default', 'Description'], rows);
}

/** Table of the events of a component. */
function eventTable(title, events, platform) {
  const rows = events.map(({ name, type, doc }) => [
    code(name),
    platform === 'angular' && type === 'void' ? '' : code(type),
    textOf(doc),
  ]);
  return markdownTable([title, 'Type', 'Description'], rows);
}

function markdownTable(titles, rows) {
  const line = (cells) => `| ${cells.join(' | ')} |`;
  return [line(titles), line(titles.map(() => '---')), ...rows.map(line)].join(
    '\n',
  );
}

/** Value of a list, as the code of the platform writes it. */
function valueOf(value, platform) {
  return platform === 'flutter' ? `.${value}` : value;
}

/**
 * Default value, without the quotes of a text and the class of an enum. A text
 * with a counter inside, such as an id, is not a value to show.
 */
function initialOf(code) {
  if (code.startsWith('`')) return '';
  return code
    .replace(/^'(.+)'$/, '$1')
    .replace(/^Ohmyui\w+\.(\w+)$/, '.$1')
    .replace(/^const /, '');
}

function code(text) {
  return `\`${text.replaceAll('|', '\\|')}\``;
}

/** Doc comment as the text of a cell. */
function textOf(doc) {
  return doc
    .replace(/\s+/g, ' ')
    .replace(/\[([\w.]+)\](?!\()/g, '`$1`')
    .split(/(`[^`]*`)/)
    .map((part) => (part.startsWith('`') ? part : part.replaceAll('<', '&lt;')))
    .join('')
    .replaceAll('|', '\\|');
}
