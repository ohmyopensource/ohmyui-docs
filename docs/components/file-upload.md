---
description: FileUpload of OhMyUI! for Angular, React and Flutter, an area to choose or drop files, with limits and the state of each upload.
components: [FileUpload]
---

<script setup>
import examples from '../.vitepress/generated/file-upload.json';
</script>

# FileUpload

An area to choose files, or to drop them. It checks their type, size and number, and tells the user why a file is not there. Sending the files is up to your application.

<Example :html="examples.basic" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-file-upload
  label="Documents"
  hint="PDF files and images, up to 5 MB"
  accept=".pdf,image/*"
  [maxSize]="5_000_000"
  [multiple]="true"
  [(value)]="files"
/>
```

```tsx [React]
<OhmyuiFileUpload
  label="Documents"
  hint="PDF files and images, up to 5 MB"
  accept=".pdf,image/*"
  maxSize={5_000_000}
  multiple
  onValueChange={setFiles}
/>
```

```dart [Flutter]
OhmyuiFileUpload(
  label: 'Documents',
  hint: 'PDF files and images, up to 5 MB',
  accept: const <String>['.pdf', 'image/*'],
  maxSize: 5000000,
  multiple: true,
  items: files,
  pickFiles: pickDocuments,
  onChanged: (List<OhmyuiFileUploadItem> value) =>
      setState(() => files = value),
);
```

:::

Write the accepted types and the size in the `hint`, so that nobody finds them out from an error. The server has to check the files too: these limits only help the user.

## The state of an upload

The value is a list of items, each with its `file` and how its upload goes: `status`, `progress` and a message for the errors. Change them while you upload, and the list shows it.

<Example :html="examples.uploads" layout="stack" />

::: code-group

```html [Angular]
<ohmyui-file-upload
  label="Documents"
  [multiple]="true"
  [(value)]="uploads"
  (added)="upload($event)"
/>
```

```tsx [React]
<OhmyuiFileUpload
  label="Documents"
  multiple
  value={uploads}
  onValueChange={setUploads}
  onAdded={upload}
/>
```

```dart [Flutter]
OhmyuiFileUpload(
  label: 'Documents',
  multiple: true,
  items: uploads,
  pickFiles: pickDocuments,
  onChanged: (List<OhmyuiFileUploadItem> value) =>
      setState(() => uploads = value),
  onAdded: upload,
);
```

:::

`upload` gets the new files, when they are already in the list. It sends each one and changes its item:

::: code-group

```ts [Angular]
import { HttpClient, HttpEventType } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import {
  FileUploadComponent,
  type FileUploadItem,
} from '@ohmyopensource/ohmyui-angular';

@Component({
  selector: 'app-documents',
  imports: [FileUploadComponent],
  templateUrl: './documents.html',
})
export class DocumentsComponent {
  private readonly http = inject(HttpClient);
  readonly uploads = signal<FileUploadItem[]>([]);

  upload(files: File[]): void {
    for (const file of files) {
      this.http
        .post(`/api/documents/${encodeURIComponent(file.name)}`, file, {
          reportProgress: true,
          observe: 'events',
        })
        .subscribe({
          next: (event) => {
            if (event.type !== HttpEventType.UploadProgress) return;
            const { loaded, total } = event;
            const progress = total ? (loaded / total) * 100 : null;
            this.change(file, { status: 'uploading', progress });
          },
          error: () => this.change(file, { status: 'error' }),
          complete: () => this.change(file, { status: 'done' }),
        });
    }
  }

  private change(file: File, state: Partial<FileUploadItem>): void {
    this.uploads.update((items) =>
      items.map((item) => (item.file === file ? { ...item, ...state } : item)),
    );
  }
}
```

```tsx [React]
import { useState } from 'react';
import {
  OhmyuiFileUpload,
  type OhmyuiFileUploadItem,
} from '@ohmyopensource/ohmyui-react';

export function Documents() {
  const [uploads, setUploads] = useState<OhmyuiFileUploadItem[]>([]);

  const change = (file: File, state: Partial<OhmyuiFileUploadItem>) =>
    setUploads((items) =>
      items.map((item) => (item.file === file ? { ...item, ...state } : item)),
    );

  const send = async (file: File) => {
    // Without a number, the bar only says that something is going on.
    change(file, { status: 'uploading' });
    try {
      const url = `/api/documents/${encodeURIComponent(file.name)}`;
      const response = await fetch(url, { method: 'POST', body: file });
      change(file, { status: response.ok ? 'done' : 'error' });
    } catch {
      change(file, { status: 'error' });
    }
  };

  return (
    <OhmyuiFileUpload
      label="Documents"
      multiple
      value={uploads}
      onValueChange={setUploads}
      onAdded={(files) => files.forEach(send)}
    />
  );
}
```

```dart [Flutter]
Future<void> upload(List<OhmyuiFile> files) =>
    Future.wait<void>(files.map(send));

Future<void> send(OhmyuiFile file) async {
  // Without a number, the bar only says that something is going on.
  change(file, .uploading);
  try {
    await api.sendDocument(file.source! as XFile);
    change(file, .done);
  } on Exception {
    change(file, .error);
  }
}

void change(OhmyuiFile file, OhmyuiFileUploadStatus status) {
  if (!mounted) return;
  setState(() {
    uploads = <OhmyuiFileUploadItem>[
      for (final OhmyuiFileUploadItem item in uploads)
        item.file == file
            ? OhmyuiFileUploadItem(file: file, status: status)
            : item,
    ];
  });
}
```

:::

When the user removes a file, `removed` tells which one, so that you can stop its upload.

## The picker in Flutter

On the web the browser opens the picker. In Flutter this needs a plugin, and OhMyUI! leaves the choice to you: `pickFiles` opens the picker, and returns the files. With [file_selector](https://pub.dev/packages/file_selector), which works on phones, computers and the web:

```dart
Future<List<OhmyuiFile>> pickDocuments() async {
  const XTypeGroup documents = XTypeGroup(
    label: 'Documents',
    // Windows reads the extensions, Android the MIME types too, iOS only the
    // uniform type identifiers.
    extensions: <String>['pdf', 'jpg', 'png'],
    mimeTypes: <String>['application/pdf', 'image/*'],
    uniformTypeIdentifiers: <String>['com.adobe.pdf', 'public.image'],
  );
  final List<XFile> files = await openFiles(
    acceptedTypeGroups: const <XTypeGroup>[documents],
  );
  return <OhmyuiFile>[
    for (final XFile file in files)
      OhmyuiFile(
        name: file.name,
        size: await file.length(),
        type: file.mimeType ?? '',
        source: file,
      ),
  ];
}
```

To accept files dropped on the area, connect a plugin such as [desktop_drop](https://pub.dev/packages/desktop_drop) with `dropBuilder`.

## Options

<!--@include: ../.vitepress/generated/file-upload.md-->
