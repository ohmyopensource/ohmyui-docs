---
description: Spaces, heights of the controls, sizes of the icons, corners and borders of OhMyUI!, with the names on the web and in Flutter.
---

# Spacing and sizes

## Spacing

The unit is 4 pixels, and the number in the name counts the units: `spacing-4` is four of them, 16 pixels.

<TokenTable tokens="spacing-[1-9]\d*" sample="size" />

The small steps in between, for the space inside a control:

<TokenTable tokens="spacing-(0|px|\d-5)" sample="size" />

## Controls

Buttons and fields of the same `size` have the same height, so they line up when they are side by side.

<TokenTable tokens="control-.+" />

`control-target-min` is the smallest area for the mouse, also for a button that looks smaller.

## Icons

<TokenTable tokens="icon-size-.+" sample="size" />

## Corners

`md` is for controls and cards, `lg` for dialogs and menus, `full` for what is round at both ends, such as a badge or a switch.

<TokenTable tokens="radius-.+" sample="radius" />

## Borders

<TokenTable tokens="border-width-.+" />
