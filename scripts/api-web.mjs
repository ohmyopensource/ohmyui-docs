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
 * @file api-web.mjs
 * @description Options of the Angular and React components, read from their
 * source code with the TypeScript compiler.
 */

import { createRequire } from 'node:module';
import { join } from 'node:path';

/**
 * Something that a component takes or tells, as the tables show it.
 *
 * @typedef {object} Option
 * @property {string} name Its name.
 * @property {string} type Its type, as code.
 * @property {string[] | null} values Its values, when they are a short list.
 * @property {string | null} initial Its value when it is left out, as code.
 * @property {boolean} isRequired Whether it cannot be left out.
 * @property {string} doc What it does.
 */

/**
 * A component of a platform.
 *
 * @typedef {object} Component
 * @property {string} name Name to import.
 * @property {string | null} tag Selector in Angular.
 * @property {Option[]} options What it takes.
 * @property {Option[]} events What it tells.
 * @property {{ name: string, doc: string, options: Option[] }[]} types Objects
 * that its options take.
 */

/**
 * Reads the components of the two web libraries.
 *
 * @param {string} ohmyui Folder of the ohmyui repository.
 * @param {string[]} names Names of the components, such as `Button`.
 * @returns {{ angular: Map<string, Component>, react: Map<string, Component> }}
 */
