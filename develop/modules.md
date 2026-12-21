---
title: Modules
description: What a module is, the modules that come with Chyrp, and where to start making one.
checked: 2.11.1
---

# Modules

A module adds a feature to Chyrp: comments, tags, a new page, a setting, another way to write posts. Modules work through [triggers](triggers.md), so they don't change Chyrp's own files.

## Modules that come with Chyrp

Chyrp comes with 18 modules. None of them are enabled on a new site.

| Module | Folder | What it does |
| --- | --- | --- |
| Aggregator | `aggregator` | Imports RSS 2.0 and Atom feeds as posts. |
| Attachments | `attachments` | Lets other modules attach uploaded files to their content. |
| Cacher | `cacher` | Caches pages, so that the server has less to do. |
| Categorize | `categorize` | Adds categories to posts. |
| Comment System | `comments` | Adds comments to posts. |
| EmailBlog | `emailblog` | Posts messages that you send to an e-mail account. Needs PHP's IMAP extension. |
| Likes | `likes` | Lets visitors like posts. |
| Markdown | `markdown` | Lets you write posts, pages and comments in Markdown. |
| Paging | `paging` | Splits a post into several pages at `<!--page-->`. |
| Read More | `read_more` | Cuts a post off at `<!--more-->` in lists of posts. |
| reCAPTCHA | `recaptcha` | Protects registration with Google reCAPTCHA v3. |
| Sitemap | `sitemap` | Serves a sitemap for search engines at `/sitemap.xml`. |
| SmartyPants | `smartypants` | Turns straight quotes, dashes and dots into typographic ones. |
| Submission | `submission` | Lets visitors submit posts. |
| Tagginator | `tags` | Adds tags to posts. |
| Textilize | `textilize` | Lets you write posts, pages and comments in Textile. |
| Theme Editor | `theme_editor` | Edits your theme's files in the admin area. |
| Wordpress Post Types Importer | `wordpresstypeimport` | Imports WordPress links, quotes, videos and images with the matching feather. |

Textilize conflicts with Markdown and with SmartyPants, so don't enable it together with either of them.

Some modules let other people add content to your site:

- **Comment System** holds trackbacks and pingbacks until you approve them in Manage Comments. To show them straight away, turn off "Hold trackbacks and pingbacks for approval" in the comment settings. If guests may not comment, they're refused.
- **EmailBlog** saves posts sent by e-mail as drafts. To publish them straight away, turn off "Save posts sent by email as drafts" in its settings.
- **Submission**: Chyrp treats all guests as one visitor, so don't give the guest group View, Edit or Delete Own Drafts. Any guest could then see, change or delete what other guests submitted.

## Installing a module

1. Upload the module's folder to `modules/`.
2. Go to Extend, then Modules, and drag it from Disabled to Enabled. On a phone, open its description and press Enable.
3. Read the messages that appear. Some modules ask you to change something first.
4. If the module adds permissions, go to Manage, then Groups, and choose which groups get them.

A module may add its own page under Settings or Manage.

On the Modules page, a red line joins modules that conflict with each other. A module that needs another one can't be enabled there until that one is.

## Disabling a module

Drag it back to Disabled. Many modules remove their settings when you do. If a module asks whether to delete its data, choosing Cancel keeps the data, and the module is still disabled.

## Writing a module

[Anatomy of a Module](module-anatomy.md) goes through complete modules, and the [Module Guidelines](module-guidelines.md) cover what a good one does. The code of the modules above is in [modules/](https://github.com/chyrp/chyrp/tree/main/modules); [Sitemap](https://github.com/chyrp/chyrp/blob/main/modules/sitemap/sitemap.php) and [Attachments](https://github.com/chyrp/chyrp/blob/main/modules/attachments/attachments.php) are good ones to start with.
