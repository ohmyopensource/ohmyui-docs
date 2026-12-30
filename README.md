# OhMyUI! - Documentation

Documentation of OhMyUI!: setup, design tokens, components and contributor guides for Angular, React and Flutter.

## What it is

This repository holds the documentation site of [OhMyUI!](https://github.com/ohmyopensource/ohmyui), the design system of OhMyOpenSource!, published at [docs.ui.ohmyopensource.org](https://docs.ui.ohmyopensource.org). The site is built with [VitePress](https://vitepress.dev) from the Markdown files of the `docs` folder. The source code of the components is in the [ohmyui](https://github.com/ohmyopensource/ohmyui) repository.

| Folder                 | Contents                                                                 |
| ---------------------- | ------------------------------------------------------------------------ |
| `docs/getting-started` | What OhMyUI! is and how to install it in Angular, React and Flutter      |
| `docs/public`          | Files served as they are, such as the logo                               |
| `docs/.vitepress`      | Configuration of the site: names and links, navigation, sidebars, colors |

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

## Publishing

`dev` holds the documentation of the next version of OhMyUI!, `main` the one of the released version. Vercel publishes `main` on the site, and builds a preview of every other branch.

## Contributing

Read the [OhMyOpenSource! guidelines](https://github.com/ohmyopensource/ohmyopensource-guidelines) and open the pull request against `dev`. Every page has a link that opens its file on GitHub.

## License

[CC0 1.0 Universal](LICENSE). OhMyUI! itself is released under the [Mozilla Public License 2.0](https://github.com/ohmyopensource/ohmyui/blob/main/LICENSE).
