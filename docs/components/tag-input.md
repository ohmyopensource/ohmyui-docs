---
description: TagInput of OhMyUI! for Angular, React and Flutter, a field that turns what the user types into a list of tags, with suggestions.
components: [TagInput]
---

<script setup>
import examples from '../.vitepress/generated/tag-input.json';
</script>

# TagInput

A field for a list of short texts: topics, skills, email addresses. Enter or a comma adds the text as a tag, and a pasted list adds one tag for each item.

<Example :html="examples.basic" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-tag-input
  label="Topics"
  placeholder="Add a topic"
  hint="Press Enter after each one"
  [suggestions]="['Algebra', 'Geometry', 'Logic', 'Statistics']"
  [(value)]="topics"
/>
```

```tsx [React]
<OhmyuiTagInput
  label="Topics"
  placeholder="Add a topic"
  hint="Press Enter after each one"
  suggestions={['Algebra', 'Geometry', 'Logic', 'Statistics']}
  defaultValue={['Algebra', 'Logic']}
  onValueChange={setTopics}
/>
```

```dart [Flutter]
OhmyuiTagInput(
  label: 'Topics',
  placeholder: 'Add a topic',
  hint: 'Press Enter after each one',
  suggestions: const <String>['Algebra', 'Geometry', 'Logic', 'Statistics'],
  tags: topics,
  onChanged: (List<String> tags) => setState(() => topics = tags),
);
```

:::

The suggestions help, but any text can be a tag. The same tag cannot be there twice, unless `allowDuplicates` is on.

## Only from the list

With `allowCustom` off only the suggestions can be tags. `maxTags` sets how many there can be, and shows a counter.

<Example :html="examples.limits" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-tag-input
  label="Languages"
  [suggestions]="languages"
  [allowCustom]="false"
  [maxTags]="3"
  [clearable]="true"
  [(value)]="spoken"
/>
```

```tsx [React]
<OhmyuiTagInput
  label="Languages"
  suggestions={['English', 'French', 'German', 'Italian', 'Spanish']}
  allowCustom={false}
  maxTags={3}
  clearable
  defaultValue={['Italian', 'English']}
/>
```

```dart [Flutter]
OhmyuiTagInput(
  label: 'Languages',
  suggestions: languages,
  allowCustom: false,
  maxTags: 3,
  clearable: true,
  tags: spoken,
  onChanged: changeSpoken,
);
```

:::

Suggestions can also come from a server. Start with an empty list, and load them as in a [Combobox](./combobox#options-from-a-server).

## Keyboard

| Key                       | What it does                               |
| ------------------------- | ------------------------------------------ |
| Enter, comma              | Adds the text as a tag                     |
| Up, Down                  | Moves through the suggestions              |
| Backspace, in empty field | Removes the last tag                       |
| Left, in empty field      | Goes to the tags, where the arrows move    |
| Backspace, Delete         | On a tag, removes it                       |
| Escape                    | Closes the list, or goes back to the field |

## Options

<!--@include: ../.vitepress/generated/tag-input.md-->
