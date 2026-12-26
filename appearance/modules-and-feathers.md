---
title: Add features with modules and feathers
description: Enable and disable Chyrp modules and feathers, keep or delete their data, avoid modules that conflict, and add ones from elsewhere.
checked: 2.22.0
---

# Add features with modules and feathers

Chyrp does a few things out of the box and leaves the rest to what you switch on:

- **Feathers** are kinds of posts: Text, Photo, Quote, Link, Video, Audio, Chat and File. Each enabled feather gets a tab on the Write page. A new site has only Text.
- **Modules** add features: comments, tags, categories, Markdown, likes, a sitemap and more. A new site has none enabled.

Both come with Chyrp and wait under **Extend**. Your group needs **Toggle Extensions** to see them. [Feathers](../feathers/index.md) and [Modules](../modules/index.md) describe each one.

## Enable a module

1. Go to **Extend → Modules**.
2. Find the module under **Disabled**. Click the **ⓘ** next to it to read what it does.
3. Click **Enable**.

![Extend → Modules, with the enabled modules on the left and the disabled ones on the right.](../images/appearance/modules-and-feathers/modules.webp)

Chyrp says "… module enabled." and moves it to **Enabled**. On a wide screen you can also drag a module from one side to the other.

Read the messages that come with it. Comment System, Likes, Categorize and Submission remind you to "update the permission settings for each group": their new permissions go only to the Admin group at first. Tick them for the other groups under **Manage → Users → Groups**, or readers can't comment or like. See [Groups and permissions](../people/groups.md#when-you-enable-a-module).

Modules that save uploaded files, such as Attachments, warn you if the uploads folder is missing or can't be written to.

Many modules add a page of settings under **Settings**, such as **Settings → Comments**, or a page under **Manage**, such as **Manage → Comments**.

## Enable a feather

1. Go to **Extend → Feathers**.
2. Click **Enable** next to the feather.

The Write page gets a tab for it. Photo, Audio and File upload files, so they need a folder Chyrp can write to; Chyrp warns if it can't. See [Choose a feather](../writing/choose-a-feather.md).

## Disable a module or feather

1. Go to **Extend → Modules** or **Extend → Feathers**.
2. Click **Disable** next to it.

Modules that keep things in the database ask first what happens to them, on a page of their own.

![Disabling the Comment System: keep the comments, or delete them.](../images/appearance/modules-and-feathers/module-disable-question.webp)

- **Disable and Keep Data** turns the module off and leaves its data where it is. Enable it again later and everything is back.
- **Disable and Delete Data** turns it off and deletes its data for good.
- **Cancel** leaves it on.

If you drag a module to **Disabled** instead, your browser asks the same question: **OK** deletes the data, **Cancel** keeps it.

| Module | What "Delete Data" deletes |
| --- | --- |
| Comment System | Every comment, trackback and pingback |
| Tagginator | All tags, from every post |
| Categorize | All categories, and each post's category |
| Likes | All likes |
| Attachments | All attachments, with their files |

Disabling a module also takes its permissions from every group, whichever you choose; only Likes keeps them when you keep its data. Comment System, Attachments, Aggregator and reCAPTCHA also forget their settings. When you enable a module again, tick its permissions again for groups other than Admin, and check its settings.

> [!WARNING]
> **Disable and Delete Data** can't be undone. Back up your site first if you might want the data again. See [Back up your site](../upkeep/backups.md).

### What happens to posts when you disable a feather

Disabling a feather hides its posts everywhere, on your site and in the admin, and removes its tab from the Write page. Nothing is deleted: enable the feather again and the posts are back.

## Modules that conflict

Some modules do the same job in different ways and don't work together:

- **Markdown** and **Textilize** both turn what you write into HTML, each with its own syntax.
- **SmartyPants** and **Textilize** both turn straight quotes into curly ones.

On **Extend → Modules**, a red line joins the two modules of a pair, as between Textilize and Markdown and SmartyPants in the picture above. Chyrp doesn't stop you from enabling both of a pair. Disable one before you enable the other.

## Add a module or feather from elsewhere

**Get More Modules ›** at the bottom of **Extend → Modules** leads to the modules others share on chyrp.net, and **Get More Feathers ›** on **Extend → Feathers** to the feathers.

1. Download the module or feather and unzip it. You get a folder, such as `gallery`.
2. Upload the folder into the `modules` folder of your site, or into `feathers` for a feather, by FTP or your host's file manager.
3. Go to **Extend → Modules** or **Extend → Feathers**. It is listed under **Disabled**.
4. Click **Enable**.

A module is listed only if its folder has a `.php` file with the folder's name and an `info.yaml`, such as `gallery/gallery.php`. If it doesn't show, the folder is probably one level too deep. A module that needs another one says which under the **ⓘ**, and has no **Enable** button until that one is enabled.

To remove one for good, disable it, then delete its folder from the server.

Before you upgrade Chyrp, disable the modules and feathers that didn't come with it, and enable them again afterwards. See [Upgrade Chyrp](../upkeep/upgrade.md).

## What goes wrong

**Readers can't comment after you enabled Comments.** Tick **Add Comments** for the Guest and Member groups under **Manage → Users → Groups**.

**Your site shows an error after you enabled a module.** Disable it again under **Extend → Modules**. If the admin doesn't open either, see [A theme or module broke the site](../troubleshooting/broken-extension.md).

**Posts are missing after you disabled a feather.** They are hidden, not deleted. Enable the feather again.

**There is no Extend tab.** Your group lacks **Toggle Extensions**.

Next: [Feathers](../feathers/index.md)
