/**
 * Written in 2026 by The OhMyOpenSource! Authors
 *
 * To the extent possible under law, the authors have dedicated all copyright
 * and related and neighboring rights to this file to the public domain
 * worldwide. This file is distributed without any warranty. See
 * https://creativecommons.org/publicdomain/zero/1.0/.
 *
 * SPDX-License-Identifier: CC0-1.0
 */

/**
 * @file components.ts
 * @description Sidebar of the pages in `components`.
 */

import type { DefaultTheme } from 'vitepress';

export const componentsSidebar: DefaultTheme.SidebarMulti = {
  '/components/': [
    {
      text: 'Components',
      items: [{ text: 'Overview', link: '/components/overview' }],
    },
    {
      text: 'Actions',
      items: [
        { text: 'Button', link: '/components/button' },
        { text: 'CopyButton', link: '/components/copy-button' },
        { text: 'Fab', link: '/components/fab' },
        { text: 'SpeedDial', link: '/components/speed-dial' },
      ],
    },
    {
      text: 'Forms',
      items: [
        { text: 'Input', link: '/components/input' },
        { text: 'NumberInput', link: '/components/number-input' },
        { text: 'Otp', link: '/components/otp' },
        { text: 'Checkbox', link: '/components/checkbox' },
        { text: 'RadioGroup', link: '/components/radio-group' },
        { text: 'Switch', link: '/components/switch' },
        { text: 'ToggleGroup', link: '/components/toggle-group' },
        { text: 'Select', link: '/components/select' },
        { text: 'Combobox', link: '/components/combobox' },
        { text: 'TagInput', link: '/components/tag-input' },
        { text: 'Slider', link: '/components/slider' },
        { text: 'Rating', link: '/components/rating' },
        { text: 'FileUpload', link: '/components/file-upload' },
        { text: 'Calendar', link: '/components/calendar' },
        { text: 'DatePicker', link: '/components/date-picker' },
        { text: 'TimePicker', link: '/components/time-picker' },
        { text: 'DateTimePicker', link: '/components/date-time-picker' },
        { text: 'ColorPicker', link: '/components/color-picker' },
        { text: 'Filter', link: '/components/filter' },
      ],
    },
    {
      text: 'Navigation',
      items: [
        { text: 'Link', link: '/components/link' },
        { text: 'Email', link: '/components/email' },
        { text: 'Breadcrumb', link: '/components/breadcrumb' },
        { text: 'Tabs', link: '/components/tabs' },
        { text: 'Pagination', link: '/components/pagination' },
        { text: 'Stepper', link: '/components/stepper' },
        { text: 'DropdownMenu', link: '/components/dropdown-menu' },
        { text: 'CommandPalette', link: '/components/command-palette' },
      ],
    },
    {
      text: 'Overlays and feedback',
      items: [
        { text: 'Modal', link: '/components/modal' },
        { text: 'Popover', link: '/components/popover' },
        { text: 'Tooltip', link: '/components/tooltip' },
        { text: 'Toast', link: '/components/toast' },
        { text: 'Alert', link: '/components/alert' },
        { text: 'Progress', link: '/components/progress' },
        { text: 'Spinner', link: '/components/spinner' },
        { text: 'Skeleton', link: '/components/skeleton' },
        { text: 'EmptyState', link: '/components/empty-state' },
      ],
    },
    {
      text: 'Data',
      items: [
        { text: 'Table', link: '/components/table' },
        { text: 'DataTable', link: '/components/data-table' },
        { text: 'List', link: '/components/list' },
        { text: 'VirtualList', link: '/components/virtual-list' },
        { text: 'DescriptionList', link: '/components/description-list' },
        { text: 'TreeView', link: '/components/tree-view' },
        { text: 'Timeline', link: '/components/timeline' },
        { text: 'Accordion', link: '/components/accordion' },
      ],
    },
    {
      text: 'Content',
      items: [
        { text: 'Card', link: '/components/card' },
        { text: 'Ready cards', link: '/components/ready-cards' },
        { text: 'Avatar', link: '/components/avatar' },
        {
          text: 'AvatarProfilePanel',
          link: '/components/avatar-profile-panel',
        },
        { text: 'Badge', link: '/components/badge' },
        { text: 'Kbd', link: '/components/kbd' },
        { text: 'Text', link: '/components/text' },
        { text: 'Divider', link: '/components/divider' },
        { text: 'CodeBlock', link: '/components/code-block' },
        { text: 'QrCode', link: '/components/qr-code' },
        { text: 'Image', link: '/components/image' },
        { text: 'Embed', link: '/components/embed' },
        { text: 'Carousel', link: '/components/carousel' },
        { text: 'Lightbox', link: '/components/lightbox' },
      ],
    },
    {
      text: 'Chat',
      items: [
        { text: 'ChatThread', link: '/components/chat-thread' },
        { text: 'ChatMessage', link: '/components/chat-message' },
        { text: 'ChatComposer', link: '/components/chat-composer' },
        { text: 'ConversationItem', link: '/components/conversation-item' },
        { text: 'Reactions', link: '/components/reactions' },
        { text: 'TypingIndicator', link: '/components/typing-indicator' },
        { text: 'RelativeTime', link: '/components/relative-time' },
      ],
    },
  ],
};
