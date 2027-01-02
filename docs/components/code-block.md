---
description: CodeBlock of OhMyUI! for Angular, React and Flutter, some code with its colors, the name of the file and a button to copy it.
components: [CodeBlock]
---

<script setup>
import examples from '../.vitepress/generated/code-block.json';
</script>

# CodeBlock

Some code with its colors, the name of its file and a button to copy it.

<Example :html="examples.basic" layout="full" />

::: code-group

```html [Angular]
<ohmyui-code-block
  filename="average.ts"
  language="ts"
  [code]="code"
  [lineNumbers]="true"
  [highlight]="[3]"
/>
```

```tsx [React]
<OhmyuiCodeBlock
  filename="average.ts"
  language="ts"
  code={`export function average(grades: number[]): number {
  // Without grades there is no average.
  if (grades.length === 0) return 0;
  const sum = grades.reduce((total, grade) => total + grade, 0);
  return sum / grades.length;
}`}
  lineNumbers
  highlight={[3]}
/>
```

```dart [Flutter]
OhmyuiCodeBlock(
  code,
  filename: 'average.ts',
  language: 'ts',
  lineNumbers: true,
  highlight: const <int>{3},
);
```

:::

The colors are for TypeScript, JavaScript, JSON, HTML, CSS, Bash, Python, Java, Dart, SQL and YAML, also with their short names, such as `ts` and `sh`. Any other language stays in one color.

The highlighted lines are only for the eyes: say in the text around the code why they matter.

## Long code

A long line scrolls to the side, and with `wrap` it goes on the next row. `maxHeight` makes a long file scroll inside its block, which then takes the focus of the keyboard.

<Example :html="examples.command" layout="full" />

::: code-group

```html [Angular]
<ohmyui-code-block
  language="bash"
  code="pnpm add @ohmyopensource/ohmyui-react"
/>
```

```tsx [React]
<OhmyuiCodeBlock language="bash" code="pnpm add @ohmyopensource/ohmyui-react" />
```

```dart [Flutter]
const OhmyuiCodeBlock(
  'pnpm add @ohmyopensource/ohmyui-react',
  language: 'bash',
);
```

:::

For a name of code inside a sentence, use the `code` variant of [Text](./text). To copy something that is not code there is [CopyButton](./copy-button).

## Options

<!--@include: ../.vitepress/generated/code-block.md-->
