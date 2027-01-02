---
description: Input of OhMyUI! for Angular, React and Flutter, a text field of one or more lines, with icons, a prefix, a suffix and messages.
components: [Input]
---

<script setup>
import examples from '../.vitepress/generated/input.json';
</script>

# Input

A field for a text: a name, an email, a password, a note. How it works in a form, with its values and its errors, is in [Forms](/guides/forms).

<Example :html="examples.basic" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-input
  label="Email"
  type="email"
  placeholder="name@example.org"
  hint="We write only about your account"
  autocomplete="email"
  [(ngModel)]="email"
/>
```

```tsx [React]
<OhmyuiInput
  label="Email"
  type="email"
  placeholder="name@example.org"
  hint="We write only about your account"
  autocomplete="email"
  onInputChange={setEmail}
/>
```

```dart [Flutter]
OhmyuiInput(
  label: 'Email',
  type: .email,
  placeholder: 'name@example.org',
  hint: 'We write only about your account',
  autofillHints: const <String>[AutofillHints.email],
  onChanged: (String email) => setState(() => this.email = email),
);
```

:::

Say what the field asks for with `autocomplete`, or `autofillHints` in Flutter. On the web it is off by default, and with the right value the browser fills the field by itself.

## Types

The type chooses the keyboard of a phone and what the browser checks. `password` has a button that shows the text, and `textarea` has more lines.

<Example :html="examples.types" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-input label="Password" type="password" autocomplete="new-password" />
<ohmyui-input
  label="Notes"
  type="textarea"
  placeholder="Write here"
  [rows]="3"
/>
```

```tsx [React]
<OhmyuiInput label="Password" type="password" autocomplete="new-password" />
<OhmyuiInput label="Notes" type="textarea" placeholder="Write here" rows={3} />
```

```dart [Flutter]
const OhmyuiInput(
  label: 'Password',
  type: .password,
  autofillHints: <String>[AutofillHints.newPassword],
);
const OhmyuiInput(
  label: 'Notes',
  type: .textarea,
  placeholder: 'Write here',
  rows: 3,
);
```

:::

On the web `select` turns the field into the native list of the browser. For a list with a search, groups or more choices, use a [Select](./select).

## Icons, prefix and suffix

An icon helps to recognize a field, a prefix and a suffix say how to read the value. `clearable` adds a button that empties the field.

<Example :html="examples.addons" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-input
  label="Search"
  type="search"
  [iconLeft]="searchIcon"
  [clearable]="true"
/>
<ohmyui-input label="Site" type="url" prefix="https://" />
<ohmyui-input label="Weight" suffix="kg" />
```

```tsx [React]
<OhmyuiInput label="Search" type="search" iconLeft={<Search />} defaultValue="Algebra" clearable />
<OhmyuiInput label="Site" type="url" prefix="https://" defaultValue="example.org" />
<OhmyuiInput label="Weight" suffix="kg" defaultValue="72" />
```

```dart [Flutter]
const OhmyuiInput(
  label: 'Search',
  type: .search,
  iconStart: Icon(OhmyuiIcons.search),
  clearable: true,
);
const OhmyuiInput(label: 'Site', type: .url, prefix: 'https://');
const OhmyuiInput(label: 'Weight', suffix: 'kg');
```

:::

For a number with steps and limits, use a [NumberInput](./number-input).

## Messages

A message takes the place of the hint and decides the state of the field: red with `errorMessage`, green with `successMessage`.

<Example :html="examples.messages" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-input
  label="Username"
  errorMessage="This name is taken: try another one"
/>
<ohmyui-input label="Username" successMessage="This name is free" />
```

```tsx [React]
<OhmyuiInput label="Username" defaultValue="luca" errorMessage="This name is taken: try another one" />
<OhmyuiInput label="Username" defaultValue="luca.rossi" successMessage="This name is free" />
```

```dart [Flutter]
const OhmyuiInput(
  label: 'Username',
  errorMessage: 'This name is taken: try another one',
);
const OhmyuiInput(label: 'Username', successMessage: 'This name is free');
```

:::

## Sizes and states

<Example :html="examples.states" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-input label="Small" size="sm" />
<ohmyui-input label="Large" size="lg" />
<ohmyui-input label="Student ID" [readonly]="true" />
<ohmyui-input label="Course" [disabled]="true" />
```

```tsx [React]
<OhmyuiInput label="Small" size="sm" defaultValue="34 pixels high" />
<OhmyuiInput label="Large" size="lg" defaultValue="52 pixels high" />
<OhmyuiInput label="Student ID" defaultValue="AB-2026-1230" readonly />
<OhmyuiInput label="Course" defaultValue="Algebra" disabled />
```

```dart [Flutter]
const OhmyuiInput(label: 'Small', size: .sm);
const OhmyuiInput(label: 'Large', size: .lg);
const OhmyuiInput(label: 'Student ID', value: 'AB-2026-1230', readOnly: true);
const OhmyuiInput(label: 'Course', disabled: true);
```

:::

A read-only field can be selected and copied, a disabled one cannot.

## Options

<!--@include: ../.vitepress/generated/input.md-->
