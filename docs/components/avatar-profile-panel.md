---
description: AvatarProfilePanel of OhMyUI! for Angular, React and Flutter, the menu of the account behind the avatar of the user.
components: [AvatarProfilePanel]
---

<script setup>
import examples from '../.vitepress/generated/avatar-profile-panel.json';
</script>

# AvatarProfilePanel

The [Avatar](./avatar) of the user, which opens the menu of the account: who they are, the other accounts, the settings and the way out.

<Example :html="examples.basic" layout="screen" />

::: code-group

```ts [Angular]
import { Component } from '@angular/core';
import {
  AvatarProfilePanelComponent,
  type ProfileAccount,
} from '@ohmyopensource/ohmyui-angular';

@Component({
  selector: 'app-account',
  imports: [AvatarProfilePanelComponent],
  template: `
    <ohmyui-avatar-profile-panel
      [accounts]="accounts"
      (accountSelected)="change($event)"
      (settingsClicked)="openSettings()"
      (logoutClicked)="signOut()"
    />
  `,
})
export class AccountComponent {
  readonly accounts: ProfileAccount[] = [
    {
      id: 'student',
      name: 'Giulia Serra',
      email: 'giulia@example.com',
      badge: 'Student',
      current: true,
    },
    {
      id: 'tutor',
      name: 'Giulia Serra',
      email: 'giulia.serra@example.com',
      badge: 'Tutor',
      variant: 'tertiary',
    },
  ];

  change(account: ProfileAccount): void {
    console.log(account.id);
  }

  openSettings(): void {
    console.log('Settings');
  }

  signOut(): void {
    console.log('Out');
  }
}
```

```tsx [React]
<OhmyuiAvatarProfilePanel
  defaultVisible
  accounts={[
    {
      id: 'student',
      name: 'Giulia Serra',
      email: 'giulia@example.com',
      badge: 'Student',
      current: true,
    },
    {
      id: 'tutor',
      name: 'Giulia Serra',
      email: 'giulia.serra@example.com',
      badge: 'Tutor',
      variant: 'tertiary',
    },
  ]}
  onAccountSelected={change}
  onSettingsClicked={openSettings}
  onLogoutClicked={signOut}
/>
```

```dart [Flutter]
OhmyuiAvatarProfilePanel(
  accounts: const <OhmyuiProfileAccount>[
    OhmyuiProfileAccount(
      id: 'student',
      name: 'Giulia Serra',
      email: 'giulia@example.com',
      badge: 'Student',
      current: true,
    ),
    OhmyuiProfileAccount(
      id: 'tutor',
      name: 'Giulia Serra',
      email: 'giulia.serra@example.com',
      badge: 'Tutor',
      variant: .tertiary,
    ),
  ],
  onAccountSelected: change,
  onSettingsPressed: openSettings,
  onLogoutPressed: signOut,
);
```

:::

The picture shows it open: in React `defaultVisible` does it, so leave it out.

The panel tells what the user chose, and the application does it. The account in use is the one with `current`, or the first one.

## Actions

On the web the settings and the way out are there unless you turn them off, with `showSettings` and `showLogout`, and `showAddAccount` adds an action for another account. In Flutter each of them shows when it has its callback.

`actions` puts others of yours before the settings, each with a label and an icon. One with `danger` is red.

## Place

The panel opens below the avatar, and above when there is no room. `side` and `align` change it. In a bar at the top, with the avatar at the end, use `align` to `end`. At the bottom of a sidebar, use the `right` side, `end` in Flutter.

## Keyboard

| Key          | What it does                                              |
| ------------ | --------------------------------------------------------- |
| Enter, Space | Open the panel, and choose what has the focus             |
| Up, Down     | Open the panel from the avatar, and move between the rows |
| Home, End    | Go to the first or last row                               |
| Escape       | Closes the panel and gives the focus back                 |

## Options

<!--@include: ../.vitepress/generated/avatar-profile-panel.md-->
