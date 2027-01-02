---
description: Alert of OhMyUI! for Angular, React and Flutter, a message inside the page, in nine colors and three styles, with actions.
components: [Alert]
---

<script setup>
import examples from '../.vitepress/generated/alert.json';
</script>

# Alert

A message that stays in the page, next to what it is about. For one that appears over the page and goes away, use a [Toast](./toast).

<Example :html="examples.basic" layout="full" />

::: code-group

```html [Angular]
<ohmyui-alert variant="warning" title="You are offline">
  Your changes are saved on this device.
</ohmyui-alert>
```

```tsx [React]
<OhmyuiAlert variant="warning" title="You are offline">
  Your changes are saved on this device.
</OhmyuiAlert>
```

```dart [Flutter]
const OhmyuiAlert(
  variant: .warning,
  title: 'You are offline',
  message: 'Your changes are saved on this device.',
);
```

:::

Say what happened and what the user can do. Without a title the message alone is enough.

## Variants

The color tells the kind of message, and so does the icon. Screen readers say it in words.

<Example :html="examples.variants" layout="full" />

::: code-group

```html [Angular]
<ohmyui-alert variant="success" title="You are enrolled" />
<ohmyui-alert variant="error" title="The payment did not go through" />
<ohmyui-alert variant="warning" title="The enrollment closes tomorrow" />
<ohmyui-alert variant="info" title="The exam is in room B" />
<ohmyui-alert variant="neutral" title="This course is from last year" />
```

```tsx [React]
<OhmyuiAlert variant="success" title="You are enrolled" />
<OhmyuiAlert variant="error" title="The payment did not go through" />
<OhmyuiAlert variant="warning" title="The enrollment closes tomorrow" />
<OhmyuiAlert variant="info" title="The exam is in room B" />
<OhmyuiAlert variant="neutral" title="This course is from last year" />
```

```dart [Flutter]
const OhmyuiAlert(variant: .success, title: 'You are enrolled');
const OhmyuiAlert(variant: .error, title: 'The payment did not go through');
const OhmyuiAlert(variant: .warning, title: 'The enrollment closes tomorrow');
const OhmyuiAlert(variant: .info, title: 'The exam is in room B');
const OhmyuiAlert(variant: .neutral, title: 'This course is from last year');
```

:::

There are `primary`, `secondary` and `tertiary` too, for a message in the colors of the application.

## Styles

<Example :html="examples.appearances" layout="full" />

::: code-group

```html [Angular]
<ohmyui-alert appearance="soft" title="The exam is in room B" />
<ohmyui-alert appearance="outline" title="The exam is in room B" />
<ohmyui-alert appearance="filled" title="The exam is in room B" />
```

```tsx [React]
<OhmyuiAlert appearance="soft" title="The exam is in room B" />
<OhmyuiAlert appearance="outline" title="The exam is in room B" />
<OhmyuiAlert appearance="filled" title="The exam is in room B" />
```

```dart [Flutter]
const OhmyuiAlert(appearance: .soft, title: 'The exam is in room B');
const OhmyuiAlert(appearance: .outline, title: 'The exam is in room B');
const OhmyuiAlert(appearance: .filled, title: 'The exam is in room B');
```

:::

## Actions and closing

Put a button or a link in the actions. With `dismissible` the user can close the alert; in Flutter it takes `onDismissed`.

<Example :html="examples.actions" layout="full" />

::: code-group

```html [Angular]
<ohmyui-alert
  title="A new version is ready"
  [dismissible]="true"
  [(visible)]="isVisible"
>
  Save your work before you update.
  <div ohmyuiAlertActions>
    <ohmyui-button label="Update" size="sm" (clicked)="update()" />
  </div>
</ohmyui-alert>
```

```tsx [React]
<OhmyuiAlert
  title="A new version is ready"
  dismissible
  actions={<OhmyuiButton label="Update" size="sm" onClicked={update} />}
>
  Save your work before you update.
</OhmyuiAlert>
```

```dart [Flutter]
if (isVisible)
  OhmyuiAlert(
    title: 'A new version is ready',
    message: 'Save your work before you update.',
    onDismissed: () => setState(() => isVisible = false),
    actions: <Widget>[
      OhmyuiButton(label: 'Update', size: .sm, onPressed: update),
    ],
  ),
```

:::

On the web the alert goes away when the user closes it, and `visible` lets you bring it back. In Flutter the application takes it away.

## Screen readers

An alert that appears while the user works is read by itself: errors and warnings at once, the others when the screen reader is free. For a message that is in the page from the start, turn it off: `live="off"` on the web, `live: false` in Flutter.

## Options

<!--@include: ../.vitepress/generated/alert.md-->
