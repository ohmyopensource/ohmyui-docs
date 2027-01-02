---
description: Switch of OhMyUI! for Angular, React and Flutter, an on and off control for a setting that changes at once.
components: [Switch]
---

<script setup>
import examples from '../.vitepress/generated/switch.json';
</script>

# Switch

A switch turns a setting on or off, and the change takes effect at once. In a form that has to be sent, use a [Checkbox](./checkbox).

<Example :html="examples.basic" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-switch
  label="Notifications"
  hint="On this device"
  [(checked)]="notifications"
/>
```

```tsx [React]
<OhmyuiSwitch
  label="Notifications"
  hint="On this device"
  defaultChecked
  onCheckedChange={setNotifications}
/>
```

```dart [Flutter]
OhmyuiSwitch(
  label: 'Notifications',
  hint: 'On this device',
  checked: notifications,
  onChanged: (bool checked) => setState(() => notifications = checked),
);
```

:::

The label names the setting and stays the same: "Notifications", not "Turn on the notifications".

## The state in words

`labelOn` and `labelOff` add the state next to the label. Screen readers skip them, because a switch already says if it is on.

<Example :html="examples.texts" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-switch
  label="Dark theme"
  labelOn="On"
  labelOff="Off"
  [(checked)]="dark"
/>
<ohmyui-switch
  label="Sounds"
  labelOn="On"
  labelOff="Off"
  [(checked)]="sounds"
/>
```

```tsx [React]
<OhmyuiSwitch label="Dark theme" labelOn="On" labelOff="Off" defaultChecked />
<OhmyuiSwitch label="Sounds" labelOn="On" labelOff="Off" />
```

```dart [Flutter]
OhmyuiSwitch(
  label: 'Dark theme',
  labelOn: 'On',
  labelOff: 'Off',
  checked: dark,
  onChanged: changeDark,
);
OhmyuiSwitch(
  label: 'Sounds',
  labelOn: 'On',
  labelOff: 'Off',
  checked: sounds,
  onChanged: changeSounds,
);
```

:::

## Variants and sizes

<Example :html="examples.variants" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-switch label="Success" variant="success" [checked]="true" />
<ohmyui-switch label="Small" size="sm" [checked]="true" />
<ohmyui-switch label="Large" size="lg" [checked]="true" />
<ohmyui-switch label="Disabled" [disabled]="true" />
```

```tsx [React]
<OhmyuiSwitch label="Success" variant="success" defaultChecked />
<OhmyuiSwitch label="Small" size="sm" defaultChecked />
<OhmyuiSwitch label="Large" size="lg" defaultChecked />
<OhmyuiSwitch label="Disabled" disabled />
```

```dart [Flutter]
OhmyuiSwitch(
  label: 'Success',
  variant: .success,
  checked: true,
  onChanged: change,
);
OhmyuiSwitch(label: 'Small', size: .sm, checked: true, onChanged: change);
OhmyuiSwitch(label: 'Large', size: .lg, checked: true, onChanged: change);
OhmyuiSwitch(
  label: 'Disabled',
  disabled: true,
  checked: false,
  onChanged: change,
);
```

:::

When saving the setting fails, put the switch back and say it in `errorMessage`.

## Options

<!--@include: ../.vitepress/generated/switch.md-->
