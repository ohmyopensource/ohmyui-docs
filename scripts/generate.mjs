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
 * @file generate.mjs
 * @description Generator of the pages in `docs/components`. For each page it
 * writes in `docs/.vitepress/generated` the tables of the options, read from
 * the source code of OhMyUI!, and the HTML of the examples, drawn by the React
 * components. The first example of a page brings the styles that the page needs.
 *
 * Usage: node scripts/generate.mjs [folder of the ohmyui repository]
 *
 * The folder is `../ohmyui` unless another one is given. Its dependencies must
 * be installed. `pnpm docs:generate` runs the script.
 */

import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFlutterApi } from './api-flutter.mjs';
import { readWebApi } from './api-web.mjs';
import { examplesOf, readStyles, renderExamples } from './examples.mjs';
import { tablesOf } from './tables.mjs';

// The pictures with a time are the same on every computer.
process.env.TZ = 'UTC';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PAGES = join(ROOT, 'docs/components');
const OUTPUT = join(ROOT, 'docs/.vitepress/generated');
const OHMYUI = resolve(ROOT, process.argv[2] ?? '../ohmyui');

if (!existsSync(join(OHMYUI, 'node_modules'))) {
  console.error(
    `${OHMYUI} is not the ohmyui repository, or needs pnpm install`,
  );
  process.exit(1);
}

/** Pages of the components, with the names in their `components` line. */
const pages = readdirSync(PAGES)
  .filter((file) => file.endsWith('.md'))
  .map((file) => {
    const text = readFileSync(join(PAGES, file), 'utf8');
    const source = text.replaceAll('\r\n', '\n');
    const list = /^components:\s*\[([^\]]+)\]/m.exec(source)?.[1] ?? '';
    const names = list.match(/\w+/g) ?? [];
    return { name: file.slice(0, -'.md'.length), source, names };
  })
  .filter(({ names }) => names.length > 0);

const names = pages.flatMap((page) => page.names);
const web = readWebApi(OHMYUI, names);
const flutter = readFlutterApi(OHMYUI, names, web.angular);
const stylesOf = readStyles(OHMYUI);

const files = {};
for (const page of pages) {
  files[`${page.name}.md`] = tablesOf(page.names, { ...web, flutter });
  const codes = examplesOf(page.source);
  const examples = await renderExamples(OHMYUI, page.name, codes);
  const [first] = Object.keys(codes);
  if (first) {
    const styles = stylesOf(Object.values(examples).join(''));
    examples[first] = `<style>${styles}</style>${examples[first]}`;
  }
  files[`${page.name}.json`] = `${JSON.stringify(examples, null, 2)}\n`;
}

rmSync(OUTPUT, { recursive: true, force: true });
mkdirSync(OUTPUT, { recursive: true });
for (const [name, content] of Object.entries(files)) {
  writeFileSync(join(OUTPUT, name), content);
}
console.log(`Wrote ${pages.length} pages: ${names.join(', ')}`);
