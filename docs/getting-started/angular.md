---
description: Install OhMyUI! in an Angular application, include its styles and use the first components.
---

# Angular

## Requirements

- Angular 22
- [`@lucide/angular`](https://www.npmjs.com/package/@lucide/angular) 1.68 or later, for the icons

The components run in the browsers that Angular 22 supports.

## Install the packages

::: code-group

```bash [npm]
npm install @ohmyopensource/ohmyui-angular @ohmyopensource/ohmyui-tokens @lucide/angular
```

```bash [pnpm]
pnpm add @ohmyopensource/ohmyui-angular @ohmyopensource/ohmyui-tokens @lucide/angular
```

```bash [yarn]
yarn add @ohmyopensource/ohmyui-angular @ohmyopensource/ohmyui-tokens @lucide/angular
```

:::

Keep the two OhMyUI! packages at the same version: the components read the tokens of their own release.

## Include the styles

Import the stylesheet of the tokens once, in the global styles. The second rule gives the look of OhMyUI! to the rest of the page:

::: code-group

```css [src/styles.css]
@import '@ohmyopensource/ohmyui-tokens/styles.css';

body {
  font-family: var(--ohmyui-font-family-body);
  color: var(--ohmyui-color-text-default);
  background-color: var(--ohmyui-color-surface-default);
}
```

:::

The components carry their own styles, so there is nothing else to include.

## Use the components

Every component is standalone: import it in the component that uses it.

::: code-group

```ts [src/app/contact.ts]
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { LucideSend } from '@lucide/angular';
import {
  ButtonComponent,
  InputComponent,
} from '@ohmyopensource/ohmyui-angular';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, ButtonComponent, InputComponent],
  template: `
    <ohmyui-input label="Email" type="email" [formControl]="email" />
    <ohmyui-button label="Send" [icon]="sendIcon" (clicked)="send()" />
  `,
})
export class ContactComponent {
  readonly email = new FormControl('');
  readonly sendIcon = LucideSend.icon;

  send(): void {
    console.log(this.email.value);
  }
}
```

:::

Three habits hold for every component:

- **Width**: a component fills its container, apart from the ones with a size of their own, such as Badge. To make a button narrower, make its container narrower.
- **Icons**: an icon is passed as its data, `LucideSend.icon`.
- **Events**: outputs have a name in the past tense, such as `clicked`, `selected` and `closed`.

## Turn on the dark theme

The components use the dark theme inside an element with the `dark-theme` class. The application sets it, usually on the root element:

```ts
document.documentElement.classList.toggle('dark-theme', dark);
```

## Change the language

The texts of the components are in English. `provideOhmyuiI18n` sets Italian:

::: code-group

```ts [src/app/app.config.ts]
import { ApplicationConfig } from '@angular/core';
import { provideOhmyuiI18n } from '@ohmyopensource/ohmyui-angular';

export const appConfig: ApplicationConfig = {
  providers: [provideOhmyuiI18n({ locale: 'it' })],
};
```

:::

## Next steps

- [Colors and fonts](/guides/colors): give the components the look of your brand
- [Dark theme](/guides/dark-theme): follow the device, or remember the choice of the user
- [Icons](/guides/icons): find an icon, and use one of your own
- [Languages](/guides/languages): change the language, or a single text
- [Forms](/guides/forms): values, errors and validation
- [Accessibility](/guides/accessibility): what is left to your application
