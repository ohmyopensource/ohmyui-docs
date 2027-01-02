---
description: Toast of OhMyUI! for Angular, React and Flutter, a message that appears over the page and goes away by itself.
components: [ToastContainer]
---

<script setup>
import examples from '../.vitepress/generated/toast.json';
</script>

# Toast

A message over the page that tells how something went, and goes away by itself. Show it from any code: a component, a service, the answer of a request.

<Example :html="examples.basic" layout="stack" />

<!-- picture
<OhmyuiToastItem toast={toasts[0]} />
-->

::: code-group

```ts [Angular]
import { Injectable, inject } from '@angular/core';
import { ToastService } from '@ohmyopensource/ohmyui-angular';

@Injectable({ providedIn: 'root' })
export class PlanService {
  private readonly toast = inject(ToastService);

  save(): void {
    this.toast.success('Your study plan is saved');
  }
}
```

```tsx [React]
import { ohmyuiToast } from '@ohmyopensource/ohmyui-react';

export function save() {
  ohmyuiToast.success('Your study plan is saved');
}
```

```dart [Flutter]
void save() {
  ohmyuiToast.success('Your study plan is saved');
}
```

:::

A toast is gone in a few seconds. What the user has to do or to remember belongs to the page, in an [Alert](./alert), and the error of a field belongs to its field.

## The container

One container draws the toasts of the whole application. Put it once, at the root.

::: code-group

```ts [Angular]
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastContainerComponent } from '@ohmyopensource/ohmyui-angular';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ToastContainerComponent],
  template: `
    <router-outlet />
    <ohmyui-toast-container />
  `,
})
export class AppComponent {}
```

```tsx [React]
import { OhmyuiToastContainer } from '@ohmyopensource/ohmyui-react';

export function Root() {
  return (
    <>
      <App />
      <OhmyuiToastContainer />
    </>
  );
}
```

```dart [Flutter]
OhmyuiTheme(
  child: MaterialApp(
    builder: (BuildContext context, Widget? child) =>
        OhmyuiToastContainer(child: child!),
    home: const HomePage(),
  ),
);
```

:::

## Kinds

<Example :html="examples.kinds" layout="stack" />

<!-- picture
<div>
  {toasts.slice(0, 5).map((toast) => (
    <OhmyuiToastItem key={toast.id} toast={toast} />
  ))}
</div>
-->

::: code-group

```ts [Angular]
toast.success('Your study plan is saved');
toast.error('The server did not answer');
toast.warning('The enrollment closes tomorrow');
toast.info('The room of the lesson has changed');
toast.neutral('You are in the group again');
```

```tsx [React]
ohmyuiToast.success('Your study plan is saved');
ohmyuiToast.error('The server did not answer');
ohmyuiToast.warning('The enrollment closes tomorrow');
ohmyuiToast.info('The room of the lesson has changed');
ohmyuiToast.neutral('You are in the group again');
```

```dart [Flutter]
ohmyuiToast.success('Your study plan is saved');
ohmyuiToast.error('The server did not answer');
ohmyuiToast.warning('The enrollment closes tomorrow');
ohmyuiToast.info('The room of the lesson has changed');
ohmyuiToast.show('You are in the group again');
```

:::

## Title and action

<Example :html="examples.action" layout="stack" />

<!-- picture
<OhmyuiToastItem toast={toasts[5]} />
-->

::: code-group

```ts [Angular]
toast.error('The connection went down at 64%.', {
  title: 'Notes.pdf is not uploaded',
  action: { label: 'Try again', onClick: () => upload() },
});
```

```tsx [React]
ohmyuiToast.error('The connection went down at 64%.', {
  title: 'Notes.pdf is not uploaded',
  action: { label: 'Try again', onClick: () => upload() },
});
```

```dart [Flutter]
ohmyuiToast.error(
  'The connection went down at 64%.',
  title: 'Notes.pdf is not uploaded',
  action: OhmyuiToastAction(label: 'Try again', onPressed: upload),
);
```

:::

The button runs the action and closes the toast. Do not leave the action only there: a user who reads slowly, or is away, does not find it anymore.

## Time and place

A toast stays for 4 seconds, an error for 6, and up to five of them fit in one place: a new one closes the oldest. Change it for the whole application.

::: code-group

```ts [Angular]
import { ApplicationConfig } from '@angular/core';
import { provideOhmyuiToast } from '@ohmyopensource/ohmyui-angular';

export const appConfig: ApplicationConfig = {
  providers: [provideOhmyuiToast({ position: 'bottom-right', duration: 5000 })],
};
```

```tsx [React]
<OhmyuiToastContainer position="bottom-right" duration={5000} />
```

```dart [Flutter]
OhmyuiToastContainer(
  position: .bottomEnd,
  duration: const Duration(seconds: 5),
  child: child!,
);
```

:::

Each toast can have its own too, with these options.

| Option        | What it does                                                                                |
| ------------- | ------------------------------------------------------------------------------------------- |
| `title`       | Bold text above the message                                                                 |
| `duration`    | Time before it closes: milliseconds on the web, a `Duration` in Flutter. With zero it stays |
| `position`    | Corner or side of the screen                                                                |
| `dismissible` | Whether the user can close it. True unless you say something else                           |
| `action`      | Button inside the toast                                                                     |

The time stops while the mouse or the focus is on the toast, and while the user drags it. Dragging it to a side closes it, and so does Escape when the focus is inside.

## Closing it from the code

The methods that show a toast return its identifier.

| Method                      | What it does                           |
| --------------------------- | -------------------------------------- |
| `dismiss(id)`               | Closes a toast                         |
| `dismissAll()`              | Closes all of them                     |
| `dismissPosition(position)` | Closes the ones in one place           |
| `pause(id)`                 | Stops the time of a toast              |
| `resume(id)`                | Starts it again, from where it stopped |

Screen readers read each toast by themselves, with its kind, its title and its message: errors and warnings at once, the others when they are free.

## Options

<!--@include: ../.vitepress/generated/toast.md-->
