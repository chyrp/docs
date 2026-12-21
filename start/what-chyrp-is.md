---
title: What Chyrp is
description: Learn what posts, pages, feathers, modules and themes are, and what a new Chyrp site starts with.
checked: 2.17.0
---

# What Chyrp is

Chyrp is a lightweight blogging engine. It runs on PHP with MySQL, MariaDB, PostgreSQL or SQLite, and it is free software under the MIT license. You install it on your own web space and run your blog, a group blog or a site of pages from your browser.

![The front page of a Chyrp site with the Stardust+ theme: posts on the left, pages, tags and archives on the right.](../images/start/what-chyrp-is/what-site-home.webp)

## Posts and pages

A **post** is an entry on your blog. Posts appear newest first on the front page, in the archive and in your site's feed. Each post has a status, such as public, draft, private or scheduled, and an author.

A **page** stands on its own, such as "About" or "Contact us". Pages don't appear in the list of posts or in the feed. They can have parent pages, and they can appear in your site's list of pages.

## Feathers: kinds of posts

Every post is made with a **feather**. A feather decides which fields the Write form has and how the theme shows the post. Chyrp comes with eight:

| Feather | For |
|---|---|
| Text | Writing with an optional title. |
| Photo | A picture, with a title and a caption. |
| Quote | A quotation and its source. |
| Link | A link to another site, with a name and a description. |
| Video | A video, with a caption. |
| Audio | A sound file with a description. |
| Chat | A conversation, one line per speaker. |
| File | A file for visitors to download, with a caption. |

A new site has only Text turned on. You turn on the others under **Extend → Feathers**, and each one gets its own tab on the Write page.

![The Write tab with a tab for each feather that is turned on, and one for pages.](../images/start/what-chyrp-is/what-write-feathers.webp)

## Modules: extra features

A **module** adds a feature: comments, tags, categories, Markdown, a sitemap, likes and more. Chyrp comes with 18 modules, and a new site has none of them turned on, so you choose exactly the parts your site uses. You turn them on under **Extend → Modules**. See [Add features with modules and feathers](../appearance/modules-and-feathers.md) and the [Modules](../modules/index.md) overview.

## Themes: how the site looks

A **theme** decides how your site looks to visitors. Chyrp comes with Stardust+, which works on phones and has a light and a dark mode. Other themes go into the `themes/` folder and are chosen under **Extend → Themes**. See [Change the theme](../appearance/change-the-theme.md).

The admin area has its own look, which follows your system's light or dark mode.

## People and groups

Everyone who logs in has an account, and every account belongs to a **group**. The group decides what its members may do: view the site, write posts, edit other people's posts, change settings. A new site has five groups: Admin, Member, Friend, Banned and Guest. Visitors who aren't logged in count as guests. See [Groups and permissions](../people/groups.md).

## Try it

The [Chyrp demo](https://demo.chyrp.net/) runs a whole Chyrp site in your browser. You can write, change settings and turn modules on and off without installing anything.

When you're ready, check the [Requirements](requirements.md) and [Install Chyrp](install.md).

Next: [Requirements](requirements.md)
