---
description: Popover of OhMyUI! for Angular, React and Flutter, a small panel next to the button that opens it.
components: [Popover, PopoverTrigger]
---

<script setup>
import examples from '../.vitepress/generated/popover.json';
</script>

# Popover

A panel next to the button that opens it, for some details or for a small form. The page stays in use around it. For a list of actions there is [DropdownMenu](./dropdown-menu), for a few words about a control [Tooltip](./tooltip).

<Example :html="examples.basic" open />

::: code-group

```html [Angular]
<button type="button" [ohmyuiPopoverTrigger]="session">Exam session</button>
<ohmyui-popover #session title="Autumn session">
  Enroll by 12 October. The exams start on 19 October.
</ohmyui-popover>
```

```tsx [React]
<OhmyuiPopover
  title="Autumn session"
  trigger={<OhmyuiButton label="Exam session" variant="outline" />}
>
  Enroll by 12 October. The exams start on 19 October.
</OhmyuiPopover>
```

```dart [Flutter]
OhmyuiPopover(
  title: 'Autumn session',
  trigger: (BuildContext context, VoidCallback toggle) => OhmyuiButton(
    label: 'Exam session',
    variant: .outline,
    onPressed: toggle,
  ),
  child: const OhmyuiText(
    'Enroll by 12 October. The exams start on 19 October.',
  ),
);
```

:::

In Angular the directive goes on a native `button`, and the popover right after it, so that Tab goes from one to the other. Import `PopoverComponent` and `PopoverTriggerDirective`.

Without a title, give the popover a name for screen readers with `ariaLabel`, or `semanticLabel` in Flutter.

## Closing it

The popover closes with its button, with Escape, with a click outside and when the focus leaves it. The application can close it too, such as after a form is sent.

<Example :html="examples.form" open />

::: code-group

```html [Angular]
<button type="button" [ohmyuiPopoverTrigger]="rename">Rename</button>
<ohmyui-popover #rename title="Rename the plan" size="lg">
  <form
    style="display: grid; gap: 12px"
    (ngSubmit)="save(); rename.close(true)"
  >
    <ohmyui-input label="Name" name="name" [(ngModel)]="name" />
    <ohmyui-button type="submit" label="Save" size="sm" />
  </form>
</ohmyui-popover>
```

```tsx [React]
<OhmyuiPopover
  title="Rename the plan"
  size="lg"
  trigger={<OhmyuiButton label="Rename" variant="outline" />}
  visible={isOpen}
  onVisibleChange={setIsOpen}
>
  <form style={{ display: 'grid', gap: 12 }} onSubmit={save}>
    <OhmyuiInput label="Name" name="name" defaultValue="First year" />
    <OhmyuiButton type="submit" label="Save" size="sm" />
  </form>
</OhmyuiPopover>
```

```dart [Flutter]
OhmyuiPopover(
  title: 'Rename the plan',
  size: .lg,
  controller: popover,
  trigger: (BuildContext context, VoidCallback toggle) =>
      OhmyuiButton(label: 'Rename', variant: .outline, onPressed: toggle),
  child: Column(
    crossAxisAlignment: .start,
    spacing: OhmyuiTokens.spacing3,
    children: <Widget>[
      OhmyuiInput(label: 'Name', controller: name),
      OhmyuiButton(
        label: 'Save',
        size: .sm,
        onPressed: () {
          save();
          popover.close();
        },
      ),
    ],
  ),
);
```

:::

In Angular `close(true)` gives the focus back to the button. In React `visible` opens and closes the popover, so `save` ends with `setIsOpen(false)`. In Flutter `popover` is a `MenuController` of yours.

## Place and width

`side` is the side of the button where the popover opens, and `align` its place along that side. When there is no room it opens on the opposite side. `size` is the width.

## Keyboard

| Key          | What it does                                              |
| ------------ | --------------------------------------------------------- |
| Enter, Space | Open and close the popover from its button                |
| Tab          | Moves inside the popover, and closes it when it goes out  |
| Escape       | Closes the popover and gives the focus back to the button |

## Options

<!--@include: ../.vitepress/generated/popover.md-->
