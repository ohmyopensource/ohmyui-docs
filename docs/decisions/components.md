---
description: Why the components of OhMyUI! fill their container, use the native elements of the browser and the icons of Lucide, and never talk to the network.
---

# Components

## The container decides the width

**The problem.** In a form a button fills the row, in a toolbar it does not. A component with a width of its own is right in one place, and in the others the application has to undo it.

**The choice.** A component fills its container, and the layout is yours. Only what has a natural size keeps it, such as Badge, Avatar, Checkbox and Link.

**What it costs.** A button alone in a wide page becomes as wide as the page. Give it a container:

```css
.actions {
  display: flex;
  gap: var(--ohmyui-spacing-2);
}

.actions > * {
  width: 160px;
}
```

```html
<div class="actions">
  <div><ohmyui-button label="Cancel" variant="ghost" /></div>
  <div><ohmyui-button label="Save" /></div>
</div>
```

## Native elements first

**The problem.** The browser draws a checkbox in its own way, so many libraries build another one with a `div`. Then they have to build again what the browser gave for free: the keyboard, the form, the name for a screen reader.

**The choice.** Where the browser has the element, the component uses it and draws over it. A checkbox, a switch and a star of a rating are real inputs, a table is a real `table`, the images at full screen are in a real `dialog`. Where the element does not exist, as for a menu or a tree, the component follows the patterns of the [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/patterns/).

Menus, popovers and calendars open in the top layer of the browser. No `z-index` covers them and no container cuts them.

**What it costs.** The components need a recent browser. Menus, for example, open in the top layer from Chrome 114, Safari 17 and Firefox 125.

## Lucide icons

**The problem.** The same icon has to exist in Angular, in React and in Flutter, with the same drawing.

**The choice.** [Lucide](https://lucide.dev), a free set of more than two thousand icons in one style. It has a package for Angular and one for React, and its font goes in the Flutter package.

The application chooses the icons and passes them to the components. So it can pass one that Lucide does not have, and it ships only the ones that it uses. [Icons](/guides/icons) shows both.

**What it costs.** On the web the icons are one more package to install. And Lucide has no logos of companies: draw them as [icons of your own](/guides/icons#an-icon-of-your-own).

## No network

**The problem.** A file has to be uploaded, a message has to be sent. A component that does it on its own has to know the server, the login and what to do when the connection drops.

**The choice.** A component shows a state and tells what the user did. FileUpload gives the application the files, and draws the progress that the application gives back. The chat works in the same way. So they fit any server, and any way to talk to it.

**What it costs.** The request is yours to write, and so is trying again when it fails.

## Dates are not instants

**The problem.** A birthday has no time zone, but the `Date` of JavaScript always has one. The 30th of December in Rome can become the 29th on a server in New York.

**The choice.** On the web a date is a text, `2026-12-30`, and a time is `14:30`. It is the same day for everyone, two dates are compared as texts, and most databases read it as it is.

**What it costs.** A `Date` that the application already has must be converted. The formats of every field are in [Forms](/guides/forms#the-values).
