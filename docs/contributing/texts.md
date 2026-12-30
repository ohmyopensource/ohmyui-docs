---
description: Correct or add a text of the components of OhMyUI!, and add a language to the three platforms.
---

# Texts and languages

The components never have a text in their code, not even one that only screen readers read. Apart from the words of the dates, all of them are in `packages/ohmyui-i18n/src`, in one file for each language, and every platform takes them from there.

## Correct a text

Edit it in `en.json` or `it.json`, where the texts are grouped by component:

```json
{
  "badge": {
    "remove": "Remove {label}",
    "removeUnlabeled": "Remove"
  }
}
```

The component fills the words in braces, so every language keeps the same ones. Then write the files of the platforms again, and commit them:

```bash
pnpm nx run ohmyui-i18n:generate
```

The command stops when a language misses a text or a word in braces, and says which one.

## Add a text

Add it to every language, under the name of the component, and run the same command. Then read it:

::: code-group

```ts [Angular]
private readonly i18n = inject(OhmyuiI18n);

get removeLabel(): string {
  return this.i18n.messages().badge.removeUnlabeled;
}
```

```tsx [React]
const texts = useOhmyuiI18n().messages.badge;
```

```dart [Flutter]
final OhmyuiBadgeMessages texts = OhmyuiI18n.of(context).badge;
```

:::

## Add a language

Take French, `fr`, as an example.

1. **Translate the texts.** Copy `en.json` to `fr.json`, translate the values and run the command above. Now the three platforms have the texts.
2. **Complete the web.** The names of the months and the formats come from the browser. What the browser does not say is in `packages/ohmyui-core-js/src/lib`:

   | File                          | What to add                                               |
   | ----------------------------- | --------------------------------------------------------- |
   | `calendar/calendar-date.ts`   | The order of day and month, and the first day of the week |
   | `time-picker/clock-time.ts`   | A clock of 12 or 24 hours                                 |
   | `number-input/number-text.ts` | The sign of the decimals, when it is not a point          |

   For the first two, TypeScript stops the build until the language is there.

3. **Complete Flutter.** Flutter does not give the names of the months, so the words of the dates are in the package, in `packages/ohmyui_flutter/lib/src`:

   | File                               | What to add                                                      |
   | ---------------------------------- | ---------------------------------------------------------------- |
   | `calendar/date_language.dart`      | The names of the months and of the days, and the order of a date |
   | `relative_time/relative_text.dart` | The words of a time passed, such as "3 minutes ago"              |
   | `time_picker/clock.dart`           | A clock of 12 or 24 hours                                        |
   | `number_input/number_text.dart`    | The sign of the decimals, when it is not a point                 |
   | `reactions/reaction_list.dart`     | The short form of the large numbers, such as "1.2K"              |

4. **Show it.** Add the language to the menus of the two Storybooks, in `.storybook/locale.ts` and `.storybook/locale.tsx`, and to the one of Widgetbook, in `lib/main.dart`.

Then open Calendar, TimePicker, NumberInput and RelativeTime in the new language: they are the components where a language shows the most.
