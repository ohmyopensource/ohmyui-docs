---
description: Set the language of the texts of OhMyUI!, change it while the application runs, replace single texts and add a language.
---

# Languages

The components write some texts on their own: the names of the months, "No results", the labels that only screen readers read. They exist in English and in Italian. Your texts, such as the label of a button, stay yours: the components show them as they are.

## Set the language

On the web the language is English until the application sets another one. In Flutter it follows the application.

::: code-group

```ts [Angular]
import { ApplicationConfig } from '@angular/core';
import { provideOhmyuiI18n } from '@ohmyopensource/ohmyui-angular';

export const appConfig: ApplicationConfig = {
  providers: [provideOhmyuiI18n({ locale: 'it' })],
};
```

```tsx [React]
import { OhmyuiI18nProvider } from '@ohmyopensource/ohmyui-react';

<OhmyuiI18nProvider locale="it">
  <App />
</OhmyuiI18nProvider>;
```

```dart [Flutter]
// The widgets use the language that the device asks for, among these.
WidgetsApp(
  supportedLocales: const <Locale>[Locale('en'), Locale('it')],
  // …
);
```

:::

The language also decides how the components write dates, times and numbers: `12/30/2026` in English, `30/12/2026` in Italian.

On the web, set the `lang` attribute of the page too, `<html lang="it">`. Screen readers choose their voice from it.

## Change it while the application runs

::: code-group

```ts [Angular]
import { Component, inject } from '@angular/core';
import { OhmyuiI18n } from '@ohmyopensource/ohmyui-angular';

@Component({
  selector: 'app-language',
  template: `<button type="button" (click)="setItalian()">Italiano</button>`,
})
export class LanguageComponent {
  private readonly i18n = inject(OhmyuiI18n);

  setItalian(): void {
    this.i18n.setLocale('it');
  }
}
```

```tsx [React]
import { useState } from 'react';
import {
  OhmyuiI18nProvider,
  type OhmyuiLocale,
} from '@ohmyopensource/ohmyui-react';

export function Root() {
  const [locale, setLocale] = useState<OhmyuiLocale>('en');
  return (
    <OhmyuiI18nProvider locale={locale}>
      <App onLocaleChange={setLocale} />
    </OhmyuiI18nProvider>
  );
}
```

```dart [Flutter]
// Around a part of the application, or around all of it.
OhmyuiI18n(locale: const Locale('it'), child: const HomePage());
```

:::

Every component inside changes at once.

## Replace a text

Give only the texts that you want to change: the others keep their value. The words in braces are filled by the component, so keep the ones that you need.

::: code-group

```ts [Angular]
provideOhmyuiI18n({
  locale: 'it',
  messages: { it: { badge: { remove: 'Togli {label}' } } },
});
```

```tsx [React]
<OhmyuiI18nProvider
  locale="it"
  messages={{ it: { badge: { remove: 'Togli {label}' } } }}
>
  <App />
</OhmyuiI18nProvider>
```

```dart [Flutter]
OhmyuiI18n(
  messages: <String, OhmyuiMessages>{
    'it': OhmyuiMessages.it.copyWith(
      badge: OhmyuiMessages.it.badge.copyWith(remove: 'Togli {label}'),
    ),
  },
  child: const HomePage(),
);
```

:::

The texts are grouped by component. The whole list is in [en.json](https://github.com/ohmyopensource/ohmyui/blob/main/packages/ohmyui-i18n/src/en.json), and its groups and names are the same on the three platforms.

## Add a language

In Flutter, `messages` also takes a language that the package does not have:

```dart
OhmyuiI18n(
  messages: <String, OhmyuiMessages>{
    'fr': OhmyuiMessages.en.copyWith(
      badge: OhmyuiMessages.en.badge.copyWith(remove: 'Retirer {label}'),
      // …
    ),
  },
  child: const HomePage(),
);
```

The dates stay in English, because their names and formats are part of the package. On the web the languages are the two of the library.

The best way to add a language is to add it to OhMyUI!: it is one file of texts, `en.json` translated, and every platform gets it. Open an [issue](https://github.com/ohmyopensource/ohmyui/issues) to say which one.
