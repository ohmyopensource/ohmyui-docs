---
description: Fonts, sizes, weights, line heights and letter spacing of OhMyUI!, and the scale of the text styles.
---

# Typography

Titles are in **Outfit**, texts in **Quicksand**. The code uses the monospace font of the device. The fonts come with the packages, under the SIL Open Font License.

<TokenTable tokens="font-family-.+" />

To use other fonts, see [Colors and fonts](/guides/colors#change-the-fonts).

## Styles

The scale is the set of styles of the [Text](/components/text) component: use Text, and the style comes ready. On the web a title grows with the page, from its smallest size to its largest one.

<TypeScale />

In the names of the tokens, `h1` and its smallest size are `--ohmyui-typescale-h1-size-min` and `OhmyuiTokens.typescaleH1SizeMin`.

## Sizes

The sizes of the controls and of the labels. They are in `rem`, so they follow the text size that the user sets in the browser.

<TokenTable tokens="font-size-.+" sample="font-size" />

## Weights

<TokenTable tokens="font-weight-.+" sample="font-weight" />

## Line height and letter spacing

<TokenTable tokens="font-(line-height|letter-spacing)-.+" />
