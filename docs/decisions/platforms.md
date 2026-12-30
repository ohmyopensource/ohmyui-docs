---
description: Why OhMyUI! has three libraries instead of web components, why React draws the HTML of Angular, what the JavaScript core is and why the Flutter widgets do not use Material.
---

# Platforms

## One library for each platform

**The problem.** The same components are needed in Angular, in React and in Flutter.

**The alternatives.**

- Web components: one library for every web framework. The forms, the types and the rendering on a server still need a layer for each framework, and Flutter gets nothing.
- Flutter everywhere, also on the web: one library, but a site written in Angular or React cannot use it.
- A library for each platform, written in its own way.

**The choice.** Three libraries. In Angular a field is a form control, in React it works with state and form actions, in Flutter it is a widget. If you know the platform, you already know how to use OhMyUI!.

**What it costs.** Every component is written three times. To keep them equal, whatever can have one source has one:

| Part              | Angular           | React                      | Flutter                    |
| ----------------- | ----------------- | -------------------------- | -------------------------- |
| Tokens            | `ohmyui-tokens`   | `ohmyui-tokens`            | Generated from the same    |
| Texts             | `ohmyui-i18n`     | `ohmyui-i18n`              | Generated from the same    |
| Icons             | Lucide            | Lucide                     | Lucide                     |
| Styles            | **The source**    | Converted from Angular     | Drawn with the same tokens |
| Logic             | `ohmyui-core-js`  | `ohmyui-core-js`           | Written in Dart            |
| Look and behavior | **The reference** | Same HTML, same attributes | Same look, native behavior |

## React draws the HTML of Angular

**The problem.** Two web libraries written apart become two different libraries: a shadow here, a missing label there.

**The choice.** The Angular component comes first and sets the look and the behavior. The React one draws the same HTML, with the same classes and the same attributes for screen readers. It has no CSS of its own: a script converts the one of Angular.

A correction to a style reaches both libraries, and so does the check of the contrast.

**What it costs.** A component arrives in React after Angular. And the page has an element more around each component, such as `<ohmyui-button>`, which comes from Angular.

## A core for JavaScript

**The problem.** The days of a month, the search in a list, the place of a menu next to its button: this logic does not depend on Angular or React, and two copies would have two sets of errors.

**The choice.** `ohmyui-core-js` holds it, in TypeScript and without a framework. The two libraries install it on their own, and an application never imports it. A library for another JavaScript framework would write only its components.

The name says the language because Flutter cannot use it: Dart does not run TypeScript. The logic of the widgets is in the Flutter package. A core exists for a language only when two packages need it.

**What it costs.** One more package in the project, always at the version of the library.

## Flutter without Material

**The problem.** The widgets of Material and Cupertino carry the look of Android and of iOS. With a theme on top, something of theirs always comes through: a shape, a density, an animation.

**The alternatives.** Material with a theme, which is the shortest way. Or the widgets layer of Flutter, the one that Material itself is built on.

**The choice.** The widgets layer. OhMyUI! looks the same on every device and works in any application, with Material, with Cupertino or with neither. The behavior is the one of the device: the size of the touch area, the scroll, the menu of the selected text.

It also keeps the package out of a change of Flutter, which is [moving Material and Cupertino](https://docs.flutter.dev/release/breaking-changes/material-ui-and-cupertino-ui) from its SDK to packages of their own.

The package has no plugin either. To open a link or to show a web page, the application passes the function or the widget that it prefers.

**What it costs.** What Material gives ready, OhMyUI! writes and keeps up to date by itself.
