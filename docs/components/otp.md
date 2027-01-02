---
description: Otp of OhMyUI! for Angular, React and Flutter, a field for a one-time code with a box for each character.
components: [Otp]
---

<script setup>
import examples from '../.vitepress/generated/otp.json';
</script>

# Otp

A field for the code that arrives by message or by email. `completed` tells when the last character is in, so the application can check the code without a button.

<Example :html="examples.basic" />

::: code-group

```html [Angular]
<ohmyui-otp
  label="Verification code"
  hint="We sent it to your phone"
  [(value)]="code"
  (completed)="verify($event)"
/>
```

```tsx [React]
<OhmyuiOtp
  label="Verification code"
  hint="We sent it to your phone"
  defaultValue="482"
  onCompleted={verify}
/>
```

```dart [Flutter]
OhmyuiOtp(
  label: 'Verification code',
  hint: 'We sent it to your phone',
  value: code,
  onChanged: (String code) => setState(() => this.code = code),
  onCompleted: verify,
);
```

:::

The boxes are only drawn: underneath there is one field. So a phone suggests the code of the last message, a paste fills every box, and a screen reader reads one code instead of six fields.

## Length and groups

<Example :html="examples.groups" />

::: code-group

```html [Angular]
<ohmyui-otp
  label="Code of the booking"
  [length]="8"
  [groupSize]="4"
  mode="alphanumeric"
/>
```

```tsx [React]
<OhmyuiOtp
  label="Code of the booking"
  length={8}
  groupSize={4}
  mode="alphanumeric"
  defaultValue="K7PX2"
/>
```

```dart [Flutter]
OhmyuiOtp(
  label: 'Code of the booking',
  length: 8,
  groupSize: 4,
  mode: .alphanumeric,
  value: code,
  onChanged: changeCode,
);
```

:::

The dash between the groups is only drawn, and is not part of the value. With `masked` the characters show as dots, for a PIN.

## A wrong code

Show what happened, and empty the value: the user starts again from the first box.

<Example :html="examples.error" />

::: code-group

```html [Angular]
<ohmyui-otp
  label="Verification code"
  errorMessage="The code is not right: try again"
/>
```

```tsx [React]
<OhmyuiOtp
  label="Verification code"
  errorMessage="The code is not right: try again"
/>
```

```dart [Flutter]
OhmyuiOtp(
  label: 'Verification code',
  errorMessage: 'The code is not right: try again',
  value: '',
  onChanged: changeCode,
);
```

:::

## Options

<!--@include: ../.vitepress/generated/otp.md-->
