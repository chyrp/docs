---
title: Theme Editor module
description: Edit a Chyrp theme's Twig templates, CSS, JavaScript and info.yaml in the browser, without FTP.
checked: 2.19.0
---

# Theme Editor module

The Theme Editor module lets you change the files of the theme your site uses without an FTP program: its Twig templates, its CSS, its JavaScript and its `info.yaml`. You see the change on your site as soon as you save.

## Turn it on

Go to **Extend → Modules** and click **Enable** next to **Theme Editor**. It adds **Extend → Theme Editor**, which only groups with **Change Settings** may use.

## Edit a file

1. Go to **Extend → Theme Editor**.
2. Under **Theme Files**, click a folder to open it, then click the file.
3. Change the file in the editor on the right.
4. Click **Update**.

![The Theme Editor, with the theme's files on the left and the open file on the right.](../images/modules/theme-editor/theme-editor-page.webp)

Chyrp says "File Updated" and keeps the file open. Reload your site in another tab to see the change.

The editor opens `info.yaml` first. It shows the files Chyrp can edit safely: those ending in `.css`, `.js`, `.php`, `.pot`, `.twig` and `.yaml`, saved as UTF-8. Pictures and other files aren't listed.

## Edit a copy, not Stardust+ itself

Stardust+ comes with Chyrp, and every upgrade puts its files back as they were. Your changes to it are lost at the next upgrade. To keep them, make a copy of the theme under another name, apply the copy, and edit that. [Change the theme's colors](../appearance/theme-colors.md) shows how to make the copy.

> [!WARNING]
> A mistake in a template can stop your site from showing. Copy the file's text somewhere before you change it. If the site breaks, paste the old text back in the Theme Editor: the admin keeps working, because it uses its own theme. If you can't get back in, see [A theme or module broke the site](../troubleshooting/broken-extension.md).

## If something goes wrong

- **"The file couldn't be saved."** The web server can't write to the theme's files. Give it write access to the theme's folder, or upload the changed file by FTP. See [Chyrp can't write its files](../troubleshooting/cant-write-files.md).
- **"This file can't be edited here, because it isn't saved as UTF-8."** Edit that file on your computer and upload it.
- **"Another theme has been enabled since you opened this file, so it wasn't saved."** Someone changed the theme under **Extend → Themes** while you were editing. Open the file again from the new theme's list.

Next: [reCAPTCHA](recaptcha.md)