export function readWebApi(ohmyui, names) {
  const ts = createRequire(join(ohmyui, 'package.json'))('typescript');
  const packages = join(ohmyui, 'packages').replaceAll('\\', '/');
  const entries = {
    angular: `${packages}/ohmyui-angular/src/index.ts`,
    react: `${packages}/ohmyui-react/src/index.ts`,
  };
  const program = ts.createProgram(Object.values(entries), {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    jsx: ts.JsxEmit.ReactJSX,
    experimentalDecorators: true,
    strict: true,
    skipLibCheck: true,
    noEmit: true,
    paths: {
      '@ohmyopensource/ohmyui-core-js': [
        `${packages}/ohmyui-core-js/src/index.ts`,
      ],
    },
  });
  const checker = program.getTypeChecker();

  /** Exported symbols of a library, by name. */
  const exportsOf = (path) => {
    const module = checker.getSymbolAtLocation(program.getSourceFile(path));
    return new Map(
      checker
        .getExportsOfModule(module)
        .map((symbol) => [symbol.name, original(symbol)]),
    );
  };

  /** Symbol that an import or an export stands for. */
  const original = (symbol) =>
    symbol.flags & ts.SymbolFlags.Alias
      ? checker.getAliasedSymbol(symbol)
      : symbol;

  /** Whether a declaration is in the packages, and not in a dependency. */
  const isOwn = (node) => {
    const path = node.getSourceFile().fileName;
    return path.startsWith(packages) && !path.includes('/node_modules/');
  };

  const docOf = (symbol) =>
    ts.displayPartsToString(symbol.getDocumentationComment(checker));

  /** Code of a node on one line, without the spaces of its line breaks. */
  const codeOf = (node) =>
    node
      .getText()
      .replace(/\s+/g, ' ')
      .replace(/([([]) /g, '$1')
      .replace(/,? ([)\]])/g, '$1');

  /** Declaration of the type that a node names, when it is in the packages. */
  const declarationOf = (node) => {
    const symbol = checker.getSymbolAtLocation(node.typeName);
    return symbol && original(symbol).declarations?.find(isOwn);
  };

  /** Values of a type made only of literals and `null`, or null. */
  const valuesOf = (node) => {
    if (ts.isParenthesizedTypeNode(node)) return valuesOf(node.type);
    if (ts.isUnionTypeNode(node)) {
      const lists = node.types.map(valuesOf);
      return lists.includes(null) ? null : lists.flat();
    }
    if (ts.isLiteralTypeNode(node)) {
      return [
        ts.isStringLiteral(node.literal) ? node.literal.text : codeOf(node),
      ];
    }
    if (!ts.isTypeReferenceNode(node)) return null;
    const declaration = declarationOf(node);
    return declaration && ts.isTypeAliasDeclaration(declaration)
      ? valuesOf(declaration.type)
      : null;
  };

  /** Objects of the packages that a type names, also inside other types. */
  const objectsOf = (node, found = new Map()) => {
    const visit = (child) => {
      if (ts.isTypeReferenceNode(child)) {
        const declaration = declarationOf(child);
        if (declaration && ts.isInterfaceDeclaration(declaration)) {
          const { text } = declaration.name;
          if (!found.has(text)) {
            const options = fieldsOf(declaration.name);
            found.set(text, {
              name: text,
              doc: docOf(checker.getSymbolAtLocation(declaration.name)),
              options: options.map(({ option }) => option),
            });
            for (const { type } of options) if (type) objectsOf(type, found);
          }
        } else if (declaration && ts.isTypeAliasDeclaration(declaration)) {
          visit(declaration.type);
        } else if (declaration && ts.isTypeParameterDeclaration(declaration)) {
          // The items of a list are of a type that extends the one to show.
          if (declaration.constraint) visit(declaration.constraint);
        }
      }
      ts.forEachChild(child, visit);
    };
    visit(node);
    return found;
  };

  /** Node of a type, or of what it stands for when nobody can import it. */
  const shownOf = (node) => {
    const declaration = ts.isTypeReferenceNode(node) && declarationOf(node);
    return declaration &&
      ts.isTypeAliasDeclaration(declaration) &&
      !(ts.getCombinedModifierFlags(declaration) & ts.ModifierFlags.Export)
      ? declaration.type
      : node;
  };

  /** An option, from the node of its type or, without one, from its symbol. */
  const optionOf = (symbol, type, rest) => {
    const at = symbol.declarations[0];
    const inferred = checker.getTypeOfSymbolAtLocation(symbol, at);
    return {
      name: symbol.name,
      type: type ? codeOf(shownOf(type)) : checker.typeToString(inferred),
      values: type ? valuesOf(type) : null,
      initial: null,
      isRequired: false,
      doc: docOf(symbol),
      ...rest,
    };
  };

  /**
   * Type of a prop that changes with another one, such as `value` with
   * `multiple`, or null for the others.
   */
  const unionOf = ({ declarations }) => {
    const codes = [...new Set(declarations.map(({ type }) => codeOf(type)))];
    if (codes.length === 1) return null;
    if (codes.every((code) => /^(?:true|false)$/.test(code))) return 'boolean';
    return codes
      .map((code) => (code.includes('=>') ? `(${code})` : code))
      .join(' | ');
  };

  /**
   * Order of two fields of an interface: its own ones, then the ones that it
   * takes from others, as they are written there. The compiler gives these in an
   * order that changes with the rest of the program.
   */
  const byPlace = (name) => (first, second) => {
    const [a, b] = [first, second].map(({ declarations: [node] }) => ({
      isTaken: node.parent !== name.parent,
      path: node.getSourceFile().fileName,
      start: node.getStart(),
    }));
    return (
      a.isTaken - b.isTaken ||
      (a.path === b.path ? a.start - b.start : a.path < b.path ? -1 : 1)
    );
  };

  /** Fields of an interface, with the node of their type. */
  const fieldsOf = (name) =>
    checker
      .getDeclaredTypeOfSymbol(checker.getSymbolAtLocation(name))
      .getProperties()
      .filter((symbol) => symbol.declarations?.some(isOwn))
      .sort(byPlace(name))
      .map((symbol) => {
        const [{ name, type }] = symbol.declarations;
        const union = unionOf(symbol);
        const option = optionOf(symbol, type, {
          isRequired: !(symbol.flags & ts.SymbolFlags.Optional),
          doc: docOf(checker.getSymbolAtLocation(name)),
          ...(union && { type: union, values: null }),
        });
        return { type, option };
      });

  /** Arguments of a decorator of a declaration, or null without it. */
  const decoratorOf = (node, name) => {
    const list = ts.canHaveDecorators(node) ? ts.getDecorators(node) : null;
    const call = list
      ?.map(({ expression }) => expression)
      .find(
        (expression) =>
          ts.isCallExpression(expression) &&
          codeOf(expression.expression) === name,
      );
    return call?.arguments ?? null;
  };

  /** Value of a property of an object literal, or null. */
  const propertyOf = (node, name) =>
    (node && ts.isObjectLiteralExpression(node)
      ? node.properties.find((property) => property.name?.getText() === name)
      : null
    )?.initializer ?? null;

  const textOf = (node) =>
    node && ts.isStringLiteralLike(node) ? node.text : null;

  /**
   * Value of an input when it is left out: its own, or the one of the field
   * that its getter reads.
   */
  const initialOf = (member, { initializer }) => {
    if (initializer) return valueOf(initializer);
    const getter = member.declarations.find(ts.isGetAccessorDeclaration);
    const [, name] =
      /^\{ return this\.(\w+)(?:\(\))?; \}$/.exec(
        getter ? codeOf(getter.body) : '',
      ) ?? [];
    const field = getter?.parent.members.find(
      (other) => name && other.name?.getText() === name,
    );
    if (!field?.initializer) return null;
    const [, value] =
      /^signal(?:<.+>)?\((.*)\)$/.exec(codeOf(field.initializer)) ?? [];
    return value ?? codeOf(field.initializer);
  };

  /** Angular component or directive. */
  const angularOf = (symbol) => {
    const node = symbol.declarations.find(ts.isClassDeclaration);
    const [settings] =
      decoratorOf(node, 'Component') ?? decoratorOf(node, 'Directive');
    const component = {
      name: symbol.name,
      tag: textOf(propertyOf(settings, 'selector')),
      options: [],
      events: [],
      types: new Map(),
    };
    const members = checker.getDeclaredTypeOfSymbol(symbol).getProperties();
    for (const member of members) {
      const declaration = member.declarations?.find(isOwn);
      if (!declaration) continue;
      const input = decoratorOf(declaration, 'Input');
      const output = decoratorOf(declaration, 'Output');
      const [argument] = input ?? output ?? [];
      const name =
        textOf(argument) ??
        textOf(propertyOf(argument, 'alias')) ??
        member.name;
      if (input) {
        const type = declaration.type ?? declaration.parameters?.[0]?.type;
        component.options.push(
          optionOf(member, type, {
            name,
            initial: initialOf(member, declaration),
            isRequired: propertyOf(argument, 'required') !== null,
          }),
        );
        if (type) objectsOf(type, component.types);
      } else if (output) {
        const type = declaration.initializer.typeArguments?.[0];
        component.events.push(optionOf(member, type, { name, values: null }));
        if (type) objectsOf(type, component.types);
      }
    }
    return { ...component, types: [...component.types.values()] };
  };

  /** Names that a function takes from its props, in its parameter or inside. */
  const patternOf = ({ parameters, body }) => {
    const [{ name }] = parameters;
    if (ts.isObjectBindingPattern(name)) return name;
    return body.statements
      .filter(ts.isVariableStatement)
      .flatMap(({ declarationList }) => declarationList.declarations)
      .find(
        (declaration) =>
          ts.isObjectBindingPattern(declaration.name) &&
          declaration.initializer.getText() === name.getText(),
      )?.name;
  };

  /** Code of a default value, also when it is in a constant. */
  const valueOf = (node) => {
    const symbol = ts.isIdentifier(node) && checker.getSymbolAtLocation(node);
    const constant = symbol && original(symbol).valueDeclaration?.initializer;
    return codeOf(constant || node);
  };

  /** React component, with the interface of its props. */
  const reactOf = (symbol, props) => {
    const names = patternOf(symbol.valueDeclaration)?.elements ?? [];
    const initials = new Map(
      names
        .filter(({ initializer }) => initializer)
        .map(({ name, propertyName, initializer }) => [
          (propertyName ?? name).getText(),
          valueOf(initializer),
        ]),
    );
    const fields = fieldsOf(props.declarations.find(isOwn).name);
    const types = new Map();
    for (const { type } of fields) objectsOf(type, types);
    const options = fields.map(({ option }) => ({
      ...option,
      initial: initials.get(option.name) ?? null,
    }));
    const isEvent = ({ name }) => /^on[A-Z]/.test(name);
    return {
      name: symbol.name,
      tag: null,
      options: options.filter((option) => !isEvent(option)).map(withPublicType),
      events: options.filter(isEvent).map(withPublicType),
      types: [...types.values()].map(({ name, doc, options }) => ({
        name: publicCode(name),
        doc,
        options: options.map(withPublicType),
      })),
    };
  };

  const angular = exportsOf(entries.angular);
  const react = exportsOf(entries.react);

  /**
   * Names of the React library for the types that it takes from the core, such
   * as `OhmyuiFileUploadItem` for `FileUploadItem`. Its code has the short ones.
   */
  const publicNames = new Map(
    [...react].map(([name, symbol]) => [symbol.name, name]),
  );
  const publicCode = (code) =>
    code.replace(/\b[A-Z]\w*/g, (name) => publicNames.get(name) ?? name);
  const withPublicType = (option) => ({
    ...option,
    type: publicCode(option.type),
  });

  const api = { angular: new Map(), react: new Map() };
  for (const name of names) {
    const symbol =
      angular.get(`${name}Component`) ?? angular.get(`${name}Directive`);
    if (symbol) api.angular.set(name, angularOf(symbol));
    const props = react.get(`Ohmyui${name}Props`);
    if (props) api.react.set(name, reactOf(react.get(`Ohmyui${name}`), props));
  }
  return api;
}
