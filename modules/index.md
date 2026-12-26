---
title: Modules
description: All 17 modules that come with Chyrp, what each one adds, and how to turn modules on and off and keep or delete their data.
checked: 2.22.0
---

# Modules

A module adds a feature to your site: comments, tags, a sitemap, Markdown. Chyrp comes with 17 of them, and a new site has none turned on. Turn on the ones you want and leave the rest off.

## The modules that come with Chyrp

The names are as they appear on **Extend → Modules**.

| Module | What it does | Where you set it up |
| --- | --- | --- |
| [Comment System](comments.md) | Lets readers comment on posts, with moderation and spam filtering | **Settings → Comments**, **Manage → Comments** |
| [Tagginator](tags.md) | Adds tags to posts, with a page for each tag | **Manage → Tags** |
| [Categorize](categorize.md) | Puts each post in one category | **Manage → Categories** |
| [Markdown](markdown.md) | Lets you write posts, pages and comments in Markdown | Nothing to set |
| [Attachments](attachments.md) | Keeps the files that other modules attach to posts and pages | **Settings → Attachments**, **Manage → Attachments** |
| [Sitemap](sitemap.md) | Lists your posts and pages for search engines at `/sitemap.xml` | Nothing to set |
| [Theme Editor](theme-editor.md) | Edits your theme's files in the browser | **Extend → Theme Editor** |
| [reCAPTCHA](recaptcha.md) | Keeps bots from registering, with Google reCAPTCHA v3 | **Settings → reCAPTCHA** |
| Aggregator | Turns posts from other sites' feeds into posts on yours | **Settings → Aggregation**, **Manage → Aggregates** |
| Cacher | Keeps finished pages, so the server builds each one less often | **Settings → Cache** |
| EmailBlog | Posts the e-mails you send to a mailbox. Needs PHP's IMAP extension | **Settings → EmailBlog** |
| Likes | Lets readers like posts | **Settings → Like** |
| Paging | Splits a long post into pages where you put `<!--page-->` | Nothing to set |
| Read More | Shows only the start of a post in lists, up to `<!--more-->` | Nothing to set |
| SmartyPants | Turns straight quotes, dashes and three dots into typographic ones | Nothing to set |
| Submission | Lets visitors send you a text post at `/submit/`, which waits as a draft | **Manage → Users → Groups**: the **Submit Articles** permission |
| Textilize | Lets you write in Textile instead of Markdown | Nothing to set |

## Turn a module on

1. Go to **Extend → Modules**.
2. Find the module under **Disabled**. Click the details icon (ⓘ) at the end of its row to read what it does.
3. Click **Enable**.

![Extend → Modules, with the enabled modules on the left and the disabled ones on the right.](../images/modules/index/modules-extend-page.webp)

You need the **Toggle Extensions** permission to see this page; the Admin group has it. On a computer you can also drag a module from **Disabled** to **Enabled**.

Some modules show a message when you turn them on, such as "Please remember to update the permission settings for each group." That means the module added permissions. Chyrp gives them to the groups that may both turn extensions on and edit groups, which is the Admin group on a new site. Every other group gets them only when you tick them: see [Groups and permissions](../people/groups.md).

## Modules that don't work together

Some modules do the same job in different ways and must not be on at the same time:

- **Textilize** conflicts with **Markdown** and with **SmartyPants**.

On **Extend → Modules**, a red line joins modules that conflict, as in the picture above, and a line joins a module to the modules it needs. In a narrow window, where the two lists are one above the other, the lines aren't drawn.

Chyrp doesn't stop you from turning both on, but each text is then marked up twice. Turn one of them off.

## Turn a module off

1. Go to **Extend → Modules**.
2. Click **Disable** next to the module.

Five modules keep data of their own: Comment System, Tagginator, Categorize, Attachments and Likes. For these, Chyrp asks what to do with it first:

![The question Chyrp asks before it turns off the Comment System, with its three buttons.](../images/modules/index/modules-disable-confirm.webp)

- **Disable and Keep Data** turns the module off and leaves its data where it is. Turn the module on again and the data is back.
- **Disable and Delete Data** turns it off and deletes its data for good: all comments, all tags, all categories, all attachments and their files, or all likes.
- **Cancel** leaves the module on.

> [!WARNING]
> **Disable and Delete Data** can't be undone. [Back up your site](../upkeep/backups.md) first if there's any chance you want the data again.

Some modules also lose their settings and the permissions they added when you turn them off, whichever button you choose: Comment System, Categorize, Attachments, Aggregator, Cacher, EmailBlog, reCAPTCHA and Submission. Turn one on again and it starts with its default settings, and only the Admin group has its permissions. Aggregator forgets its feeds, EmailBlog its mailbox and reCAPTCHA its keys. Write down your settings, and which groups had which permissions, before you turn off a module you mean to use again.

## Modules from elsewhere

A module made by someone else goes into its own folder in `modules/`, such as `modules/guestbook/`. Upload the folder, then turn the module on under **Extend → Modules**. **Get More Modules ›** at the bottom of that page leads to the modules others have shared on chyrp.net.

If a module breaks your site so that the admin won't open, see [A theme or module broke the site](../troubleshooting/broken-extension.md).

More modules from the makers of Chyrp are in the [Shop](https://chyrp.net/shop/).
