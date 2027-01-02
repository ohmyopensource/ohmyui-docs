<PlatformTabs>
<template #angular>

**`AvatarProfilePanelComponent`**, `ohmyui-avatar-profile-panel`

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `accounts` | `ProfileAccount[]` | `[]` | Accounts. The current one opens the panel; the others are listed. |
| `actions` | `ProfilePanelAction[]` | `[]` | Actions listed before the predefined ones. |
| `visible` | `boolean` | `false` | Whether the panel is open. Works with two-way binding. |
| `side` | `bottom` `top` `right` `left` | `bottom` | Side of the avatar where the panel opens. |
| `align` | `start` `center` `end` | `start` | Alignment of the panel along that side. |
| `flip` | `boolean` | `true` | Whether the panel moves to the opposite side when it does not fit. |
| `contentAlign` | `auto` `start` `center` `end` | `auto` | Alignment of the content. `auto` aligns it toward the avatar. |
| `animation` | `ios` `gmail` `fade` `scale` | `ios` | How the panel appears. |
| `panelWidth` | `number \| string` | `300` | Width of the panel: pixels or a CSS length. |
| `currentAccountClickable` | `boolean` | `true` | Whether the current account in the panel is a button. |
| `showAddAccount` | `boolean` | `false` | Whether the panel shows the add account action. |
| `showSettings` | `boolean` | `true` | Whether the panel shows the settings action. |
| `showLogout` | `boolean` | `true` | Whether the panel shows the sign out action. |

| Output | Type | Description |
| --- | --- | --- |
| `visibleChange` | `boolean` | Emits the new open state, for two-way binding of `visible`. |
| `opened` |  | Emits when the panel opens. |
| `closed` |  | Emits when the panel closes. |
| `accountSelected` | `ProfileAccount` | Emits the account chosen among the other accounts. |
| `currentAccountClicked` | `ProfileAccount` | Emits when the current account in the panel is pressed. |
| `actionClicked` | `ProfilePanelAction` | Emits the custom action that is pressed. |
| `addAccountClicked` |  | Emits when the add account action is pressed. |
| `settingsClicked` |  | Emits when the settings action is pressed. |
| `logoutClicked` |  | Emits when the sign out action is pressed. |

**`ProfileAccount`**: An account shown by the panel.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | Required | Unique identifier. |
| `name` | `string` | Required | Name of the person or entity. |
| `email` | `string` |  | Second line, usually the email address. |
| `description` | `string` |  | Third line, for example a role or a team. |
| `caption` | `string` |  | Short context, for example the organization. |
| `avatarSrc` | `string` |  | URL of the picture. Without it the avatar shows the initials. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` |  | Color of the avatar and of its ring. `primary` when not set. |
| `presence` | `online` `offline` `busy` `away` `none` |  | Presence dot of the avatar. |
| `badge` | `string` |  | Short label next to the account, for example a plan or a role. |
| `badgeVariant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `ghost` `outline` `flat` `neutral` |  | Color of the badge. `neutral` when not set. |
| `current` | `boolean` |  | Whether this is the account in use. The first one when none is. |

**`ProfilePanelAction`**: An action of the panel, in addition to the predefined ones.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | Required | Identifier, returned by `actionClicked`. |
| `label` | `string` | Required | Text of the action. |
| `icon` | `LucideIconData` |  | Icon before the text. |
| `danger` | `boolean` |  | Whether the action is destructive, shown in the error color. |
| `disabled` | `boolean` |  | Whether the action cannot be used. |

</template>
<template #react>

**`OhmyuiAvatarProfilePanel`**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `accounts` | `OhmyuiProfileAccount[]` | `[]` | Accounts. The current one opens the panel; the others are listed. |
| `actions` | `OhmyuiProfilePanelAction[]` | `[]` | Actions listed before the predefined ones. |
| `visible` | `boolean` |  | Whether the panel is open, set by the application together with `onVisibleChange`. Leave it out to let the panel open and close itself. |
| `defaultVisible` | `boolean` | `false` | Whether the panel starts open when `visible` is left out. |
| `side` | `bottom` `top` `right` `left` | `bottom` | Side of the avatar where the panel opens. |
| `align` | `start` `center` `end` | `start` | Alignment of the panel along that side. |
| `flip` | `boolean` | `true` | Whether the panel moves to the opposite side when it does not fit. |
| `contentAlign` | `auto` `start` `center` `end` | `auto` | Alignment of the content. `auto` aligns it toward the avatar. |
| `animation` | `ios` `gmail` `fade` `scale` | `ios` | How the panel appears. |
| `panelWidth` | `number \| string` | `300` | Width of the panel: pixels or a CSS length. |
| `currentAccountClickable` | `boolean` | `true` | Whether the current account in the panel is a button. |
| `showAddAccount` | `boolean` | `false` | Whether the panel shows the add account action. |
| `showSettings` | `boolean` | `true` | Whether the panel shows the settings action. |
| `showLogout` | `boolean` | `true` | Whether the panel shows the sign out action. |
| `ref` | `Ref<HTMLButtonElement>` |  | Button of the avatar. |

