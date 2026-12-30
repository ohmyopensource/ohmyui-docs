---
description: Why OhMyUI! is made the way it is, the choices behind it in one table, and what is left out of it on purpose.
---

# Decisions

A design system is a long list of choices, and the code shows only the ones that won. These pages say why: the problem, the other ways to solve it, the choice and what it costs.

## Where they come from

OhMyOpenSource! makes many applications, and each one used to start again from its buttons. OhMyUI! exists so that a new application starts with its interface already made, and the work goes into what the application does. Three rules follow, and every decision respects them:

1. **One look.** A product of OhMyOpenSource! is recognized from its interface, on the web and on a phone. The colors can change, the style stays.
2. **For everyone.** Any application can use it, with any license and next to any other library.
3. **What is missing gets added.** A component that two applications need belongs here, not in both of them.

## The decisions

| Decision                                                                        | In short                                                            |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| [MPL 2.0](./license)                                                            | Any application can use it, and the changes to it come back         |
| [No CSS framework](./styles#no-css-framework)                                   | Plain CSS with custom properties, which works next to any framework |
| [Tokens, not options](./styles#tokens-not-options)                              | Options say what a component is, tokens say how it looks            |
| [A class for the dark theme](./styles#a-class-for-the-dark-theme)               | The application decides the theme, not the device                   |
| [One library for each platform](./platforms#one-library-for-each-platform)      | Angular, React and Flutter components, not one layer for all        |
| [React draws the HTML of Angular](./platforms#react-draws-the-html-of-angular)  | One stylesheet and one behavior for the web                         |
| [A core for JavaScript](./platforms#a-core-for-javascript)                      | The logic of the web components is written once                     |
| [Flutter without Material](./platforms#flutter-without-material)                | The same look on every device, with the behavior of the device      |
| [The container decides the width](./components#the-container-decides-the-width) | A component fills its place, and the layout stays yours             |
| [Native elements first](./components#native-elements-first)                     | Keyboard, forms and screen readers work as the browser made them    |
| [Lucide icons](./components#lucide-icons)                                       | One set of icons on the three platforms                             |
| [No network](./components#no-network)                                           | A component shows and tells, the application sends and loads        |
| [Dates are not instants](./components#dates-are-not-instants)                   | On the web a date is a text, the same day in every time zone        |

## What is not in OhMyUI!

From a button to a data table, the parts of an interface are in. What grows into a product of its own is out: charts, a calendar of events, a rich text editor, the layout of whole pages. Each of them needs its own releases and dependencies, so it belongs in a package apart, built on OhMyUI!.

## Change a decision

A decision holds until there is a better one. To discuss it, open an [issue](https://github.com/ohmyopensource/ohmyui/issues) and start from its cost: if the cost has grown, or a new alternative costs less, it is time to choose again.
