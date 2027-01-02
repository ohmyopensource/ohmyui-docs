---
description: What OhMyUI! is, what it contains and which package to install for Angular, React and Flutter.
---

# Introduction

OhMyUI! is the design system of [OhMyOpenSource!](https://github.com/ohmyopensource). It gives an application its buttons, fields, tables, dialogs and chats already drawn, so that the work goes into what the application does.

The same components exist for Angular, React and Flutter, with the same look. A team that builds a site in Angular and an app in Flutter gets one product, not two that resemble each other.

## What you get

- **[About 80 components](/components/overview)**: actions, form fields, navigation, dialogs and notifications, tables and lists, media, chat.
- **Two themes**, light and dark, both checked against the color contrast of [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/).
- **Two languages**, English and Italian, for the texts that the components write and for the ones that only screen readers read.
- **Design tokens** for colors, sizes and fonts. Every component reads them, so a change to a token reaches all of them.

## Packages

Install the package of your platform. The packages have one version number and are released together.

| Package                          | Platform       | Contents                                                         |
| -------------------------------- | -------------- | ---------------------------------------------------------------- |
| `@ohmyopensource/ohmyui-angular` | Angular 22     | Standalone components and directives                             |
| `@ohmyopensource/ohmyui-react`   | React 19       | Components with the HTML and the styles of the Angular ones      |
| `ohmyui_flutter`                 | Flutter 3.50   | Widgets, tokens, icons and fonts, in one package                 |
| `@ohmyopensource/ohmyui-tokens`  | Angular, React | Design tokens as CSS custom properties, and the fonts            |
| `@ohmyopensource/ohmyui-core-js` | Angular, React | Logic shared by the web libraries, which install it on their own |

::: warning Not on npm and pub.dev yet
The first version on the two registries will be 0.6.0. The commands of these pages work from that version on.
:::

## Versions

Versions 0.x are development releases: the public API can change from one minor version to the next. The [changelog](https://github.com/ohmyopensource/ohmyui/blob/main/CHANGELOG.md) lists the changes of every version.

## Next steps

Install OhMyUI! in your application:

- [Angular](./angular)
- [React](./react)
- [Flutter](./flutter)

Then look at the [components](/components/overview), read the [guides](/guides/colors), and use the [design tokens](/tokens/overview) in your own components.

To know why OhMyUI! is made this way, read the [decisions](/decisions/overview). To change it, see how to [contribute](/contributing/overview).
