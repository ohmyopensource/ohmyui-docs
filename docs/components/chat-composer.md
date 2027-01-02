---
description: ChatComposer of OhMyUI! for Angular, React and Flutter, the field to write a message, with files, replies and a limit of characters.
components: [ChatComposer]
---

<script setup>
import examples from '../.vitepress/generated/chat-composer.json';
</script>

# ChatComposer

The field to write a message. It grows with the text, and empties when the message goes.

<Example :html="examples.basic" layout="full" />

::: code-group

```html [Angular]
<ohmyui-chat-composer (sent)="send($event)" (filesAdded)="upload($event)" />
```

```tsx [React]
<OhmyuiChatComposer onSent={send} onFilesAdded={upload} />
```

```dart [Flutter]
OhmyuiChatComposer(onSent: send, pickFiles: pickFiles, onFilesAdded: upload);
```

:::

What it sends has the `text` and the `attachments`. Add the message to the [ChatThread](./chat-thread) at once with the state `sending`, and change it when the server answers.

Without files, turn them off with `attachable` to false. In Flutter the button for the files is there when `pickFiles` opens a picker, as in [FileUpload](./file-upload).

## Reply and edit

With `replyTo` a bar shows the message that the user replies to, and with `editing` it says that they are changing one of theirs. Escape and the button of the bar call `cancelled`, or `onCancelled` in React and in Flutter.

<Example :html="examples.reply" layout="full" />

::: code-group

```html [Angular]
<ohmyui-chat-composer
  [replyTo]="{ author: 'Giulia Serra', text: 'Are you coming to the library?' }"
  (sent)="send($event)"
  (cancelled)="closeReply()"
/>
```

```tsx [React]
<OhmyuiChatComposer
  replyTo={{ author: 'Giulia Serra', text: 'Are you coming to the library?' }}
  onSent={send}
  onCancelled={closeReply}
/>
```

```dart [Flutter]
OhmyuiChatComposer(
  replyTo: const OhmyuiChatReply(
    author: 'Giulia Serra',
    text: 'Are you coming to the library?',
  ),
  onSent: send,
  onCancelled: closeReply,
);
```

:::

## Files

The user chooses the files, pastes them or drops them on the field. The application uploads them, and gives them back in `attachments` with how it goes. While one is uploading the message waits.

<Example :html="examples.files" layout="full" />

::: code-group

```html [Angular]
<ohmyui-chat-composer
  value="These are the exercises."
  [attachments]="attachments"
  (sent)="send($event)"
  (filesAdded)="upload($event)"
  (attachmentRemoved)="remove($event)"
/>
```

```tsx [React]
<OhmyuiChatComposer
  defaultValue="These are the exercises."
  attachments={[
    { name: 'Exercises.pdf', size: 420_000, status: 'done' },
    { name: 'Notes.pdf', size: 1_840_000, status: 'uploading', progress: 64 },
  ]}
  onSent={send}
  onFilesAdded={upload}
  onAttachmentRemoved={remove}
/>
```

```dart [Flutter]
OhmyuiChatComposer(
  value: 'These are the exercises.',
  attachments: const <OhmyuiChatComposerAttachment>[
    OhmyuiChatComposerAttachment(
      file: OhmyuiFile(name: 'Exercises.pdf', size: 420000),
      status: .done,
    ),
    OhmyuiChatComposerAttachment(
      file: OhmyuiFile(name: 'Notes.pdf', size: 1840000),
      status: .uploading,
      progress: 64,
    ),
  ],
  onSent: send,
  pickFiles: pickFiles,
  onFilesAdded: upload,
  onAttachmentRemoved: remove,
);
```

:::

## More options

- **Limit**: near `maxLength` the field shows how many characters are left. Past it the message does not go.
- **Who is writing**: `typingChange`, or `onTypingChange` in React and `onTypingChanged` in Flutter, tells when the user starts and stops. Send it to the others, who see a [TypingIndicator](./typing-indicator).
- **Buttons of yours**, such as one for the emoji, go next to the one that sends: `actions` in React and in Flutter, `ohmyuiChatComposerActions` on an element in Angular.

## Keyboard

| Key           | What it does                 |
| ------------- | ---------------------------- |
| Enter         | Sends the message            |
| Shift + Enter | Adds a line                  |
| Escape        | Leaves the reply or the edit |

With `sendOnEnter` to false Enter adds a line, and Ctrl + Enter sends, or Cmd + Enter on a Mac. In Flutter it is so on a phone, unless you say something else.

## Options

<!--@include: ../.vitepress/generated/chat-composer.md-->
