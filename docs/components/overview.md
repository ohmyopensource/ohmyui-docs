---
description: All the components of OhMyUI! for Angular, React and Flutter in one list, and how to read their pages.
---

# Components

Every component exists for Angular, React and Flutter, with the same look and the same options. Where a platform does something in its own way, its page says it.

## How to read a page

- **The picture** is drawn with the HTML and the styles of the component, and does not react.
- **The code** is for the three platforms. Choose yours once, and the whole site follows.
- **The names** in the text are the short ones. In the code a component is `ButtonComponent` in Angular, with the tag `ohmyui-button`, and `OhmyuiButton` in React and in Flutter.
- **The options** are in the tables at the end, from the source code. An option that two components share means the same in both.

What they have in common is in the guides: [colors](/guides/colors), [icons](/guides/icons), [forms](/guides/forms), [accessibility](/guides/accessibility).

## Actions

| Component                   | For                                          |
| --------------------------- | -------------------------------------------- |
| [Button](./button)          | To start an action, or to go to a page       |
| [CopyButton](./copy-button) | To copy a text                               |
| [Fab](./fab)                | The one action that a page is made for       |
| [SpeedDial](./speed-dial)   | A floating button with a few related actions |

## Forms

| Component                            | For                                             |
| ------------------------------------ | ----------------------------------------------- |
| [Input](./input)                     | A text, also on more lines                      |
| [NumberInput](./number-input)        | A number, also by steps                         |
| [Otp](./otp)                         | The code that arrives by message                |
| [Checkbox](./checkbox)               | Something to accept, or more choices in a group |
| [RadioGroup](./radio-group)          | One choice among a few, all in view             |
| [Switch](./switch)                   | A setting that changes at once                  |
| [ToggleGroup](./toggle-group)        | A choice that shows its effect at once          |
| [Select](./select)                   | A choice from a list that opens                 |
| [Combobox](./combobox)               | A choice from a long list, by writing           |
| [TagInput](./tag-input)              | A list of short texts                           |
| [Slider](./slider)                   | A value between two limits                      |
| [Rating](./rating)                   | The stars of a rating                           |
| [FileUpload](./file-upload)          | Files to choose or to drop                      |
| [Filter](./filter)                   | The search and the filters above a list         |
| [Calendar](./calendar)               | A month in the page, for a day or a range       |
| [DatePicker](./date-picker)          | A field for a date or a range                   |
| [TimePicker](./time-picker)          | A field for a time of the day                   |
| [DateTimePicker](./date-time-picker) | One field for a day and its time                |
| [ColorPicker](./color-picker)        | A field for a color                             |

## Navigation

| Component                           | For                                               |
| ----------------------------------- | ------------------------------------------------- |
| [Link](./link)                      | To go to another page, also inside a text         |
| [Email](./email)                    | An address that opens the email application       |
| [Breadcrumb](./breadcrumb)          | The path to the current page                      |
| [Tabs](./tabs)                      | The views of the same page                        |
| [Pagination](./pagination)          | The pages of a list                               |
| [Stepper](./stepper)                | The steps of a long process                       |
| [DropdownMenu](./dropdown-menu)     | Actions behind a button, or behind a right click  |
| [CommandPalette](./command-palette) | A search for everything that the application does |

## Overlays and feedback

| Component                   | For                                      |
| --------------------------- | ---------------------------------------- |
| [Modal](./modal)            | A question or a few data over the page   |
| [Popover](./popover)        | Details or a small form next to a button |
| [Tooltip](./tooltip)        | A few words about a control              |
| [Toast](./toast)            | How something went, for a few seconds    |
| [Alert](./alert)            | A message that stays in the page         |
| [Progress](./progress)      | How much of a task is done               |
| [Spinner](./spinner)        | A short wait                             |
| [Skeleton](./skeleton)      | The shape of what is loading             |
| [EmptyState](./empty-state) | What to do when there is nothing to show |

## Data

| Component                             | For                                      |
| ------------------------------------- | ---------------------------------------- |
| [Table](./table)                      | Rows to compare and to sort              |
| [DataTable](./data-table)             | A table with a search, filters and pages |
| [List](./list)                        | Rows to read, to open or to choose       |
| [VirtualList](./virtual-list)         | Thousands of rows                        |
| [DescriptionList](./description-list) | Pairs of a term and its value            |
| [TreeView](./tree-view)               | Things inside other things               |
| [Timeline](./timeline)                | Events in order                          |
| [Accordion](./accordion)              | Titles that open their content           |

## Content

| Component                                    | For                                                         |
| -------------------------------------------- | ----------------------------------------------------------- |
| [Card](./card)                               | A box for what belongs together                             |
| [Ready cards](./ready-cards)                 | Seven cards with their content: a number, a state, a person |
| [Avatar](./avatar)                           | The photo or the initials of a person, or of a group        |
| [AvatarProfilePanel](./avatar-profile-panel) | The menu of the account                                     |
| [Badge](./badge)                             | A short label, a number or a dot                            |
| [Kbd](./kbd)                                 | The keys of a shortcut                                      |
| [Text](./text)                               | A text of the typography scale                              |
| [Divider](./divider)                         | A line between two things                                   |
| [CodeBlock](./code-block)                    | Some code with its colors                                   |
| [QrCode](./qr-code)                          | A code to scan with the phone                               |
| [Image](./image)                             | An image in a frame                                         |
| [Embed](./embed)                             | A page of another site                                      |
| [Carousel](./carousel)                       | Slides in a row                                             |
| [Lightbox](./lightbox)                       | Images over the whole page                                  |

## Chat

| Component                               | For                            |
| --------------------------------------- | ------------------------------ |
| [ChatThread](./chat-thread)             | The messages of a conversation |
| [ChatMessage](./chat-message)           | The bubble of one message      |
| [ChatComposer](./chat-composer)         | The field to write a message   |
| [ConversationItem](./conversation-item) | A conversation in a list       |
| [Reactions](./reactions)                | The emoji under a message      |
| [TypingIndicator](./typing-indicator)   | Who is writing                 |
| [RelativeTime](./relative-time)         | How long ago something was     |

## What is not here

Charts, a calendar of events and a rich text editor are out of OhMyUI! on purpose: [Decisions](/decisions/overview#what-is-not-in-ohmyui) says why. If you miss something else, ask for it in an [issue](https://github.com/ohmyopensource/ohmyui/issues/new/choose).
