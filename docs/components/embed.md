---
description: Embed of OhMyUI! for Angular, React and Flutter, a page of another site inside yours, in a frame with its limits.
components: [Embed]
---

# Embed

A page of another site inside yours, such as a map or a video, in a frame that keeps its shape.

::: code-group

```html [Angular]
<ohmyui-embed
  src="https://www.openstreetmap.org/export/embed.html?bbox=14.66,41.55,14.68,41.57"
  title="Map of the campus"
/>
```

```tsx [React]
<OhmyuiEmbed
  src="https://www.openstreetmap.org/export/embed.html?bbox=14.66,41.55,14.68,41.57"
  title="Map of the campus"
/>
```

```dart [Flutter]
OhmyuiEmbed(
  src:
      'https://www.openstreetmap.org/export/embed.html'
      '?bbox=14.66,41.55,14.68,41.57',
  semanticLabel: 'Map of the campus',
  builder: (BuildContext context, OhmyuiEmbedPage page) => WebPage(page),
);
```

:::

Give it a name that says what it shows. Only `http` and `https` addresses open. When the page does not load, the frame says it, and on the web it has a link that opens the page on its own.

The frame is as wide as its container, with the shape of `ratio`, or as high as `height`. On the web the page loads when it is about to come into view.

Some sites do not let others put them in a frame. Look for their address to embed, which is often another one.

## What the page can do

On the web the page has limits, and `sandbox` chooses them. Take the smallest one that works.

| `sandbox` | What it allows                                                 |
| --------- | -------------------------------------------------------------- |
| `strict`  | To show itself, without scripts                                |
| `safe`    | Scripts, and what the page saved in the browser. The usual one |
| `forms`   | The same, and sending forms                                    |
| `popups`  | The same as `safe`, and opening windows                        |
| `full`    | All of these, and taking the user to another page              |
| `none`    | Everything: only for a page of yours                           |

The camera, the microphone and playing by itself are off, and each has its own option. Fullscreen is on.

## In Flutter

The package does not bring a web view, because each one works on some platforms only. The `builder` gives it: here with [webview_flutter](https://pub.dev/packages/webview_flutter), for Android and iOS.

```dart
class WebPage extends StatefulWidget {
  const WebPage(this.page, {super.key});

  final OhmyuiEmbedPage page;

  @override
  State<WebPage> createState() => _WebPageState();
}

class _WebPageState extends State<WebPage> {
  late final WebViewController _controller = WebViewController()
    ..setJavaScriptMode(JavaScriptMode.unrestricted)
    ..setNavigationDelegate(
      NavigationDelegate(
        onPageFinished: (String url) => widget.page.onLoaded(),
        onWebResourceError: (WebResourceError error) {
          if (error.isForMainFrame ?? true) widget.page.onFailed();
        },
      ),
    )
    ..loadRequest(widget.page.url);

  @override
  Widget build(BuildContext context) => WebViewWidget(controller: _controller);
}
```

The frame waits for `onLoaded` to show the page, and for `onFailed` to say that it did not load.

## Options

<!--@include: ../.vitepress/generated/embed.md-->
