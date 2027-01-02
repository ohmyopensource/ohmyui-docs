---
description: Button of OhMyUI! for Angular, React and Flutter, in eleven variants and four sizes, with an icon, a loading and a succeeded state.
components: [Button]
---

<script setup>
import examples from '../.vitepress/generated/button.json';
</script>

# Button

A button starts an action: it saves, sends, deletes. It fills its container, so the layout around it [decides its width](/decisions/components#the-container-decides-the-width).

<Example :html="examples.basic" layout="columns" />

::: code-group

```html [Angular]
<ohmyui-button label="Save" (clicked)="save()" />
```

```tsx [React]
<OhmyuiButton label="Save" onClicked={save} />
```

```dart [Flutter]
OhmyuiButton(label: 'Save', onPressed: save);
```

:::

## Variants

Give the main action of a page a filled color, `primary` in most cases, and leave the others quieter: `outline`, `ghost` or `flat`. The colors with a meaning, such as `error`, are for the actions that have it.

<Example :html="examples.variants" layout="columns" />

::: code-group

```html [Angular]
<ohmyui-button label="Primary" />
<ohmyui-button label="Secondary" variant="secondary" />
<ohmyui-button label="Tertiary" variant="tertiary" />
<ohmyui-button label="Success" variant="success" />
<ohmyui-button label="Warning" variant="warning" />
<ohmyui-button label="Error" variant="error" />
<ohmyui-button label="Info" variant="info" />
<ohmyui-button label="Outline" variant="outline" />
<ohmyui-button label="Outline error" variant="outline-error" />
<ohmyui-button label="Ghost" variant="ghost" />
<ohmyui-button label="Flat" variant="flat" />
```

```tsx [React]
<OhmyuiButton label="Primary" />
<OhmyuiButton label="Secondary" variant="secondary" />
<OhmyuiButton label="Tertiary" variant="tertiary" />
<OhmyuiButton label="Success" variant="success" />
<OhmyuiButton label="Warning" variant="warning" />
<OhmyuiButton label="Error" variant="error" />
<OhmyuiButton label="Info" variant="info" />
<OhmyuiButton label="Outline" variant="outline" />
<OhmyuiButton label="Outline error" variant="outline-error" />
<OhmyuiButton label="Ghost" variant="ghost" />
<OhmyuiButton label="Flat" variant="flat" />
```

```dart [Flutter]
OhmyuiButton(label: 'Primary', onPressed: save);
OhmyuiButton(label: 'Secondary', variant: .secondary, onPressed: save);
OhmyuiButton(label: 'Tertiary', variant: .tertiary, onPressed: save);
OhmyuiButton(label: 'Success', variant: .success, onPressed: save);
OhmyuiButton(label: 'Warning', variant: .warning, onPressed: save);
OhmyuiButton(label: 'Error', variant: .error, onPressed: save);
OhmyuiButton(label: 'Info', variant: .info, onPressed: save);
OhmyuiButton(label: 'Outline', variant: .outline, onPressed: save);
OhmyuiButton(label: 'Outline error', variant: .outlineError, onPressed: save);
OhmyuiButton(label: 'Ghost', variant: .ghost, onPressed: save);
OhmyuiButton(label: 'Flat', variant: .flat, onPressed: save);
```

:::

## Sizes

The sizes are the ones of the fields, so a button next to an input of the same `size` is as high as it.

<Example :html="examples.sizes" layout="columns" />

::: code-group

```html [Angular]
<ohmyui-button label="Extra small" size="xs" />
<ohmyui-button label="Small" size="sm" />
<ohmyui-button label="Medium" size="md" />
<ohmyui-button label="Large" size="lg" />
```

```tsx [React]
<OhmyuiButton label="Extra small" size="xs" />
<OhmyuiButton label="Small" size="sm" />
<OhmyuiButton label="Medium" size="md" />
<OhmyuiButton label="Large" size="lg" />
```

```dart [Flutter]
OhmyuiButton(label: 'Extra small', size: .xs, onPressed: save);
OhmyuiButton(label: 'Small', size: .sm, onPressed: save);
OhmyuiButton(label: 'Medium', size: .md, onPressed: save);
OhmyuiButton(label: 'Large', size: .lg, onPressed: save);
```

:::

## Icons

An icon goes on either side of the label, or alone. A button with only an icon needs a name for screen readers. How to choose and pass an icon is in [Icons](/guides/icons).

<Example :html="examples.icons" layout="columns" />

::: code-group

```html [Angular]
<ohmyui-button label="Send" [icon]="sendIcon" />
<ohmyui-button label="Next" [icon]="nextIcon" iconPosition="right" />
<ohmyui-button [iconOnly]="true" [icon]="trashIcon" ariaLabel="Delete" />
```

```tsx [React]
<OhmyuiButton label="Send" icon={<Send />} />
<OhmyuiButton label="Next" icon={<ArrowRight />} iconPosition="right" />
<OhmyuiButton iconOnly icon={<Trash />} ariaLabel="Delete" />
```

```dart [Flutter]
OhmyuiButton(
  label: 'Send',
  icon: const Icon(OhmyuiIcons.send),
  onPressed: send,
);
OhmyuiButton(
  label: 'Next',
  icon: const Icon(OhmyuiIcons.arrowRight),
  iconPosition: .end,
  onPressed: next,
);
OhmyuiButton(
  iconOnly: true,
  icon: const Icon(OhmyuiIcons.trash),
  semanticLabel: 'Delete',
  onPressed: delete,
);
```

:::

## States

While a request is running, `loading` shows a spinner. When it ends well, `succeeded` shows a check for as long as you keep it. In both states, and when it is `disabled`, the button ignores the clicks, so a request does not start twice.

<Example :html="examples.states" layout="columns" />

::: code-group

```html [Angular]
<ohmyui-button label="Save" [loading]="true" />
<ohmyui-button label="Save" succeededLabel="Saved" [succeeded]="true" />
<ohmyui-button label="Save" [disabled]="true" />
```

```tsx [React]
<OhmyuiButton label="Save" loading />
<OhmyuiButton label="Save" succeededLabel="Saved" succeeded />
<OhmyuiButton label="Save" disabled />
```

```dart [Flutter]
OhmyuiButton(label: 'Save', loading: true, onPressed: save);
OhmyuiButton(
  label: 'Save',
  succeededLabel: 'Saved',
  succeeded: true,
  onPressed: save,
);
OhmyuiButton(label: 'Save', disabled: true, onPressed: save);
```

:::

In Flutter a button without `onPressed` is disabled too, as the ones of the framework are.

## Links

On the web a button can open a page. An internal link goes through the router of the application, an external one can open a new tab. In Flutter, open the page from `onPressed`.

::: code-group

```html [Angular]
<ohmyui-button label="See the exams" mode="link-internal" href="/exams" />
<ohmyui-button
  label="Read the rules"
  mode="link-external"
  href="https://example.org/rules"
  target="_blank"
/>
```

```tsx [React]
<OhmyuiButton label="See the exams" mode="link-internal" href="/exams" />
<OhmyuiButton
  label="Read the rules"
  mode="link-external"
  href="https://example.org/rules"
  target="_blank"
/>
```

```dart [Flutter]
OhmyuiButton(
  label: 'See the exams',
  onPressed: () => Navigator.pushNamed(context, '/exams'),
);
```

:::

Inside a text use a [Link](./link): a button is for what stands on its own.

## Options

<!--@include: ../.vitepress/generated/button.md-->
