---
description: RelativeTime of OhMyUI! for Angular, React and Flutter, how long ago something was, in words that change as time passes.
components: [RelativeTime]
---

<script setup>
import examples from '../.vitepress/generated/relative-time.json';
</script>

# RelativeTime

How long ago something was, or how long until it is, in words: "5 minutes ago". The text changes by itself as time passes.

<Example :html="examples.basic" />

::: code-group

```html [Angular]
<ohmyui-relative-time datetime="2026-10-20T09:55:00" />
```

```tsx [React]
<OhmyuiRelativeTime datetime="2026-10-20T09:55:00" />
```

```dart [Flutter]
OhmyuiRelativeTime(DateTime(2026, 10, 20, 9, 55));
```

:::

In the picture it is ten o'clock. Use it for what has just happened, such as a comment or a message. For an appointment write the date: "in 3 days" makes the user count.

On the web `datetime` is an ISO 8601 text, a number of milliseconds or a `Date`. The whole date shows under the mouse, and it is in the page for browsers and search engines.

The text takes the font and the color of the place where it is, so it can stay inside a sentence.

## Shorter

<Example :html="examples.formats" />

::: code-group

```html [Angular]
<ohmyui-relative-time datetime="2026-10-20T07:00:00" />
<ohmyui-relative-time datetime="2026-10-20T07:00:00" format="short" />
<ohmyui-relative-time datetime="2026-10-20T07:00:00" format="narrow" />
```

```tsx [React]
<OhmyuiRelativeTime datetime="2026-10-20T07:00:00" />
<OhmyuiRelativeTime datetime="2026-10-20T07:00:00" format="short" />
<OhmyuiRelativeTime datetime="2026-10-20T07:00:00" format="narrow" />
```

```dart [Flutter]
OhmyuiRelativeTime(DateTime(2026, 10, 20, 7));
OhmyuiRelativeTime(DateTime(2026, 10, 20, 7), format: .short);
OhmyuiRelativeTime(DateTime(2026, 10, 20, 7), format: .narrow);
```

:::

## When it becomes a date

After 30 days the text is the date, because "3 months ago" does not help to find a day. `threshold` changes how many, and with null the time is always in words.

With `live` to false the text stays as it was when the page drew it, such as in a page to print.

## Options

<!--@include: ../.vitepress/generated/relative-time.md-->
