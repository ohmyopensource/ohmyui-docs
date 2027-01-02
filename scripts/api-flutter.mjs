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
 * @file api-flutter.mjs
 * @description Options of the Flutter widgets, read from their source code. It
 * reads the way in which OhMyUI! writes Dart: a doc comment above each class,
 * field and value, and constructors with one parameter in each line.
 */

import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

/** Doc comment above a declaration, with the spaces of its lines. */
const DOC = String.raw`((?:^[ \t]*///.*\n)*)`;

/** Annotations between a doc comment and its declaration. */
const ANNOTATIONS = String.raw`(?:^[ \t]*@\w+.*\n)*`;

/** What the functions do not say about the parameters that they all have. */
const USUAL = new Map([
  ['context', 'Context of the widget that opens it.'],
  ['builder', 'Builds the content.'],
]);

/**
 * Reads the widgets, and the functions that open something over the page, such
 * as `showOhmyuiModal`.
 *
 * @param {string} ohmyui Folder of the ohmyui repository.
 * @param {string[]} names Names of the components, such as `Button`.
 * @param {Map<string, import('./api-web.mjs').Component>} web Components of the
 * web, which explain the parameters that the comment of a function leaves out.
 * @returns {Map<string, import('./api-web.mjs').Component>} The widgets.
 */
export function readFlutterApi(ohmyui, names, web) {
  const folder = join(ohmyui, 'packages/ohmyui_flutter/lib/src');
  const sources = readdirSync(folder, { recursive: true })
    .filter((file) => file.endsWith('.dart'))
    .sort()
    .map((file) => readFileSync(join(folder, file), 'utf8'))
    .map((source) => source.replaceAll('\r\n', '\n'));
  const enums = new Map(sources.flatMap(readEnums));
  const classes = new Map(sources.flatMap(readClasses));
  const getters = new Map(sources.flatMap(readInterfaces));
  const functions = new Map(sources.flatMap(readFunctions));

  /** Field of a class, or of the one that it extends. */
  const fieldOf = (dartClass, name) =>
    dartClass &&
    (dartClass.fields.get(name) ??
      fieldOf(classes.get(dartClass.parent), name));

  /** Parameters of the constructor of a class, as options. */
  const optionsOf = (dartClass) =>
    dartClass.parameters
      .filter(({ name }) => name !== 'key')
      .map(({ name, isRequired, initial }) => {
        const field = fieldOf(dartClass, name);
        if (!field) throw new Error(`${dartClass.name}: no field ${name}`);
        return {
          name,
          type: field.type,
          values: enums.get(field.type.replace(/\?$/, '')) ?? null,
          initial: initial ?? (isRequired ? null : 'null'),
          isRequired,
          // A field without a comment has the one of its interface.
          doc: field.doc || getters.get(`${dartClass.contract}.${name}`) || '',
        };
      });

  /** Classes of the package that some options take. */
  const typesOf = (options, found = new Map()) => {
    for (const [name] of options.flatMap(({ type }) => [
      ...type.matchAll(/Ohmyui\w+/g),
    ])) {
      const dartClass = classes.get(name);
      if (!dartClass || dartClass.isWidget || found.has(name)) continue;
      const fields = optionsOf(dartClass);
      found.set(name, { name, doc: dartClass.doc, options: fields });
      // Without fields it stands for the ones that extend it, as the entry of a
      // menu does for its kinds.
      const kinds = [...classes.values()].filter(
        ({ parent }) => fields.length === 0 && parent === name,
      );
      typesOf(
        [...fields, ...kinds.map((kind) => ({ type: kind.name }))],
        found,
      );
    }
    return found;
  };

  /** Parameters of a function, as options. */
  const parametersOf = (name, { doc, parameters }) => {
    const options = web.get(name)?.options ?? [];
    return parameters.map((parameter) => ({
      ...parameter,
      values: enums.get(parameter.type) ?? null,
      initial: parameter.initial ?? (parameter.isRequired ? null : 'null'),
      doc:
        sentenceOf(doc, parameter.name) ??
        USUAL.get(parameter.name) ??
        options.find((option) => option.name === parameter.name)?.doc ??
        '',
    }));
  };

  const widgets = new Map();
  for (const name of names) {
    const dartClass = classes.get(`Ohmyui${name}`);
    const dartFunction = functions.get(`showOhmyui${name}`);
    if (!dartClass && !dartFunction) continue;
    const options = dartClass
      ? optionsOf(dartClass)
      : parametersOf(name, dartFunction);
    const isEvent = (option) => /^on[A-Z]/.test(option.name);
    widgets.set(name, {
      name: dartClass?.name ?? `showOhmyui${name}`,
      tag: null,
      options: options.filter((option) => !isEvent(option)),
      events: options.filter(isEvent),
      types: [...typesOf(options).values()],
    });
  }
  return widgets;
}

/** Text of a doc comment. */
function docText(comment) {
  return comment.replace(/^[ \t]*\/\/\/ ?/gm, '').trim();
}

/** Text between a bracket and the one that closes it. */
function insideOf(source, start) {
  let depth = 0;
  for (let index = start; index < source.length; index += 1) {
    if ('([{'.includes(source[index])) depth += 1;
    if (')]}'.includes(source[index])) depth -= 1;
    if (depth === 0) return source.slice(start + 1, index);
  }
  throw new Error(`No end for ${source.slice(start, start + 40)}`);
}

