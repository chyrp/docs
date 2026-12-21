---
title: Change the theme's colors
description: Copy Stardust+ into a theme of your own and change its colors with the Theme Editor, for light and dark, so upgrades don't undo it.
checked: 2.17.0
---

# Change the theme's colors

Stardust+ keeps its colors in one stylesheet, as a list of names such as `--header-bg: #111;`. Change a value there and the color changes everywhere the theme uses it. You do that with the Theme Editor, in the admin.

Work on a copy of the theme, not on Stardust+ itself. Each Chyrp upgrade replaces the `themes/stardust` folder, and with it every change you made there.

## Make your own copy of Stardust+

You need access to your site's files, by FTP or your host's file manager, once.

1. On the server, copy the folder `themes/stardust` to a new folder in `themes`, such as `themes/harbour`. Use lowercase letters, numbers, `-` and `_` only.
2. Open `info.yaml` in the new folder and change the `name:` line, for example to `name: Harbour`. That is the name **Extend → Themes** shows.
3. Go to **Extend → Themes** and click **Select** under your theme.

Your site looks the same as before; it is now your copy. Chyrp's upgrades don't touch it.

## Turn on the Theme Editor

1. Go to **Extend → Modules**.
2. Click **Enable** next to **Theme Editor**.

**Extend** now has a **Theme Editor** tab. It edits the files of the theme your site uses, and only text files such as `.css`, `.twig` and `.yaml`. Your group needs **Change Settings** and **Toggle Extensions**.

## Change a color

1. Go to **Extend → Theme Editor**.
2. Under **Theme Files**, open the **stylesheets** folder and click **stardust.css**.
3. Near the top, find the first block, which starts with `:root {`. It holds the light colors.
4. Change the value after the name you want, such as `--header-bg: #111;` to `--header-bg: #0b3d4f;`. Keep the `;` at the end.
5. Click **Update**.

![The Theme Editor with stardust.css open at its list of light colors.](../images/appearance/theme-colors/theme-editor.webp)

Chyrp says "File Updated". Open your site in another tab, or reload it, to see the new color.

Colors are written as `#` and six hexadecimal digits, as most color pickers show them, such as `#0b3d4f`. `#111` is short for `#111111`.

### The colors you can change

| Name | Where it shows | Light | Dark |
| --- | --- | --- | --- |
| `--header-bg` | The top band | `#111` | `#0c0c0c` |
| `--header-text` | The site's name in the top band | `#eee` | the same |
| `--heading` | The main heading of each page | `#344469` | `#bcc7ea` |
| `--plum` | Subheadings, the sidebar's headings, buttons | `#664761` | `#b58cae` |
| `--on-plum` | The text on buttons | `#fff` | `#111` |
| `--accent` | Links | `#3f5161` | `#a9bccd` |
| `--accent-hover` | Links under the pointer | `#2c3944` | `#d0dce6` |
| `--title` | Post titles | `#222` | `#eee` |
| `--rule` | Lines and table borders | `#ddd` | `#3a3a3a` |
| `--dot-grey` | The dots of the sidebar | `#ccc` | `#454545` |
| `--dot-lightgrey` | The dots of the date bands and the footer | `#ddd` | `#3a3a3a` |
| `--dot-green`, `--dot-blue`, `--dot-red` | Notices, messages and warnings | `#d1ffb1`, `#c9e0ff`, `#ffbba6` | `#3b5a2c`, `#304869`, `#683a2f` |
| `--chat-them`, `--chat-me` | The two speakers in Chat posts | `#2d3879`, `#ab2f26` | `#9fb0f0`, `#f0968c` |

The list in the file has a few more, for buttons, form fields and labels; their names say what they are for.

The line under the site's name has a fixed color, not a name. To change it, find `body > header .site_description` further down in `stardust.css` and change `color: #664761;` there.

## Change the dark colors too

Stardust+ has the dark colors twice, so that they apply both when the reader's system is dark and when they press the dark button:

- the block that starts with `@media (prefers-color-scheme: dark)`, right after the light colors, and
- the block that starts with `:root[data-theme="dark"]`, a little further down.

For each color you changed, change the same name in both dark blocks, to the same dark value. If you change only one, your colors differ depending on how the reader got to dark mode.

Pick dark values that are lighter than their light ones for text and links, and darker for backgrounds, as Stardust+ does.

### The page's background and text

The background of the page, `--bg`, and its text, `--text`, come from a second stylesheet. To change them in `stardust.css`, add a line for each in four places:

1. In the light block, `:root {`, add `--bg: #fbf8f1;` (with your color).
2. In the block `:root[data-theme="light"]`, change the `--bg` line that is there to the same color.
3. In the `@media (prefers-color-scheme: dark)` block, add `--bg:` with your dark color.
4. In the block `:root[data-theme="dark"]`, change its `--bg` line to the same dark color.

Do the same for `--text`. Skip step 3 and the site's dark mode gets your light background when the reader's system is dark.

## Check your colors

1. Open your site in a private window, so you see it as a visitor does.
2. Look at the front page, a post with comments and a page.
3. Press the round button in the top band, and look again in the other mode.
4. Check that text stands out clearly from its background in both.

## What goes wrong

**Nothing changed after Update.** Reload the page. If it still looks the same, you changed a dark block while looking at the light mode, or the other way round.

**The whole page lost its look.** A `;` or `}` went missing. Open `stardust.css` again and compare the lines you changed with the ones around them, or copy the file back from a fresh Chyrp download.

**There is no Theme Editor tab.** Enable the Theme Editor module, and check that your group has **Toggle Extensions**.

**"The file couldn't be saved."** The web server may not write to the theme's files. Change their permissions on the server so that PHP may write to them; see [Chyrp can't write its files](../troubleshooting/cant-write-files.md).

**"This file can't be edited here."** The editor opens only text files saved as UTF-8: `.css`, `.js`, `.php`, `.pot`, `.twig` and `.yaml`.

**Your colors are gone after an upgrade.** You changed Stardust+ itself, not a copy. Make a copy as above and change the colors there again.

Next: [Add features with modules and feathers](modules-and-feathers.md)
