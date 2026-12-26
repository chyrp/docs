---
title: Import and export
description: Import posts into Chyrp from another Chyrp site, WordPress, Ghost, Tumblr, Textpattern or Movable Type, and export your posts, pages and users.
checked: 2.23.0
---

# Import and export

**Manage → Import** brings posts and pages from another blog into Chyrp. **Manage → Export** packs your posts, pages, groups and users into one file, for safekeeping or for another Chyrp site. Both are in Manage's Data group, and both need a group with **Change Settings**.

> [!WARNING]
> Back up your database before you import: see [Back up your site](../upkeep/backups.md). An import adds everything in the file each time it runs, so importing the same file twice gives you every post twice.

## Before you import

- **Turn on the feathers the posts need.** Posts of a disabled feather are imported but don't show. WordPress, Ghost, Textpattern and Movable Type need Text. Tumblr needs Text, Photo, Quote, Link, Video, Audio and Chat. See [Choose a feather](../writing/choose-a-feather.md#turn-on-more-feathers).
- **Turn on the modules for what comes with the posts.** Comments are imported only with the Comment System on, tags only with Tagginator, categories only with Categorize.
- **Check the uploads folder.** Chyrp can copy pictures from the old site into it; see [Pictures from the old site](#pictures-from-the-old-site).

**Manage → Import** lists the sources as rows. Click one to open its form; opening another closes it. After an import, its message, or what went wrong, shows inside that source's row.

![Manage → Import with a row for each source, and the Chyrp row open with a field for the .zip and one for each file in it.](../images/managing/import-and-export/import-chyrp.webp)

## Import from another Chyrp site

You need the .zip file of the other site, made as described in [Export your content](#export-your-content).

1. Go to **Manage → Import** and click **Chyrp**.
2. Choose the .zip under **Export**. Or, instead of the .zip, choose the files from it that you want to bring in, under **Posts**, **Pages**, **Groups** and **Users**.
3. Fill in **Old address of uploaded files** if the posts have pictures; see [Pictures from the old site](#pictures-from-the-old-site).
4. Click **Import from Chyrp**.

Chyrp says how many groups, users, posts and pages came in, such as "Imported 3 groups, 5 users, 37 posts, and 8 pages from Chyrp."

From a .zip, Chyrp reads only the four files that Export makes and skips any the .zip doesn't hold. A .zip that is damaged or encrypted, holds more than 1,000 files, or has one of the four files larger than the server's upload limit is turned away with a message saying so, and so is a separate file larger than the limit.

What Chyrp does with each:

- **Groups** with a name your site already has are left out.
- **Users** with a login your site already has are left out. Their passwords come along, so they log in as before. A user whose e-mail address is already taken is imported without one.
- **Posts** keep their feather, status, dates and pinning. Each goes to the user with the same login, or to you. A post whose address is taken gets a number added to it.
- **Pages** keep their order, their visibility and their parent page. A page whose parent isn't in the file is imported at the top level, and so is every sub-page from an export made before Chyrp 2.23: check the nesting under **Manage → Pages** afterwards.

Import groups and users before posts, in one go as above, so the posts find their authors.

## Import from WordPress

1. In WordPress, go to **Tools → Export**, choose **All content**, and download the export file.
2. In Chyrp, go to **Manage → Import** and click **WordPress**.
3. Choose the file under **WordPress export file**.
4. Fill in **Old address of uploaded files**, usually `https://example.com/wp-content/uploads/`.
5. Click **Import from WordPress**.

Chyrp says "WordPress content successfully imported!".

- Posts with WordPress's Link, Quote, Video and Image formats become link, quote, video and photo posts, if that feather is turned on. A link post needs a link to a web address, a video post an address the Video feather can play, and an Image post a picture that the import copied; see [Pictures from the old site](#pictures-from-the-old-site). Every other post becomes a text post.
- Published posts become **Public**, private and password-protected ones **Private**, and every other kind, such as drafts, **Draft**. Sticky posts are pinned.
- WordPress pages become Chyrp pages, without **Show in pages list?**. Tick it for those you want in the menu; see [Add a page to the menu](../writing/add-a-page-to-the-menu.md).
- Categories, tags and comments come along with their modules on. The category "Uncategorized" is left out.

If Chyrp says "File does not seem to be a valid WordPress export file, or could not be parsed. Please check your PHP error log.", the file isn't a WordPress export, or it was cut off while downloading. Export it again.

## Import from Ghost {since 2.22}

Chyrp reads the JSON file that Ghost exports, from Ghost 0.x to 5.x.

![The Ghost row of Manage → Import, open, with the Ghost export file and Old address fields.](../images/managing/import-and-export/import-ghost.webp)

1. In Ghost, go to the settings, open **Import/Export** and export your content. Ghost downloads a `.json` file.
2. In Chyrp, go to **Manage → Import** and click **Ghost**.
3. Choose the file under **Ghost export file**.
4. Fill in **Old address** with the address of the Ghost site, such as `https://example.com`. Ghost leaves it out of exported posts, and Ghost 1 to 3 link to their images and files as `/content/…`; Chyrp puts the address back so that links and images keep working. Chyrp asks for it when the file needs it.
5. Click **Import from Ghost**.

Chyrp says how many posts and pages came in, such as "Imported 12 posts and 3 pages from Ghost."

- Ghost's posts become text posts, and its pages Chyrp pages, without **Show in pages list?**. Each keeps its title, address, dates and status. Featured posts are pinned.
- Posts for Ghost's members become **Registered Only** posts, or drafts if they were scheduled.
- A post's or page's feature image goes at the top of its text, with its alt text and caption, unless Ghost hid it.
- Tags come along with the Tags module on, without Ghost's internal tags, whose names start with `#`.
- Each author becomes you if the e-mail address is yours, the user with the same e-mail address, or a new user in the default group. New users get a random password; they set their own with **Lost Password?**.
- Pictures aren't copied: they stay on the old site, so keep it online if you want them to show.

## Import from Tumblr

Chyrp reads the posts of a public Tumblr blog from Tumblr itself. You need no file, only the blog's address.

1. Go to **Manage → Import** and click **Tumblr**.
2. Fill in **Tumblr address**, such as `example.tumblr.com`.
3. Click **Import from Tumblr**.

Chyrp says "Tumblr content successfully imported!". A large blog takes a while: Chyrp fetches the posts 50 at a time.

- Text, photo, quote, link, video and chat posts become posts of the same feather. Each is **Public** and keeps its date.
- A photo is copied into your uploads folder. If it can't be, the post becomes a text post with a link to the picture on Tumblr.
- Audio posts, and posts of kinds Chyrp has no feather for, are left out.

If Chyrp says "Content could not be retrieved from the given URL.", the address is wrong or the blog isn't public.

## Import from Textpattern or Movable Type

These two read the other blog's MySQL database directly, so your Chyrp server has to be able to reach it.

1. Go to **Manage → Import** and click **Textpattern** or **Movable Type**.
2. Fill in **Host**, **Database name**, **Username** and **Password** of the other blog's database. **Host** is `localhost` when the database is on the same server.
3. For Textpattern, fill in **Table prefix** if its tables have one.
4. Fill in **Old address of uploaded files** if the posts have pictures.
5. Click **Import from Textpattern** or **Import from Movable Type**.

Textpattern brings its articles and their comments. Movable Type brings entries with their comments and tags, its pages, and its authors. An author with your login, full name, website or e-mail address becomes you, and one whose e-mail address another user of your site has becomes that user. The others become new users in the default group. If another user already has an author's login, the author gets the same login with a number, such as `anna-2`, and the message after the import names them.

If the details are wrong, Chyrp says "Could not connect to the specified TextPattern database." or the same for MovableType: check them and import again.

## Pictures from the old site

**Old address of uploaded files** is the address where the old blog kept its pictures, such as `https://old.example.com/uploads/`. Chyrp copies every picture, sound, video and PDF file that the posts link to under that address into your uploads folder, and changes the links to the copies. Leave it empty to keep linking to the old site.

The old site has to be online, at a public address, while you import. The files of photo, audio and file posts from another Chyrp site aren't copied this way: copy its uploads folder into yours, with the same file names, before you import.

## Export your content

1. Go to **Manage → Export**.
2. Untick anything you don't want: **Posts** and **Pages** under **Content**, **Users** and **Groups** under **People**. **Your download**, on the right, lists the files you'll get.
3. To export only some of them, click **Only some posts**, or the same under the others, and type a filter. It works like the search in **Manage → Posts**: `author:mara` exports Mara's posts, `status:public` only public ones. See [Manage posts](posts.md#search-with-keywords).
4. Click **Download .zip**.

![Manage → Export with Posts, Pages, Users and Groups ticked, and Your download listing their files above Download .zip.](../images/managing/import-and-export/export-form.webp)

With nothing ticked, Chyrp says "Choose at least one thing to export." Modules that export something of their own add it under **From your modules**.

Your browser downloads a zip file named after your site and the date, such as `PortElleryNotes_Export_2026-12-01.zip`. It holds:

| File | What's in it |
| --- | --- |
| `posts.atom` | Every post, with its feather's fields, tags and, with the Comment System on, its comments. |
| `pages.atom` | Every page, with its order and parent. |
| `groups.yaml` | The groups and their permissions, in alphabetical order, so two exports of the same groups give the same file. |
| `users.yaml` | The users, with their hashed passwords. |

> [!WARNING]
> `users.yaml` holds every user's e-mail address and hashed password. Keep the file as safe as a backup of your database.

The export doesn't hold your uploads, your settings, or the categories themselves: each post keeps only the number of its category. It isn't a full backup; for that, see [Back up your site](../upkeep/backups.md).

## What goes wrong

**Imported posts don't show.** Their feather is off. Enable it under **Extend → Feathers**.

**"Missing Feather"** The importer needs feathers that are off; the message names them. Enable them and import again.

**The import stops with a blank page or an error after a while.** The server's time or memory limit ran out on a large file. Ask your host to raise PHP's `max_execution_time` and `memory_limit`, delete what was imported, and import again.

**"Chyrp Posts export file is invalid."** The file isn't a Chyrp export, or it was changed. Choose the .zip or the file from it as it came.

**"Choose at least one file to import."** No file was chosen under **Chyrp**. Choose the .zip or at least one of the files.

**"Choose the .zip file or the separate files, not both."** Choose only the .zip, or only the separate files.

**"This file is not a Ghost export."** Choose the `.json` file from Ghost's **Import/Export** settings, not a theme or a members file.

Next: [General settings](../settings/general.md)