/** Parts of a text between the commas that are not inside brackets. */
function partsOf(text) {
  const parts = [''];
  let depth = 0;
  for (const character of text) {
    if ('([{<'.includes(character)) depth += 1;
    if (')]}>'.includes(character)) depth -= 1;
    if (character === ',' && depth === 0) parts.push('');
    else parts[parts.length - 1] += character;
  }
  return parts.map((part) => part.trim()).filter((part) => part !== '');
}

/** Enums of a source file, as `[name, values]`. */
function readEnums(source) {
  return [...source.matchAll(/^enum (\w+)[^{]*\{/gm)].map((match) => {
    const body = insideOf(source, match.index + match[0].length - 1);
    const [values] = body.replace(/^\s*\/\/.*$/gm, '').split(';');
    return [match[1], partsOf(values).map((value) => /^\w+/.exec(value)[0])];
  });
}

/** Public classes of a source file, as `[name, class]`. */
function readClasses(source) {
  const pattern = new RegExp(
    String.raw`${DOC}${ANNOTATIONS}^(?:\w+ )*class (Ohmyui\w+)([^{]*)\{`,
    'gm',
  );
  return [...source.matchAll(pattern)].map((match) => {
    const [text, doc, name, heading] = match;
    const body = insideOf(source, match.index + text.length - 1);
    const parent = /extends (\w+)/.exec(heading)?.[1] ?? '';
    const contract = /implements (\w+)/.exec(heading)?.[1] ?? '';
    return [
      name,
      {
        name,
        doc: docText(doc),
        parent,
        contract,
        isWidget: /Widget|Theme/.test(parent),
        parameters: readParameters(body, name),
        fields: readFields(body),
      },
    ];
  });
}

/** Functions that open something, as `[name, function]`. */
function readFunctions(source) {
  const pattern = new RegExp(
    String.raw`${DOC}^Future<.+> (showOhmyui\w+)(?:<.+>)?\(`,
    'gm',
  );
  return [...source.matchAll(pattern)].map((match) => {
    const [text, doc, name] = match;
    const inside = insideOf(source, match.index + text.length - 1);
    const parameters = partsOf(inside.trim().slice(1, -1)).map((part) => {
      const [, required, type, target, initial] =
        /^(required )?(.+?) (\w+)(?:\s*=\s*([^]+))?$/.exec(part) ?? [];
      if (!target) throw new Error(`${name}: unknown parameter ${part}`);
      return {
        name: target,
        type,
        isRequired: Boolean(required),
        initial: initial ?? null,
      };
    });
    return [name, { doc: docText(doc), parameters }];
  });
}

/** First sentence of a comment about a parameter, out of its examples. */
function sentenceOf(doc, name) {
  return doc
    .replace(/^```[^]*?^```$/gm, '')
    .split(/\n\n|\n- |(?<=[.:])\s+(?!\n)/)
    .map((sentence) => sentence.replace(/^- /, '').trim())
    .find((sentence) => sentence.includes(`[${name}]`))
    ?.replace(/:$/, '.');
}

/** Comments of the getters of the interfaces, as `[Interface.getter, text]`. */
function readInterfaces(source) {
  const getter = new RegExp(String.raw`${DOC}^  \S+ get (\w+);`, 'gm');
  return [
    ...source.matchAll(/^abstract interface class (\w+)[^{]*\{/gm),
  ].flatMap((match) => {
    const body = insideOf(source, match.index + match[0].length - 1);
    return [...body.matchAll(getter)].map(([, doc, name]) => [
      `${match[1]}.${name}`,
      docText(doc),
    ]);
  });
}

/** Parameters of the main constructor of a class. */
function readParameters(body, name) {
  const match = new RegExp(String.raw`^  (?:const )?${name}\(`, 'm').exec(body);
  if (!match) return [];
  const text = insideOf(body, match.index + match[0].length - 1);
  return partsOf(text)
    .flatMap((part) => {
      // The ones in braces or brackets can be left out.
      const isOptional = /^[[{]/.test(part);
      const parts = isOptional ? partsOf(part.slice(1, -1)) : [part];
      return parts.map((part) => ({ part, isOptional }));
    })
    .map(({ part, isOptional }) => {
      const [, required, target, initial] =
        /^(required )?(?:[\w<>?, ]+ )?(?:this\.|super\.)?(\w+)(?:\s*=\s*([^]+))?$/.exec(
          part,
        ) ?? [];
      if (!target) throw new Error(`${name}: unknown parameter ${part}`);
      return {
        name: target.replace(/^_/, ''),
        isRequired: !isOptional || Boolean(required),
        initial: initial?.replace(/\s+/g, ' ') ?? null,
      };
    });
}

/** Fields of a class, by name. */
function readFields(body) {
  const pattern = new RegExp(
    String.raw`${DOC}${ANNOTATIONS}^  final ([^;=]+?) _?(\w+);`,
    'gm',
  );
  return new Map(
    [...body.matchAll(pattern)].map(([, doc, type, name]) => [
      name,
      { type: type.replace(/\s+/g, ' '), doc: docText(doc) },
    ]),
  );
}
