---
description: Why OhMyUI! is released under the Mozilla Public License 2.0, how it compares with MIT, LGPL and GPL, and what it asks of an application.
---

# License

## The problem

A component library ends up inside other software, so its license reaches everyone who uses it. OhMyUI! wants two things at once: that any application can use it, open or closed, and that an improvement to OhMyUI! itself comes back to everyone.

## The alternatives

| License         | Applications that can use it             | Changes to the library             |
| --------------- | ---------------------------------------- | ---------------------------------- |
| MIT, Apache 2.0 | All                                      | Can stay closed                    |
| **MPL 2.0**     | All                                      | Shared, file by file               |
| LGPL            | All, with conditions on how they link it | Shared                             |
| GPL, AGPL       | The ones under a compatible license      | Shared, with the whole application |

## The choice

OhMyUI! is under the [Mozilla Public License 2.0](https://github.com/ohmyopensource/ohmyui/blob/main/LICENSE). Its first commits were under the AGPL, which suits an application but not a library: few closed applications could have used it.

## What it means for you

- **Your code stays yours.** An application that uses the packages keeps its own license.
- **Your components are yours too**, also when they wrap the ones of OhMyUI!, as long as they are in files of their own.
- **A changed file of OhMyUI! stays open.** If you distribute an application with that file, you make the changed file available under the same license.
- **Say where the source is.** Usually it is a line in the third-party notices of the application, with a link to the [repository](https://github.com/ohmyopensource/ohmyui).

The fonts, Outfit and Quicksand, are under the SIL Open Font License 1.1, and the icons of Lucide under the ISC License. Both allow every use in an application.

::: info
This is a summary, not legal advice: what counts is the text of the license. Mozilla answers the common questions in its [FAQ](https://www.mozilla.org/en-US/MPL/2.0/FAQ/).
:::

## What it costs

Some companies accept only permissive licenses without asking. For them the MPL is one more check to make.
