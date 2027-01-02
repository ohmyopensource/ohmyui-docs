---
description: Avatar and AvatarGroup of OhMyUI! for Angular, React and Flutter, a photo or the initials of a person, with their presence.
components: [Avatar, AvatarGroup]
---

<script setup>
import examples from '../.vitepress/generated/avatar.json';
</script>

# Avatar

The photo of a person, or their initials when there is no photo or it does not load.

<Example :html="examples.basic" />

::: code-group

```html [Angular]
<ohmyui-avatar name="Anna Ricci" src="/examples/anna.svg" />
<ohmyui-avatar name="Anna Ricci" />
<ohmyui-avatar name="Marco Conti" variant="tertiary" dotStatus="online" />
```

```tsx [React]
<OhmyuiAvatar name="Anna Ricci" src="/examples/anna.svg" />
<OhmyuiAvatar name="Anna Ricci" />
<OhmyuiAvatar name="Marco Conti" variant="tertiary" dotStatus="online" />
```

```dart [Flutter]
const OhmyuiAvatar(name: 'Anna Ricci', image: AssetImage('assets/anna.png'));
const OhmyuiAvatar(name: 'Anna Ricci');
const OhmyuiAvatar(
  name: 'Marco Conti',
  variant: .tertiary,
  dotStatus: .online,
);
```

:::

Always give the `name`: the initials come from it, and screen readers read it with the presence. Next to the name written in the page, hide the avatar from them, or they say it twice.

## Sizes and shapes

<Example :html="examples.sizes" />

::: code-group

```html [Angular]
<ohmyui-avatar name="Anna Ricci" size="xs" />
<ohmyui-avatar name="Anna Ricci" size="sm" />
<ohmyui-avatar name="Anna Ricci" size="md" />
<ohmyui-avatar name="Anna Ricci" size="lg" shape="rounded" />
<ohmyui-avatar name="Anna Ricci" size="xl" shape="square" />
<ohmyui-avatar name="Anna Ricci" size="2xl" [showRing]="true" />
```

```tsx [React]
<OhmyuiAvatar name="Anna Ricci" size="xs" />
<OhmyuiAvatar name="Anna Ricci" size="sm" />
<OhmyuiAvatar name="Anna Ricci" size="md" />
<OhmyuiAvatar name="Anna Ricci" size="lg" shape="rounded" />
<OhmyuiAvatar name="Anna Ricci" size="xl" shape="square" />
<OhmyuiAvatar name="Anna Ricci" size="2xl" showRing />
```

```dart [Flutter]
const OhmyuiAvatar(name: 'Anna Ricci', size: .xs);
const OhmyuiAvatar(name: 'Anna Ricci', size: .sm);
const OhmyuiAvatar(name: 'Anna Ricci', size: .md);
const OhmyuiAvatar(name: 'Anna Ricci', size: .lg, shape: .rounded);
const OhmyuiAvatar(name: 'Anna Ricci', size: .xl, shape: .square);
const OhmyuiAvatar(name: 'Anna Ricci', size: .xxl, showRing: true);
```

:::

An avatar can be a button: set `clickable` on the web, and give it an `onPressed` in Flutter. For the menu of the account there is [AvatarProfilePanel](./avatar-profile-panel).

## In a group

AvatarGroup puts more people in a small space, and counts the ones that do not fit.

<Example :html="examples.group" />

::: code-group

```html [Angular]
<ohmyui-avatar-group
  ariaLabel="Members of the group"
  [avatars]="members"
  [max]="3"
/>
```

```tsx [React]
<OhmyuiAvatarGroup
  ariaLabel="Members of the group"
  avatars={[
    { name: 'Giulia Serra' },
    { name: 'Andrea Longo', variant: 'secondary' },
    { name: 'Chiara Fontana', variant: 'tertiary' },
    { name: 'Davide Gallo' },
    { name: 'Elena Marini' },
  ]}
  max={3}
/>
```

```dart [Flutter]
const OhmyuiAvatarGroup(
  semanticLabel: 'Members of the group',
  avatars: <OhmyuiAvatarGroupItem>[
    OhmyuiAvatarGroupItem(name: 'Giulia Serra'),
    OhmyuiAvatarGroupItem(name: 'Andrea Longo', variant: .secondary),
    OhmyuiAvatarGroupItem(name: 'Chiara Fontana', variant: .tertiary),
    OhmyuiAvatarGroupItem(name: 'Davide Gallo'),
    OhmyuiAvatarGroupItem(name: 'Elena Marini'),
  ],
  max: 3,
);
```

:::

## Options

<!--@include: ../.vitepress/generated/avatar.md-->
