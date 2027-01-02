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
 * @file examples.mjs
 * @description Examples of the pages of the components: the React code of a
 * page is drawn as HTML by the components themselves, so what a page shows is
 * what its code does.
 */

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { basename, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, transformSync } from 'esbuild';

/** Data of the application that the examples name. */
const SAMPLES = fileURLToPath(new URL('samples.mjs', import.meta.url));

/**
 * An example, and its React code: the one of the group of blocks after it, or
 * the one of a `<!-- picture -->` comment before them, where the blocks call a
 * function instead of drawing something.
 */
const EXAMPLE =
  /<Example :html="examples\.(\w+)"[^]*?(?:<!-- picture\n([^]*?)-->|```tsx \[React\]\n([^]*?)```)/g;

/**
 * Code of the components that waits for a browser, by file, and what a picture
 * needs in its place: an open dialog, images that have loaded, the time in
 * words.
 */
const IN_PICTURES = {
  'modal.tsx': [
    ['setRendered] = useState(false)', 'setRendered] = useState(true)'],
    ['setEntered] = useState(false)', 'setEntered] = useState(true)'],
    ['rendered ? (', 'visible ? ('],
  ],
  'image.tsx': [["result.state : 'loading'", "result.state : 'loaded'"]],
  'lightbox.tsx': [
    ['<dialog', '<dialog open={active}'],
    ["status: OhmyuiLightboxImageStatus = 'loading'", "status = 'loaded'"],
  ],
  'in-browser.ts': [['() => false', '() => true']],
  'relative-time.tsx': [
    [
      '    noText,',
      '    () => relativeText(time, Date.now(), { locale, format, threshold }),',
    ],
  ],
};

/** Files of `IN_PICTURES`, at the end of a path. */
const CHANGED_FILES = new RegExp(
  `[\\\\/](?:${Object.keys(IN_PICTURES).join('|').replaceAll('.', '\\.')})$`,
);

/**
 * Moment of the pictures, always the same, so that "today" and "5 minutes ago"
 * do not change the files each time.
 */
const NOW = '2026-10-20T10:00:00';

/** `Date` of the components in a picture, where it is always `NOW`. */
class PictureDate extends Date {
  constructor(...values) {
    super(...(values.length > 0 ? values : [NOW]));
  }

  static now() {
    return new Date(NOW).getTime();
  }
}

/** Title of a component in the stylesheet of the React library. */
const STYLES_TITLE = /^\/\* (?:(ohmyui-[\w-]+)|(\w+) \(global\)): .+ \*\/$/gm;

/**
 * Finds the examples of a page.
 *
 * @param {string} source Markdown of the page.
 * @returns {Record<string, string>} The React code of each example, by name.
 */
export function examplesOf(source) {
  return Object.fromEntries(
    [...source.matchAll(EXAMPLE)].map(([, name, picture, code]) => [
      name,
      picture ?? code,
    ]),
  );
}

/** Changes the components of `IN_PICTURES` while they are read. */
const withoutBrowser = {
  name: 'without-browser',
  setup({ onLoad }) {
    onLoad({ filter: CHANGED_FILES }, ({ path }) => {
      let contents = readFileSync(path, 'utf8');
      for (const [code, changed] of IN_PICTURES[basename(path)]) {
        if (!contents.includes(code)) {
          throw new Error(`${path}: "${code}" is not there anymore`);
        }
        contents = contents.replace(code, changed);
      }
      return { contents, loader: extname(path).slice(1) };
    });
  },
};

/**
 * Draws the examples of a page.
 *
 * @param {string} ohmyui Folder of the ohmyui repository.
 * @param {string} page Name of the page.
 * @param {Record<string, string>} examples React code of the examples.
 * @returns {Promise<Record<string, string>>} The HTML of each example, by name.
 */
