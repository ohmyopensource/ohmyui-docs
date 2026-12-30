# OhMyUI! - Documentation

Documentation of OhMyUI!: setup, design tokens, components and contributor guides for Angular, React and Flutter.

## What it is

This repository holds the documentation site of [OhMyUI!](https://github.com/ohmyopensource/ohmyui), the design system of OhMyOpenSource!, published at [docs.ui.ohmyopensource.org](https://docs.ui.ohmyopensource.org). The site is built with [VitePress](https://vitepress.dev) from the Markdown files of the `docs` folder. The source code of the components is in the [ohmyui](https://github.com/ohmyopensource/ohmyui) repository.

| Folder                 | Contents                                                                |
| ---------------------- | ----------------------------------------------------------------------- |
| `docs/getting-started` | What OhMyUI! is and how to install it in Angular, React and Flutter     |
| `docs/guides`          | Colors and fonts, dark theme, icons, languages, forms and accessibility |
| `docs/components`      | One page for each component, with examples and options                  |
| `docs/tokens`          | The design tokens, with their values and their names on every platform  |
| `docs/decisions`       | The choices behind OhMyUI!, with their reasons and their costs          |
| `docs/contributing`    | How to change a component, a token or a text of OhMyUI!                 |
| `docs/public`          | Files served as they are, such as the logo                              |
| `docs/.vitepress`      | Configuration of the site, and the parts that draw tokens and examples  |
| `scripts`              | Generator of the options and of the examples of the components          |

## Getting started

Requirements: Node.js 26 and pnpm 12.

```bash
pnpm install
pnpm docs:dev
```

The second command starts the site at `http://localhost:5173` and updates it while the files change.

## Running the checks

```bash
pnpm format:check
pnpm docs:build
```

The first command checks the formatting of every file with Prettier, and `pnpm format` corrects it. The second builds the site in `dist`, and fails when a page links to one that does not exist. `pnpm docs:preview` serves the built site.

## Updating the components

The tables of the options and the pictures of the examples come from the source code of OhMyUI!. After a change to a page in `docs/components`, or to a component, write them again:

```bash
pnpm docs:generate
```

The command reads the [ohmyui](https://github.com/ohmyopensource/ohmyui) repository in the folder next to this one, with its dependencies installed. It writes `docs/.vitepress/generated`, to commit with the page: the site is built from there.

A page names its components in the `components` line at the top. The picture above a group of blocks is drawn from its React code.

## Publishing

`dev` holds the documentation of the next version of OhMyUI!, `main` the one of the released version. Vercel publishes `main` on the site, and builds a preview of every other branch.

## Contributing

Read the [OhMyOpenSource! guidelines](https://github.com/ohmyopensource/ohmyopensource-guidelines) and open the pull request against `dev`. Every page has a link that opens its file on GitHub.

## License

[CC0 1.0 Universal](LICENSE). The files in `docs/.vitepress/theme/tokens` and `docs/.vitepress/generated` come from OhMyUI!, and are released with it under the [Mozilla Public License 2.0](https://github.com/ohmyopensource/ohmyui/blob/main/LICENSE).
