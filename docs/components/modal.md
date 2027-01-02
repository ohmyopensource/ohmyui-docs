---
description: Modal of OhMyUI! for Angular, React and Flutter, a dialog over the page, in the center, on a side or over the whole screen.
components: [Modal]
---

<script setup>
import examples from '../.vitepress/generated/modal.json';
</script>

# Modal

A modal stops what the user is doing to ask for a confirmation, or for a few data, and covers the page until it closes. To tell that something is done use a [Toast](./toast), and for a message that stays in the page an [Alert](./alert).

<Example :html="examples.basic" layout="screen" />

::: code-group

```ts [Angular]
import { Component } from '@angular/core';
import {
  ButtonComponent,
  ModalComponent,
} from '@ohmyopensource/ohmyui-angular';

@Component({
  selector: 'app-withdraw',
  imports: [ButtonComponent, ModalComponent],
  template: `
    <ohmyui-button
      label="Withdraw"
      variant="outline-error"
      (clicked)="isOpen = true"
    />
    <ohmyui-modal
      title="Withdraw from the exam?"
      confirmLabel="Withdraw"
      confirmVariant="error"
      [(visible)]="isOpen"
      (confirmed)="withdraw()"
    >
      You can enroll again until 12 October.
    </ohmyui-modal>
  `,
})
export class WithdrawComponent {
  isOpen = false;

  withdraw(): void {
    console.log('Withdrawn');
  }
}
```

```tsx [React]
<OhmyuiButton
  label="Withdraw"
  variant="outline-error"
  onClicked={() => setIsOpen(true)}
/>
<OhmyuiModal
  title="Withdraw from the exam?"
  confirmLabel="Withdraw"
  confirmVariant="error"
  visible={isOpen}
  onVisibleChange={setIsOpen}
  onConfirmed={withdraw}
>
  You can enroll again until 12 October.
</OhmyuiModal>
```

```dart [Flutter]
OhmyuiButton(
  label: 'Withdraw',
  variant: .outlineError,
  onPressed: () async {
    final bool? confirmed = await showOhmyuiModal<bool>(
      context: context,
      title: 'Withdraw from the exam?',
      confirmLabel: 'Withdraw',
      confirmVariant: .error,
      onConfirmed: () => true,
      builder: (BuildContext context) =>
          const OhmyuiText('You can enroll again until 12 October.'),
    );
    if (confirmed ?? false) withdraw();
  },
);
```

:::

On the web the modal is in the page, and `visible` opens it. In Flutter `showOhmyuiModal` opens it, and completes with the value that `onConfirmed` returns, or with null when the user gives up.

Say in the title what is about to happen, and repeat the same verb on the button: "Withdraw" is clearer than "OK".

## Place

`type` puts the modal in the `center`, on a side, or over the whole screen with `fullscreen`. A side is good for the filters of a list, or for the details of a row.

<Example :html="examples.drawer" layout="screen" />

::: code-group

```html [Angular]
<ohmyui-modal
  type="drawer-right"
  title="Filters"
  confirmLabel="Show the exams"
  [drawerSize]="360"
  [(visible)]="isOpen"
  (confirmed)="filter()"
>
  <ohmyui-checkbox-group label="Session">
    <ohmyui-checkbox label="Autumn" [(checked)]="isAutumn" />
    <ohmyui-checkbox label="Winter" [(checked)]="isWinter" />
  </ohmyui-checkbox-group>
</ohmyui-modal>
```

```tsx [React]
<OhmyuiModal
  type="drawer-right"
  title="Filters"
  confirmLabel="Show the exams"
  drawerSize={360}
  visible={isOpen}
  onVisibleChange={setIsOpen}
  onConfirmed={filter}
>
  <OhmyuiCheckboxGroup label="Session">
    <OhmyuiCheckbox label="Autumn" defaultChecked />
    <OhmyuiCheckbox label="Winter" />
  </OhmyuiCheckboxGroup>
</OhmyuiModal>
```

```dart [Flutter]
showOhmyuiModal<void>(
  context: context,
  type: .drawerEnd,
  title: 'Filters',
  confirmLabel: 'Show the exams',
  drawerSize: 360,
  onConfirmed: filter,
  builder: (BuildContext context) => const SessionFilters(),
);
```

:::

`size` is the width in the center, `drawerSize` the one of a side. At the top and at the bottom the modal is as high as its content, unless `sheetSize` says something else. On a phone the one in the center goes to the bottom of the screen.

On the web the sides are `drawer-left` and `drawer-right`. In Flutter they are `drawerStart` and `drawerEnd`, and follow the direction of the language.

## Footer

`confirmLabel` adds the button to cancel and the one to confirm. For other buttons, give the modal a footer of yours.

<Example :html="examples.footer" layout="screen" />

::: code-group

```html [Angular]
<ohmyui-modal title="Send the application?" [(visible)]="isOpen">
  The office reads it from Monday.
  <ohmyui-button
    footer
    label="Keep it as a draft"
    variant="ghost"
    (clicked)="saveDraft()"
  />
  <ohmyui-button footer label="Send" (clicked)="send()" />
</ohmyui-modal>
```

```tsx [React]
<OhmyuiModal
  title="Send the application?"
  visible={isOpen}
  onVisibleChange={setIsOpen}
  footer={
    <>
      <OhmyuiButton
        label="Keep it as a draft"
        variant="ghost"
        onClicked={saveDraft}
      />
      <OhmyuiButton label="Send" onClicked={send} />
    </>
  }
>
  The office reads it from Monday.
</OhmyuiModal>
```

```dart [Flutter]
showOhmyuiModal<bool>(
  context: context,
  title: 'Send the application?',
  footerBuilder: (BuildContext context) => Row(
    mainAxisSize: .min,
    spacing: OhmyuiTokens.spacing2,
    children: <Widget>[
      OhmyuiButton(
        label: 'Keep it as a draft',
        variant: .ghost,
        onPressed: () => Navigator.pop(context, false),
      ),
      OhmyuiButton(
        label: 'Send',
        onPressed: () => Navigator.pop(context, true),
      ),
    ],
  ),
  builder: (BuildContext context) =>
      const OhmyuiText('The office reads it from Monday.'),
);
```

:::

These buttons do not close the modal. On the web set `visible` to false, in Flutter call `Navigator.pop`, with the value that the modal gives back.

## When it stays open

With `persistent` only the buttons close the modal: a click outside and Escape shake it. Use it when closing by mistake would lose what the user wrote.

With `closeOnConfirm` to false the confirm button does not close it either. Send the data, close the modal when the answer arrives, and write the error inside it when something goes wrong.

## Keyboard

| Key    | What it does                                   |
| ------ | ---------------------------------------------- |
| Tab    | Moves between the controls, without leaving it |
| Escape | Closes the modal, unless it is persistent      |

When the modal opens the focus goes inside, and when it closes it goes back where it was. The page under it does not scroll.

On the web the modal is placed in the window. Keep it out of the elements with a `transform` or a `filter`, which would become its window.

## Options

<!--@include: ../.vitepress/generated/modal.md-->
