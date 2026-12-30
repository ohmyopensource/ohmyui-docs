---
description: How to report a bug, propose a component or change the code of OhMyUI!, where each thing is in the repository and how to open a pull request.
---

# Contribute

A bug report, an idea, a translation, a component: all of them make OhMyUI! better. This page says where to start.

| You have                        | Do this                                                                                                   |
| ------------------------------- | --------------------------------------------------------------------------------------------------------- |
| A bug                           | Open a [bug report](https://github.com/ohmyopensource/ohmyui/issues/new/choose), with the steps to see it |
| An idea for a component         | Open a [feature request](https://github.com/ohmyopensource/ohmyui/issues/new/choose) before writing code  |
| A question                      | Ask it in an [issue](https://github.com/ohmyopensource/ohmyui/issues/new/choose)                          |
| A correction to these pages     | Use the link at the end of the page, which opens its file on GitHub                                       |
| A change to the code of OhMyUI! | Read on                                                                                                   |

## Where things are

The code is in [one repository](https://github.com/ohmyopensource/ohmyui) for the three platforms. Many files are generated, so the first question is which one is the source:

| To change                       | Edit                                          | More in                        |
| ------------------------------- | --------------------------------------------- | ------------------------------ |
| A color, a size, a font         | `packages/ohmyui-tokens/src`                  | [Tokens](./tokens)             |
| A text, or a language           | `packages/ohmyui-i18n/src`                    | [Texts and languages](./texts) |
| The styles of a web component   | `packages/ohmyui-angular/src/lib/<component>` | [Components](./components)     |
| The logic of the web components | `packages/ohmyui-core-js/src/lib/<component>` | [Components](./components)     |
| A component of Angular          | `packages/ohmyui-angular/src/lib/<component>` | [Components](./components)     |
| A component of React            | `packages/ohmyui-react/src/lib/<component>`   | [Components](./components)     |
| A widget of Flutter             | `packages/ohmyui_flutter/lib/src/<component>` | [Components](./components)     |

Why the parts are divided like this is in [Platforms](/decisions/platforms).

## Start the repository

You need Node.js 26 and pnpm 12, and Flutter 3.50 only for the widgets. Fork the repository with all its branches, because the work starts from `dev` and GitHub copies only `main` unless you say otherwise. Then:

```bash
git clone https://github.com/<your-name>/ohmyui.git
cd ohmyui
git switch dev
pnpm install
```

Each platform has a place that shows its components while you change them:

::: code-group

```bash [Angular]
pnpm nx storybook ohmyui-angular
```

```bash [React]
pnpm nx storybook ohmyui-react
```

```bash [Flutter]
cd packages/ohmyui_widgetbook
flutter run -d chrome
```

:::

## Open a pull request

1. Create a branch from `dev`, named `feature/<name>`, `fix/<name>` or `docs/<name>`.
2. Make one change. Two components are two pull requests: they are easier to read, and one does not wait for the other.
3. Describe it in `CHANGELOG.md`, under `Unreleased`, for the people who use the library.
4. Run the checks, the same ones that run on GitHub:

   ```bash
   pnpm nx format:check --all
   pnpm nx run-many -t lint typecheck test build
   ```

   For the widgets, run these too:

   ```bash
   pnpm nx run ohmyui_flutter:check
   pnpm nx run ohmyui_widgetbook:check
   ```

5. Open the pull request against `dev`.

[CONTRIBUTING.md](https://github.com/ohmyopensource/ohmyui/blob/dev/CONTRIBUTING.md) in the repository has every command and every rule.
