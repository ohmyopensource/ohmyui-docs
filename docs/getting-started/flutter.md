---
description: Install OhMyUI! in a Flutter application, set its theme and use the first widgets on Android, iOS, the web and the desktop.
---

# Flutter

## Requirements

- Flutter 3.50 or later

The package has no dependency on Material or Cupertino, and no plugin. Its widgets work in a `WidgetsApp` and in a `MaterialApp`.

## Install the package

```bash
flutter pub add ohmyui_flutter
```

Tokens, icons and fonts are inside the package.

## Set the theme

`OhmyuiTheme` goes around the application. It follows the light or dark theme of the device, and gives its color and its font to the plain texts too.

::: code-group

```dart [lib/main.dart]
import 'package:flutter/widgets.dart';
import 'package:ohmyui_flutter/ohmyui_flutter.dart';

import 'contact_page.dart';

void main() => runApp(const App());

class App extends StatelessWidget {
  const App({super.key});

  @override
  Widget build(BuildContext context) {
    return OhmyuiTheme(
      child: WidgetsApp(
        title: 'Contacts',
        color: OhmyuiColors.light.surfaceDefault,
        supportedLocales: const <Locale>[Locale('en'), Locale('it')],
        pageRouteBuilder: <T>(RouteSettings settings, WidgetBuilder builder) {
          return PageRouteBuilder<T>(
            settings: settings,
            pageBuilder: (context, _, _) => builder(context),
          );
        },
        home: const ContactPage(),
      ),
    );
  }
}
```

:::

In a `MaterialApp`, put `OhmyuiTheme` around it in the same way.

## Use the widgets

::: code-group

```dart [lib/contact_page.dart]
import 'package:flutter/widgets.dart';
import 'package:ohmyui_flutter/ohmyui_flutter.dart';

class ContactPage extends StatefulWidget {
  const ContactPage({super.key});

  @override
  State<ContactPage> createState() => _ContactPageState();
}

class _ContactPageState extends State<ContactPage> {
  String _email = '';

  void _send() => debugPrint(_email);

  @override
  Widget build(BuildContext context) {
    return ColoredBox(
      color: OhmyuiTheme.of(context).colors.surfaceDefault,
      child: SafeArea(
        minimum: const EdgeInsets.all(OhmyuiTokens.spacing4),
        child: Column(
          spacing: OhmyuiTokens.spacing4,
          children: <Widget>[
            OhmyuiInput(
              label: 'Email',
              type: .email,
              value: _email,
              onChanged: (String email) => setState(() => _email = email),
            ),
            OhmyuiButton(
              label: 'Send',
              icon: const Icon(OhmyuiIcons.send),
              onPressed: _email.isEmpty ? null : _send,
            ),
          ],
        ),
      ),
    );
  }
}
```

:::

Three habits hold for every widget:

- **Width**: a widget fills its container, apart from the ones with a size of their own, such as `OhmyuiBadge`.
- **Icons**: an icon is a widget, `Icon(OhmyuiIcons.send)`. `OhmyuiIcons` has the icons of [Lucide](https://lucide.dev/icons).
- **Events**: the callbacks have the names of Flutter, `onPressed` and `onChanged`. A button without `onPressed` is disabled.

## Open the links

The widgets with a link need to know how to open it. `OhmyuiRouter` takes the two functions once, for the whole application: `navigate` for its own pages, here with `go_router`, and `launch` for sites and emails, here with [`url_launcher`](https://pub.dev/packages/url_launcher).

```dart
OhmyuiRouter(
  navigate: (BuildContext context, String path) => context.push(path),
  launch: launchUrl,
  child: const App(),
);
```

Without `navigate`, the pages open as named routes.

## Set the theme and the language

To choose the theme in the application instead of following the device, pass `brightness`:

```dart
OhmyuiTheme(brightness: Brightness.dark, child: const App());
```

The widgets speak the language of the application: the one of its `supportedLocales` that the device asks for, between English and Italian. In any other language their texts are in English.

## Next steps

- [Colors and fonts](/guides/colors): give the components the look of your brand
- [Dark theme](/guides/dark-theme): follow the device, or remember the choice of the user
- [Icons](/guides/icons): find an icon, and use one of your own
- [Languages](/guides/languages): change the language, or a single text
- [Forms](/guides/forms): values, errors and validation
- [Accessibility](/guides/accessibility): what is left to your application
