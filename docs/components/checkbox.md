---
description: Checkbox and CheckboxGroup of OhMyUI! for Angular, React and Flutter, with a description, an error and an indeterminate state.
components: [Checkbox, CheckboxGroup]
---

<script setup>
import examples from '../.vitepress/generated/checkbox.json';
</script>

# Checkbox

A checkbox is for a choice that takes effect when the form is sent, or for more choices in a list. For a setting that changes at once, use a [Switch](./switch).

<Example :html="examples.basic" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-checkbox
  label="Weekly newsletter"
  description="The news of the courses, every Monday"
  [(checked)]="newsletter"
/>
```

```tsx [React]
<OhmyuiCheckbox
  label="Weekly newsletter"
  description="The news of the courses, every Monday"
  defaultChecked
  onCheckedChange={setNewsletter}
/>
```

```dart [Flutter]
OhmyuiCheckbox(
  label: 'Weekly newsletter',
  description: 'The news of the courses, every Monday',
  checked: newsletter,
  onChanged: (bool checked) => setState(() => newsletter = checked),
);
```

:::

## In a group

CheckboxGroup gives a name to checkboxes that belong together. Screen readers say it when the focus enters the group, and `disabled` turns all of them off.

<Example :html="examples.group" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-checkbox-group label="Remind me" description="Before each exam">
  <ohmyui-checkbox label="By email" [(checked)]="byEmail" />
  <ohmyui-checkbox label="On the phone" [(checked)]="onPhone" />
</ohmyui-checkbox-group>
```

```tsx [React]
<OhmyuiCheckboxGroup label="Remind me" description="Before each exam">
  <OhmyuiCheckbox label="By email" defaultChecked />
  <OhmyuiCheckbox label="On the phone" />
</OhmyuiCheckboxGroup>
```

```dart [Flutter]
OhmyuiCheckboxGroup(
  label: 'Remind me',
  description: 'Before each exam',
  children: <Widget>[
    OhmyuiCheckbox(
      label: 'By email',
      checked: byEmail,
      onChanged: changeByEmail,
    ),
    OhmyuiCheckbox(
      label: 'On the phone',
      checked: onPhone,
      onChanged: changeOnPhone,
    ),
  ],
);
```

:::

## Select all

`indeterminate` is for a checkbox above a list, when only some of the items are checked. It changes how the checkbox looks, not its value.

<Example :html="examples.all" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-checkbox label="All the exams" [indeterminate]="true" />
```

```tsx [React]
<OhmyuiCheckbox label="All the exams" indeterminate />
```

```dart [Flutter]
OhmyuiCheckbox(
  label: 'All the exams',
  checked: false,
  indeterminate: true,
  onChanged: changeAll,
);
```

:::

## Errors

The error state has two parts: `error` turns it on, and `errorMessage` says what to do.

<Example :html="examples.errors" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-checkbox
  label="I accept the rules"
  errorMessage="Accept the rules to continue"
  [required]="true"
  [error]="true"
/>
```

```tsx [React]
<OhmyuiCheckbox
  label="I accept the rules"
  errorMessage="Accept the rules to continue"
  required
  error
/>
```

```dart [Flutter]
OhmyuiCheckbox(
  label: 'I accept the rules',
  errorMessage: 'Accept the rules to continue',
  required: true,
  error: true,
  checked: false,
  onChanged: changeAccepted,
);
```

:::

## Options

<!--@include: ../.vitepress/generated/checkbox.md-->
