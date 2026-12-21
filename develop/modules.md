---
title: How modules work
description: What a Chyrp module is, how Chyrp loads, enables and disables one, and which of the modules that come with Chyrp to learn from.
checked: 2.17.0
---

# How modules work

A module adds a feature to Chyrp: comments, tags, a new page, a setting, another way to write posts. Modules work through [triggers](triggers.md), so they don't change Chyrp's own files.

To turn a module on or off on your site, see [Add features with modules and feathers](../appearance/modules-and-feathers.md). This page is for people who write modules.

## What a module is

A module is a folder in `modules/` with at least two files:

```text
modules/reading_list/info.yaml
modules/reading_list/reading_list.php
```

The PHP file has the same name as the folder and holds a class named after it in camel case, `ReadingList`, that extends `Modules`. [`info.yaml`](info-yaml.md) gives its name, version and author for the Extend pages.

On every request, Chyrp loads the enabled modules in the order they were enabled, makes one object of each class, and then calls `__init()` on each. From then on, every public method whose name is a trigger runs when Chyrp calls that trigger.

## Modules that come with Chyrp

Chyrp 2.17.0 comes with 18 modules. None of them is enabled on a new site. Their code is in [modules/](https://github.com/chyrp/chyrp/tree/v2.17.0/modules) and shows most of what a module can do.

| Module | Folder | What it does | Worth reading for |
| --- | --- | --- | --- |
| Aggregator | `aggregator` | Imports RSS 2.0 and Atom feeds as posts. | Fetching addresses with `get_public_remote()`, an array in the settings |
| Attachments | `attachments` | Lets other modules attach uploaded files to their content. | A table, a model, uploads, a permission |
| Cacher | `cacher` | Caches pages, so that the server has less to do. | Clearing a cache from triggers |
| Categorize | `categorize` | Adds categories to posts. | A route, a permission, a field under More Options |
| Comment System | `comments` | Adds comments to posts. | A large module: a model, admin pages, feeds, `upgrades.php` |
| EmailBlog | `emailblog` | Posts messages that you send to an e-mail account. Needs PHP's IMAP extension. | Work that runs every few minutes, from `runtime` |
| Likes | `likes` | Lets visitors like posts. | A script and AJAX actions |
| Markdown | `markdown` | Lets you write posts, pages and comments in Markdown. | A text filter with a priority |
| Paging | `paging` | Splits a post into several pages at `<!--page-->`. | Changing posts as they are loaded |
| Read More | `read_more` | Cuts a post off at `<!--more-->` in lists of posts. | A filter for templates |
| reCAPTCHA | `recaptcha` | Protects registration with Google reCAPTCHA v3. | A settings page, a field in a theme's form |
| Sitemap | `sitemap` | Serves a sitemap for search engines at `/sitemap.xml`. | A page of its own, with no settings |
| SmartyPants | `smartypants` | Turns straight quotes, dashes and dots into typographic ones. | A text filter |
| Submission | `submission` | Lets visitors submit posts. | A route, a form on the site, a permission |
| Tagginator | `tags` | Adds tags to posts. | Post attributes, a route, admin pages |
| Textilize | `textilize` | Lets you write posts, pages and comments in Textile. | A text filter |
| Theme Editor | `theme_editor` | Edits your theme's files in the admin area. | An admin page with its own script |
| Wordpress Post Types Importer | `wordpresstypeimport` | Imports WordPress links, quotes, videos and images with the matching feather. | Responding to the importer's triggers |

Textilize lists Markdown and SmartyPants under `conflicts` in its `info.yaml`, and they list it, so the Modules page joins them with a red line.

## Enabling a module

When someone enables a module, with **Enable** or by dragging it to **Enabled**, Chyrp:

1. Loads the module's PHP file and checks that its class extends `Modules`.
2. Runs `__install()`, if the class has one. Create tables, settings, permissions and routes there.
3. Adds the folder name to the `enabled_modules` setting.
4. Shows the messages in `notifications` from `info.yaml`. If `uploader` is `true` and the uploads folder is missing or can't be written to, it adds a message about that.

A module whose `depends` names a module that isn't enabled has no **Enable** button and can't be dragged, and its description lists what's missing.

## Disabling a module

When someone disables a module, Chyrp runs `__uninstall($confirm)`, if the class has one, and takes the folder name out of `enabled_modules`.

If `info.yaml` has a `confirm` question, people answer it first, and `$confirm` is `true` only if they choose to delete the data. Without the question, `$confirm` is always `false`. [Enabling and disabling](module-anatomy.md#enabling-and-disabling) shows both ways to answer.

The module's files stay where they are. A module that was disabled without deleting its data has to work when it's enabled again.

## Writing a module

[Anatomy of a module](module-anatomy.md) goes through two complete modules, and the [Module guidelines](module-guidelines.md) cover what a good one does. [Sitemap](https://github.com/chyrp/chyrp/blob/v2.17.0/modules/sitemap/sitemap.php) and [Attachments](https://github.com/chyrp/chyrp/blob/v2.17.0/modules/attachments/attachments.php) are good ones to read first.
