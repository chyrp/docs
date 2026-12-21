---
title: A theme or module broke the site
description: Switch off a module, feather or theme that breaks your site, even when the admin doesn't load.
checked: 2.17.0
---

# A theme or module broke the site

Modules and feathers run on every page, the admin included. When one of them has an error, the whole site can stop: a blank page, a "500", or a PHP error that names a file under `modules/` or `feathers/`. A broken theme stops only the public site; the admin uses its own theme and keeps working.

To find which one broke, read the error, as [A blank page or "500"](blank-page.md#find-the-error-message) shows. The folder in the path names the extension, for example `modules/markdown/markdown.php` for the Markdown module.

## Switch off a module or feather without the admin

Your enabled modules and feathers are listed in Chyrp's settings file. Remove the broken one from the list.

1. Open `includes/config.yaml.php` in a text editor, on the server or in a copy you download with your FTP program or file manager.
2. Find `enabled_modules:` or `enabled_feathers:`. Each enabled extension is a line under it, named after its folder:

    ```yaml
    enabled_modules:
      - markdown
      - tags
      - comments
    enabled_feathers:
      - text
      - photo
    ```

3. Delete the line of the broken one, for example the `- markdown` line.
4. If you deleted the last line of a list, write `[]` after its name instead: `enabled_modules: []`.
5. Save the file, or upload it back.
6. Load your site. It works again without the extension.

> [!TIP]
> If you can't edit the settings file, rename the extension's folder instead, for example `modules/markdown` to `modules/markdown.off`. Chyrp skips enabled extensions whose folder is missing. Rename it back once it's fixed, and it's on again.

Switching off this way keeps the extension's data: its database tables and settings stay as they are. The posts of a switched-off feather are hidden, and show again when you turn it back on.

## Turn it back on

1. Replace the extension's folder with a version that works: a newer release from its author, or the folder from the Chyrp release you run, for a module or feather that comes with Chyrp.
2. In the admin, go to **Extend → Modules** or **Extend → Feathers**.
3. Click **Enable** next to it.

See [Add features with modules and feathers](../appearance/modules-and-feathers.md).

## Two modules that clash

Some modules do the same work in different ways and can't run together: Textilize conflicts with Markdown and with SmartyPants. The Modules page joins such pairs with a red line, but lets you enable both. If your posts look wrong after you enabled one of them, disable the other on **Extend → Modules**, or remove it from `enabled_modules:`. See [Modules](../modules/index.md).

## A theme is broken or missing

The public site shows Chyrp's error page instead of your theme:

- **Template Missing** with `Couldn't load template: themes/<name>/pages/index.twig`: the theme's folder or one of its files is gone.
- **Error** with a message such as `unexpected token in layouts/default.twig on line 111`: a template has a mistake, often after an edit in the Theme Editor.

The admin still works. Switch back to the theme that comes with Chyrp:

1. Go to **Extend → Themes**.
2. Click **Select** under **Stardust+**.

Without the admin, set the theme in `includes/config.yaml.php`: change the `theme:` line to `theme: stardust` and save the file.

Then fix the theme you had:

- **After an edit in the Theme Editor:** go to the line the error names and undo the change, or put back the file from a [backup](../upkeep/backups.md) or the theme's own release. Stardust+'s files are in every Chyrp release, under `themes/stardust/`.
- **A theme from someone else:** get its newest version, or ask its author with the error message.

> [!TIP]
> To try a theme without risk, use **Preview** on **Extend → Themes**. Only you see the theme while you preview it, and pressing **Preview** again stops it.

Next: [Troubleshooting](index.md)
