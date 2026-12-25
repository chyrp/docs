---
title: Import and export
description: Import posts into Chyrp from another Chyrp site, WordPress, TextPattern or MovableType, and export your posts, pages and users.
checked: 2.19.0
---

# Import and export

**Manage → Import** brings posts and pages from another blog into Chyrp. **Manage → Export** packs your posts, pages, groups and users into one file, for safekeeping or for another Chyrp site. Both need a group with **Change Settings**.

> [!WARNING]
> Back up your database before you import: see [Back up your site](../upkeep/backups.md). An import adds everything in the file each time it runs, so importing the same file twice gives you every post twice.

## Before you import

- **Turn on the feathers the posts need.** Posts of a disabled feather are imported but don't show. WordPress, TextPattern and MovableType need Text. See [Choose a feather](../writing/choose-a-feather.md#turn-on-more-feathers).
- **Turn on the modules for what comes with the posts.** Comments are imported only with the Comment System on, tags only with Tagginator, categories only with Categorize.
- **Check the uploads folder.** Chyrp can copy pictures from the old site into it; see [Pictures from the old site](#pictures-from-the-old-site).

## Import from another Chyrp site

You need the export file of the other site, made as described in [Export your content](#export-your-content). Unzip it first.

1. Go to **Manage → Import**.
2. Under **Chyrp**, choose the files you want to bring in:
    - **Posts .atom File**: `posts.atom`
    - **Pages .atom File**: `pages.atom`
    - **Groups .yaml File**: `groups.yaml`
    - **Users .yaml File**: `users.yaml`
3. Fill in **What URL is used for embedded media?** if the posts have pictures; see below.
4. Click **Import**.

Chyrp says "Chyrp content successfully imported!".

![The Chyrp part of Manage → Import, with a field for each file of an export.](../images/managing/import-and-export/import-chyrp.webp)

What Chyrp does with each:

- **Groups** with a name your site already has are left out.
- **Users** with a login your site already has are left out. Their passwords come along, so they log in as before. A user whose e-mail address is already taken is imported without one.
- **Posts** keep their feather, status, dates and pinning. Each goes to the user with the same login, or to you. A post whose address is taken gets a number added to it.
- **Pages** keep their order and visibility. Their parents are found by their number on the old site, so check the nesting under **Manage → Pages** afterwards.

Import groups and users before posts, in one go as above, so the posts find their authors.

## Import from WordPress

1. In WordPress, go to **Tools → Export**, choose **All content**, and download the export file.
2. In Chyrp, go to **Manage → Import**.
3. Under **WordPress**, choose the file under **eXtended .XML File**.
4. Fill in **What URL is used for embedded media?**, usually `https://example.com/wp-content/uploads/`.
5. Click **Import**.

Chyrp says "WordPress content successfully imported!".

- Posts with WordPress's Link, Quote, Video and Image formats become link, quote, video and photo posts, if that feather is turned on. A link post needs a link to a web address, a video post an address the Video feather can play, and an Image post a picture that the import copied; see [Pictures from the old site](#pictures-from-the-old-site). Every other post becomes a text post.
- Published posts become **Public**, private and password-protected ones **Private**, and every other kind, such as drafts, **Draft**. Sticky posts are pinned.
- WordPress pages become Chyrp pages, without **Show in pages list?**. Tick it for those you want in the menu; see [Add a page to the menu](../writing/add-a-page-to-the-menu.md).
- Categories, tags and comments come along with their modules on. The category "Uncategorized" is left out.

If Chyrp says "File does not seem to be a valid WordPress export file, or could not be parsed. Please check your PHP error log.", the file isn't a WordPress export, or it was cut off while downloading. Export it again.

## Tumblr

In 2.19.0, the **Tumblr** part of **Manage → Import** can't read Tumblr's posts as Tumblr sends them today and makes empty posts that don't show, so don't use it.

## Import from TextPattern or MovableType

These two read the other blog's MySQL database directly, so your Chyrp server has to be able to reach it.

1. Under **TextPattern** or **MovableType**, fill in **Host**, **Username**, **Password** and **Database** of the other blog's database. **Host** is `localhost` when the database is on the same server.
2. For TextPattern, fill in **Table Prefix** if its tables have one.
3. Fill in **What URL is used for embedded media?** if the posts have pictures.
4. Click **Import**.

TextPattern brings its articles and their comments. MovableType brings entries with their comments and tags, its pages, and its authors, who become users of your site in the default group unless one has your login or an e-mail address your site already has.

If the details are wrong, Chyrp says "Could not connect to the specified TextPattern database." or the same for MovableType: check them and click **Import** again.

## Pictures from the old site

**What URL is used for embedded media?** is the address where the old blog kept its pictures, such as `https://old.example.com/uploads/`. Chyrp copies every picture, sound, video and PDF file that the posts link to under that address into your uploads folder, and changes the links to the copies. Leave it empty to keep linking to the old site.

The old site has to be online, at a public address, while you import. The files of photo, audio and file posts from another Chyrp site aren't copied this way: copy its uploads folder into yours, with the same file names, before you import.

## Export your content

1. Go to **Manage → Export**.
2. Under **What would you like to export?**, untick anything you don't want: **Posts**, **Pages**, **Groups**, **Users**.
3. To export only some of them, type a search into the **filter:** box next to it. It works like the search in **Manage → Posts**: `author:mara` exports Mara's posts, `status:public` only public ones. See [Manage posts](posts.md#search-with-keywords).
4. Click **Export**.

![Manage → Export with Posts, Pages, Groups and Users ticked.](../images/managing/import-and-export/export-form.webp)

Your browser downloads a zip file named after your site and the date, such as `PortElleryNotes_Export_2026-12-01.zip`. It holds:

| File | What's in it |
| --- | --- |
| `posts.atom` | Every post, with its feather's fields, tags and, with the Comment System on, its comments. |
| `pages.atom` | Every page, with its order and parent. |
| `groups.yaml` | The groups and their permissions. |
| `users.yaml` | The users, with their hashed passwords. |

> [!WARNING]
> `users.yaml` holds every user's e-mail address and hashed password. Keep the file as safe as a backup of your database.

The export doesn't hold your uploads, your settings, or the categories themselves: each post keeps only the number of its category. It isn't a full backup; for that, see [Back up your site](../upkeep/backups.md).

## What goes wrong

**Imported posts don't show.** Their feather is off. Enable it under **Extend → Feathers**.

**"Missing Feather"** The importer needs feathers that are off; the message names them. Enable them and import again.

**The import stops with a blank page or an error after a while.** The server's time or memory limit ran out on a large file. Ask your host to raise PHP's `max_execution_time` and `memory_limit`, delete what was imported, and import again.

**"Chyrp Posts export file is invalid."** The file isn't a Chyrp export, or it was changed. Choose the file from the zip as it came.

Next: [General settings](../settings/general.md)