| Callback | Type | Description |
| --- | --- | --- |
| `onVisibleChange` | `(visible: boolean) => void` | Called with the new open state when the user opens or closes the panel. |
| `onOpened` | `() => void` | Called when the panel opens. |
| `onClosed` | `() => void` | Called when the panel closes. |
| `onAccountSelected` | `(account: OhmyuiProfileAccount) => void` | Called with the account chosen among the other accounts. |
| `onCurrentAccountClicked` | `(account: OhmyuiProfileAccount) => void` | Called when the current account in the panel is pressed. |
| `onActionClicked` | `(action: OhmyuiProfilePanelAction) => void` | Called with the custom action that is pressed. |
| `onAddAccountClicked` | `() => void` | Called when the add account action is pressed. |
| `onSettingsClicked` | `() => void` | Called when the settings action is pressed. |
| `onLogoutClicked` | `() => void` | Called when the sign out action is pressed. |

**`OhmyuiProfileAccount`**: An account shown by the panel.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | Required | Unique identifier. |
| `name` | `string` | Required | Name of the person or entity. |
| `email` | `string` |  | Second line, usually the email address. |
| `description` | `string` |  | Third line, for example a role or a team. |
| `caption` | `string` |  | Short context, for example the organization. |
| `avatarSrc` | `string` |  | URL of the picture. Without it the avatar shows the initials. |
| `variant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `neutral` |  | Color of the avatar and of its ring. `primary` when not set. |
| `presence` | `online` `offline` `busy` `away` `none` |  | Presence dot of the avatar. |
| `badge` | `string` |  | Short label next to the account, for example a plan or a role. |
| `badgeVariant` | `primary` `secondary` `tertiary` `success` `warning` `error` `info` `ghost` `outline` `flat` `neutral` |  | Color of the badge. `neutral` when not set. |
| `current` | `boolean` |  | Whether this is the account in use. The first one when none is. |

**`OhmyuiProfilePanelAction`**: An action of the panel, in addition to the predefined ones.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | Required | Identifier, unique among the actions. |
| `label` | `string` | Required | Text of the action. |
| `icon` | `ReactNode` |  | Icon before the text: a lucide-react icon, such as `<CreditCard />`. |
| `danger` | `boolean` |  | Whether the action is destructive, shown in the error color. |
| `disabled` | `boolean` |  | Whether the action cannot be used. |

</template>
<template #flutter>

**`OhmyuiAvatarProfilePanel`**

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `accounts` | `List<OhmyuiProfileAccount>` | Required | Accounts of the user. The current one opens the panel, and the panel lists the others. |
| `actions` | `List<OhmyuiProfileAction>` | `<OhmyuiProfileAction>[]` | Actions between the one that adds an account and the settings. |
| `controller` | `MenuController?` | `null` | Opens and closes the panel from the application. |
| `side` | `.bottom` `.top` `.start` `.end` | `.bottom` | Side of the avatar where the panel opens. |
| `align` | `.start` `.center` `.end` | `.start` | Alignment of the panel with the avatar. |
| `flip` | `bool` | `true` | Whether the panel takes another place when it does not fit in the screen. |
| `contentAlign` | `.start` `.center` `.end` | `null` | Alignment of the content of the panel. When null, toward the avatar. |
| `animation` | `.ios` `.gmail` `.fade` `.scale` | `.ios` | How the panel appears. |
| `panelWidth` | `double` | `300` | Width of the panel, less on a screen that is too narrow. |

| Callback | Type | Description |
| --- | --- | --- |
| `onOpened` | `VoidCallback?` | Called when the panel opens. |
| `onClosed` | `VoidCallback?` | Called when the panel closes. |
| `onAccountSelected` | `ValueChanged<OhmyuiProfileAccount>?` | Called with the account that the user chooses among the others. |
| `onCurrentAccountPressed` | `VoidCallback?` | Called when the current account is pressed in the panel. When null, it is not a button. |
| `onAddAccountPressed` | `VoidCallback?` | Called when the user adds an account. When null, the action is not there. |
| `onSettingsPressed` | `VoidCallback?` | Called when the user opens the settings. When null, the action is not there. |
| `onLogoutPressed` | `VoidCallback?` | Called when the user signs out. When null, the action is not there. |

**`OhmyuiProfileAccount`**: Account of an `OhmyuiAvatarProfilePanel`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `String` | Required | Identifier, different for each account. |
| `name` | `String` | Required | Name of the person or of the entity. |
| `email` | `String` | `''` | Text below the name, usually the email address. |
| `description` | `String` | `''` | Text below the email, such as a role or a team. |
| `caption` | `String` | `''` | Short context, such as the organization. |
| `image` | `ImageProvider<Object>?` | `null` | Image of the avatar. Without it, the initials of the name. |
| `variant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.neutral` | `.primary` | Color of the avatar and of its ring. |
| `presence` | `.none` `.online` `.offline` `.busy` `.away` | `.none` | Presence that the dot of the avatar shows. |
| `badge` | `String` | `''` | Short label next to the account, such as a plan. |
| `badgeVariant` | `.primary` `.secondary` `.tertiary` `.success` `.warning` `.error` `.info` `.ghost` `.outline` `.flat` `.neutral` | `.neutral` | Color of the `badge`. |
| `current` | `bool` | `false` | Whether the account is the one in use. When none is, the first one. |

**`OhmyuiProfileAction`**: Action of an `OhmyuiAvatarProfilePanel`, in addition to its own ones.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `String` | Required | Text of the action. |
| `icon` | `Widget?` | `null` | Icon next to the text, usually an `Icon`. The panel gives it its size and its color. |
| `danger` | `bool` | `false` | Whether the action is destructive. |
| `onPressed` | `VoidCallback?` | Required | Called when the action is pressed. When null, the action is disabled. |

</template>
</PlatformTabs>
