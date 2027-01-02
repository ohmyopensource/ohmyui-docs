---
description: Install OhMyUI! in a React application, include its styles and use the first components.
---

# React

## Requirements

- React 19
- [`lucide-react`](https://www.npmjs.com/package/lucide-react) 1.68 or later, for the icons

## Install the packages

::: code-group

```bash [npm]
npm install @ohmyopensource/ohmyui-react @ohmyopensource/ohmyui-tokens lucide-react
```

```bash [pnpm]
pnpm add @ohmyopensource/ohmyui-react @ohmyopensource/ohmyui-tokens lucide-react
```

```bash [yarn]
yarn add @ohmyopensource/ohmyui-react @ohmyopensource/ohmyui-tokens lucide-react
```

:::

Keep the two OhMyUI! packages at the same version: the components read the tokens of their own release.

## Include the styles

Import the two stylesheets once, in the entry point of the application: the tokens first, then the components.

::: code-group

```tsx [src/main.tsx]
import '@ohmyopensource/ohmyui-tokens/styles.css';
import '@ohmyopensource/ohmyui-react/styles.css';
```

:::

To give the look of OhMyUI! to the rest of the page, add this rule to the styles of the application:

```css
body {
  font-family: var(--ohmyui-font-family-body);
  color: var(--ohmyui-color-text-default);
  background-color: var(--ohmyui-color-surface-default);
}
```

## Use the components

::: code-group

```tsx [src/contact.tsx]
import { useState } from 'react';
import { Send } from 'lucide-react';
import { OhmyuiButton, OhmyuiInput } from '@ohmyopensource/ohmyui-react';

export function Contact() {
  const [email, setEmail] = useState('');
  return (
    <>
      <OhmyuiInput
        label="Email"
        type="email"
        value={email}
        onInputChange={setEmail}
      />
      <OhmyuiButton
        label="Send"
        icon={<Send />}
        onClicked={() => console.log(email)}
      />
    </>
  );
}
```

:::

Four habits hold for every component:

- **Names**: what the package exports starts with `Ohmyui`, so `OhmyuiImage` does not clash with the `Image` of the browser or of Next.js. The texts of these pages use the short name, Image.
- **Width**: a component fills its container, apart from the ones with a size of their own, such as Badge. To make a button narrower, make its container narrower.
- **Icons**: an icon is an element of `lucide-react`, `<Send />`.
- **Events**: a callback starts with `on` and says what happened, such as `onClicked` and `onClosed`.

A field can also keep its own value: leave `value` out, give it a `name`, and the value goes into the data of its `<form>`.

## Open the internal links with your router

`OhmyuiRouterProvider` takes the function that changes page in your router, here the one of React Router. Without it, the internal links of the components load the page again.

```tsx
import { useNavigate } from 'react-router';
import { OhmyuiRouterProvider } from '@ohmyopensource/ohmyui-react';

function Root() {
  const navigate = useNavigate();
  return (
    <OhmyuiRouterProvider navigate={navigate}>
      <App />
    </OhmyuiRouterProvider>
  );
}
```

With Next.js, pass `router.push` of `useRouter()`.

## Turn on the dark theme

The components use the dark theme inside an element with the `dark-theme` class. The application sets it, usually on the root element:

```ts
document.documentElement.classList.toggle('dark-theme', dark);
```

## Change the language

The texts of the components are in English. `OhmyuiI18nProvider` sets Italian for the components inside it:

```tsx
import { OhmyuiI18nProvider } from '@ohmyopensource/ohmyui-react';

<OhmyuiI18nProvider locale="it">
  <App />
</OhmyuiI18nProvider>;
```

## Next steps

- [Colors and fonts](/guides/colors): give the components the look of your brand
- [Dark theme](/guides/dark-theme): follow the device, or remember the choice of the user
- [Icons](/guides/icons): find an icon, and use one of your own
- [Languages](/guides/languages): change the language, or a single text
- [Forms](/guides/forms): values, errors and validation
- [Accessibility](/guides/accessibility): what is left to your application
