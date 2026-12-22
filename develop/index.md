---
title: Extending Chyrp
description: 'Build a module, feather or theme for Chyrp: which one to choose, the pages to read in order, and the tools you need.'
checked: 2.19.0
---

# Extending Chyrp

You change what Chyrp does without touching its own files. Everything you add lives in a folder of its own, so the site can be upgraded by replacing Chyrp's files and yours stay as they are.

## Choose what to build

| You want to | Build a | Its folder |
| --- | --- | --- |
| Add a feature: a page, a setting, a list in the admin, something in the sidebar, a change to every post's text | [Module](modules.md) | `modules/your_module/` |
| Add a type of post, with its own fields on the Write page | [Feather](feathers.md) | `feathers/your_feather/` |
| Change how the site looks | Theme | `themes/your_theme/` |

A feather needs a template in the theme to show its posts, so a feather often comes with a template for Stardust+, the theme that comes with Chyrp.

## Read in this order

1. [Triggers](triggers.md): how modules and feathers hook into Chyrp. Everything else builds on this.
2. [Anatomy of a module](module-anatomy.md): two complete modules, with settings, a table, a permission and pages of their own.
3. [Anatomy of a feather](feather-anatomy.md): a complete feather, with fields, filters, help and uploads.
4. [Anatomy of info.yaml](info-yaml.md): every key of the file that describes an extension.
5. [Module guidelines](module-guidelines.md): what to get right before you share a module.
6. [Making an extension translatable](translating.md): texts in other languages.

Look things up in the reference as you go:

- [Trigger list](../reference/trigger-list.md) and [filter list](../reference/filter-list.md): every trigger Chyrp runs, with its arguments.
- [Permissions](../reference/permissions.md): every permission, which groups have it, and how to add your own.
- [Code reference](https://chyrp.net/code/): Chyrp's classes and functions.

## What you need

- A Chyrp 2.19.0 site of your own to try things on, not the live one. It runs on PHP 8.3 or newer, with MySQL, MariaDB, PostgreSQL or SQLite. SQLite needs no database server.
- PHP's errors shown on that site, so you see your mistakes: `display_errors = On` and `error_reporting = E_ALL` in its `php.ini`.
- Chyrp's debug mode on that site, so deprecated functions raise notices and Stardust+ shows the Admin group each page's database queries and load time. Set the environment variable `CHYRP_DEBUG=1` for PHP: `CHYRP_DEBUG=1 php -S localhost:8080` with PHP's built-in server, `SetEnv CHYRP_DEBUG 1` on Apache, or `fastcgi_param CHYRP_DEBUG 1;` on nginx with PHP-FPM.
- A clone of [Chyrp's GitHub repository](https://github.com/chyrp/chyrp) for the tools that aren't in the download:
    - `tools/triggers.php` lists the triggers in the code. See [Making this list yourself](../reference/trigger-list.md#making-this-list-yourself).
    - `tools/gettext.php` collects your texts for translators. See [Making the .pot file](translating.md#making-the-pot-file).
    - `tools/seed.php` fills a site that runs from the clone with posts of every feather, pages, users, comments and tags to test with. Run `php tools/seed.php` in the clone's folder, never on a live site.

## Learn from Chyrp's own

Chyrp's 18 modules and eight feathers are built the same way yours will be. The tables on [Modules](modules.md#modules-that-come-with-chyrp) and [Feathers](feathers.md#feathers-that-come-with-chyrp) say which one shows what.

Next: [Triggers](triggers.md)
