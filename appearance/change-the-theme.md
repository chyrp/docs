---
title: Change the theme
description: Install a new theme on your Chyrp site, preview it before visitors see it, switch to it, or remove it.
checked: 2.19.0
---

# Change the theme

A theme decides how your site looks: its layout, colors, type and which parts each page shows. Your posts, pages and settings don't depend on it, so you can change the theme at any time and change back. Chyrp comes with one theme, [Stardust+](stardust.md).

The admin has a theme of its own, **Default**, which doesn't change with your site's theme.

## Find a theme

**Extend → Themes** lists every theme in your site's `themes` folder, with a picture of each. Its **Get More Themes ›** button leads to the themes others share on chyrp.net.

![Extend → Themes, with Stardust+ as the current theme and the admin's Default theme below it.](../images/appearance/change-the-theme/themes.webp)

To see this page, your group needs **Change Settings** and **Toggle Extensions**; Admin has both.

## Add a theme

1. Download the theme and unzip it. You get a folder, such as `harbour`, with an `info.yaml` file in it.
2. Upload the folder into the `themes` folder of your Chyrp site, by FTP or with your host's file manager. It sits next to `stardust`.
3. Go to **Extend → Themes**. The theme appears in the list.

If it doesn't appear, the folder is one level too deep: `themes/harbour/harbour/info.yaml` instead of `themes/harbour/info.yaml`. Move it up a level.

## Preview a theme

Preview shows your site in the new theme to you alone. Visitors keep seeing the current one.

1. Go to **Extend → Themes**.
2. Click **Preview** under the theme.
3. Your site opens in the new theme, with the notice "Previewing theme …". Look around: the front page, a post, a page, the archive.
4. To stop, go back to **Extend → Themes** and click the theme's **Preview** button again.

The preview lasts until you stop it or log out. While it runs, the admin stays as it is.

## Switch to a theme

1. Go to **Extend → Themes**.
2. Click **Select** under the theme, or its picture.

Chyrp says "Theme changed to …", and everyone sees your site in the new theme from the next page they open. The current theme is marked **Current Theme**.

Some themes show a message when you select them, for example about a module they need. Read it before you go on.

To go back, select the old theme again.

## Remove a theme

1. Select another theme first.
2. Delete the theme's folder from `themes` on your server.

Keep `stardust` even if you don't use it: Chyrp's upgrades replace it, and it is the theme to fall back on when another breaks.

## What goes wrong

**Every page says "Template Missing".** The selected theme's folder is gone or misses a file. Put the folder back, or open `includes/config.yaml.php` on the server and set `theme: stardust`.

**The site shows an error after you selected a theme.** The theme doesn't work with this Chyrp version. Set `theme: stardust` in `includes/config.yaml.php` to get your site back, then ask the theme's author. See [A theme or module broke the site](../troubleshooting/broken-extension.md).

**There is no Themes tab under Extend.** Your group lacks **Toggle Extensions**, or the page refuses you because it lacks **Change Settings**. Ask someone in the Admin group.

Next: [Stardust+](stardust.md)
