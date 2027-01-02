---
description: Use the fields of OhMyUI! with the Angular forms, with React state or form actions and with the forms of Flutter.
---

# Forms

The fields of OhMyUI! work with the forms that your platform already has. There is no form library to learn: a field holds a value, says when it changes and shows a message.

## A field with an error

The same field on the three platforms, with a check of the email:

::: code-group

```ts [Angular]
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputComponent } from '@ohmyopensource/ohmyui-angular';

@Component({
  selector: 'app-email',
  imports: [ReactiveFormsModule, InputComponent],
  template: `
    <ohmyui-input
      label="Email"
      type="email"
      hint="We write only about your account"
      [required]="true"
      [formControl]="email"
      [errorMessage]="
        email.touched && email.invalid ? 'Write a valid address' : ''
      "
    />
  `,
})
export class EmailComponent {
  readonly email = new FormControl('', [Validators.required, Validators.email]);
}
```

```tsx [React]
import { useState } from 'react';
import { OhmyuiInput } from '@ohmyopensource/ohmyui-react';

export function EmailField() {
  const [email, setEmail] = useState('');
  const isInvalid = email !== '' && !email.includes('@');
  return (
    <OhmyuiInput
      label="Email"
      type="email"
      hint="We write only about your account"
      required
      value={email}
      onInputChange={setEmail}
      errorMessage={isInvalid ? 'Write a valid address' : ''}
    />
  );
}
```

```dart [Flutter]
FormField<String>(
  initialValue: '',
  autovalidateMode: AutovalidateMode.onUnfocus,
  validator: (String? email) =>
      email!.contains('@') ? null : 'Write a valid address',
  builder: (FormFieldState<String> field) => OhmyuiInput(
    label: 'Email',
    type: .email,
    hint: 'We write only about your account',
    required: true,
    value: field.value,
    errorMessage: field.errorText ?? '',
    onChanged: field.didChange,
  ),
);
```

:::

The message decides the state. With an `errorMessage` the field turns red and screen readers read the error with the field; with a `successMessage` it turns green; without them the `hint` stays. The check itself is yours: `required` only marks the field, it does not write an error.

## Angular

Every field is a form control: it works with `formControl`, `formControlName` and `ngModel`. Outside a form, Checkbox and Switch also have `[(checked)]`, and the others `[(value)]`. Input is the exception, and takes `ngModel`:

```html
<ohmyui-input label="Name" [(ngModel)]="name" />
<ohmyui-select label="Course" [options]="courses" [(value)]="course" />
<ohmyui-switch label="Notifications" [(checked)]="notifications" />
```

## React

A field works in two ways, as the native ones do:

- **Controlled**: you pass the value and update it from the callback, as above.
- **On its own**: you pass a `name`, and a default value if there is one. The field keeps its value and sends it with its form.

The second way fits the form actions of React 19, with no state at all:

```tsx
import {
  OhmyuiButton,
  OhmyuiCheckbox,
  OhmyuiInput,
} from '@ohmyopensource/ohmyui-react';

export function Signup({ save }: { save: (data: FormData) => void }) {
  return (
    <form action={save}>
      <OhmyuiInput label="Email" type="email" name="email" required />
      <OhmyuiCheckbox
        label="Weekly newsletter"
        name="newsletter"
        value="yes"
        defaultChecked
      />
      <OhmyuiButton label="Sign up" type="submit" />
    </form>
  );
}
```

When the form is reset, a field that keeps its own value goes back to its default one. A field with many values, such as a Select with `multiple`, sends one entry for each; one with a range sends `<name>-start` and `<name>-end`.

## Flutter

A widget does not keep its value: the application passes it and changes it in `onChanged`, as with the checkboxes of Flutter. OhmyuiInput is the exception: it keeps its text, and also takes a `controller`. In a `Form`, a `FormField` connects any of them, as in the first example. To turn a field off, pass `disabled: true`.

## The values

| Field                        | Angular and React                      | Flutter                          |
| ---------------------------- | -------------------------------------- | -------------------------------- |
| Input, Otp                   | Text                                   | `String`                         |
| NumberInput, Rating          | Number, or `null` when empty           | `num?`, `double?`                |
| Slider                       | Number, or `[start, end]` with `range` | `double`, or `OhmyuiSliderRange` |
| Checkbox, Switch             | Boolean, in `checked`                  | `bool`, in `checked`             |
| Select, Combobox, RadioGroup | Text or number                         | The type of the options          |
| TagInput                     | List of texts                          | `List<String>`, in `tags`        |
| Calendar, DatePicker         | `2026-12-30`                           | `DateTime`                       |
| TimePicker                   | `14:30`                                | `OhmyuiTime`                     |
| DateTimePicker               | `2026-12-30T14:30`                     | `DateTime`                       |
| ColorPicker                  | Text, such as `#3b82f6`                | `Color`                          |
| FileUpload                   | List of files with their state         | The same, in `items`             |

On the web a date is a text and not a `Date`, on purpose: a `Date` is an instant, and the 30th of December in Rome can be the 29th on a server in another time zone. A text is the same day everywhere.