export async function renderExamples(ohmyui, page, examples) {
  const packages = join(ohmyui, 'packages');
  const ts = createRequire(join(ohmyui, 'package.json'))('typescript');
  const entry = `
    import { createElement } from 'react';
    import * as React from 'react';
    import { renderToStaticMarkup } from 'react-dom/server';
    import * as Icons from 'lucide-react';
    import * as Components from '@ohmyopensource/ohmyui-react';
    import * as Samples from ${JSON.stringify(SAMPLES)};

    const find = (name) => {
      // Lucide has a Calendar and an Image too: say it instead of drawing them.
      if (Components['Ohmyui' + name]) {
        throw new Error(
          '${page}: write Ohmyui' + name + ', or ' + name + 'Icon for the icon',
        );
      }
      const value =
        Samples[name] ?? Components[name] ?? Icons[name] ?? React[name];
      if (value) return value;
      // A function of the application, such as \`save\`.
      if (/^[a-z]/.test(name)) return () => {};
      throw new Error('${page}: ' + name + ' does not exist');
    };
    const draw = (name, Example) =>
      renderToStaticMarkup(createElement(Example), {
        identifierPrefix: '${page}-' + name + '-',
      });

    ${Object.entries(examples)
      .map(([name, code]) => {
        const names = freeNames(ts, code)
          .map((free) => `const ${free} = find('${free}');`)
          .join(' ');
        return `export const ${name} = draw('${name}', () => { ${names} return <>${code}</>; });`;
      })
      .join('\n')}
  `;
  const { outputFiles } = await build({
    stdin: {
      contents: entry,
      loader: 'tsx',
      resolveDir: join(packages, 'ohmyui-react'),
    },
    bundle: true,
    write: false,
    platform: 'node',
    format: 'cjs',
    jsx: 'automatic',
    logLevel: 'error',
    define: { 'process.env.NODE_ENV': '"production"' },
    alias: {
      '@ohmyopensource/ohmyui-react': './src/index.ts',
      '@ohmyopensource/ohmyui-core-js': '../ohmyui-core-js/src/index.ts',
    },
    absWorkingDir: join(packages, 'ohmyui-react'),
    plugins: [withoutBrowser],
  });
  const module = { exports: {} };
  new Function('module', 'exports', 'require', 'Date', outputFiles[0].text)(
    module,
    module.exports,
    createRequire(import.meta.url),
    PictureDate,
  );
  // A picture does not open the pages of an application, and its images load
  // with the page.
  return Object.fromEntries(
    Object.entries(module.exports).map(([name, html]) => [
      name,
      html
        .replaceAll(/<link rel="preload"[^>]*>/g, '')
        .replaceAll(/ href="\/[^"]*"/g, ' href="#"'),
    ]),
  );
}

/** Names that an example uses without declaring them. */
function freeNames(ts, code) {
  const file = ts.createSourceFile(
    'example.tsx',
    `<>${code}</>`,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const used = new Set();
  const declared = new Set();
  const visit = (node) => {
    ts.forEachChild(node, visit);
    if (!ts.isIdentifier(node)) return;
    const { parent, text } = node;
    if (ts.isJsxOpeningLikeElement(parent) || ts.isJsxClosingElement(parent)) {
      // A tag in lowercase is an element of the page.
      if (!/^[a-z]/.test(text)) used.add(text);
    } else if (
      parent.name !== node ||
      ts.isShorthandPropertyAssignment(parent)
    ) {
      // The language has the other ones, such as Date.
      if (!(text in globalThis)) used.add(text);
    } else if (ts.isParameter(parent) || ts.isVariableDeclaration(parent)) {
      declared.add(text);
    }
  };
  visit(file);
  return [...used].filter((name) => !declared.has(name)).sort();
}

/**
 * Reads the styles of the React library.
 *
 * @param {string} ohmyui Folder of the ohmyui repository.
 * @returns {(html: string) => string} What gives the styles of the components
 * in some HTML, without spaces and comments.
 */
export function readStyles(ohmyui) {
  execFileSync(process.execPath, [join(ohmyui, 'tools/react-styles.mjs')]);
  const path = join(ohmyui, 'packages/ohmyui-react/build/styles.css');
  const css = readFileSync(path, 'utf8');
  const titles = [...css.matchAll(STYLES_TITLE)];
  const sections = titles.map(({ 1: tag, 2: name, index }, position) => ({
    used: new RegExp(tag ? `<${tag}[ >]` : `"ohmyui-${name}[ "]`),
    css: css.slice(index, titles[position + 1]?.index),
  }));
  return (html) => {
    const used = sections.filter((section) => section.used.test(html));
    const code = used.map((section) => section.css).join('\n');
    return transformSync(code, { loader: 'css', minify: true }).code.trim();
  };
}
