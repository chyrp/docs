---
title: Feathers
description: What each of Chyrp's eight feathers, or post types, is for, from text and photo to chat and file, and how to turn them on and off.
checked: 2.17.0
---

# Feathers

A feather is a kind of post. Each feather gives the Write page its own fields: a Photo post has a picture and a caption, a Quote post has a quote and its source. The theme decides how each kind of post looks on your site.

## The eight feathers

Chyrp comes with eight feathers. A new site has only **Text** turned on.

| Feather | What you post | Fields on the Write page |
| --- | --- | --- |
| [Text](text.md) | An article, a note, anything written | **Title** (optional), **Body** |
| [Photo](photo.md) | A picture with a caption | **Title** (optional), **Photo**, **Caption** (optional) |
| [Quote](quote.md) | Something someone said or wrote | **Quote**, **Source** (optional) |
| [Link feather](link.md) | A link to another site, with your note on it | **Title** (optional), **URL**, **Description** (optional) |
| [Video](video.md) | A video, by its address or its embed code | **Title** (optional), **Video**, **Caption** (optional) |
| [Audio](audio.md) | A sound file with a player | **Title** (optional), **Audio File**, **Description** (optional) |
| [Chat](chat.md) | A conversation, line by line | **Title** (optional), **Dialogue** |
| [File](file.md) | A file for your readers to download | **Title** (optional), **File**, **Caption** (optional) |

Photo, Audio and File upload files to your site's uploads folder. The largest file they take is set by your server; the Write page shows it next to the upload field.

## Turn a feather on

1. Go to **Extend → Feathers**.
2. Find the feather under **Disabled**. Click the details icon (ⓘ) at the end of its row to read what it does.
3. Click **Enable**.

![Extend → Feathers, with every feather enabled and the Disabled list empty.](../images/feathers/index/feathers-extend-page.webp)

The feather now has a tab on the **Write** page. You need the **Toggle Extensions** permission to see the Feathers page; the Admin group has it.

When you turn on Photo, Audio or File and the uploads folder is missing or Chyrp can't write to it, Chyrp says so in a message at the top of the page. See [Folders Chyrp writes to](../hosting/writable-folders.md) for the fix.

> [!TIP]
> On a computer you can also drag a feather from **Disabled** to **Enabled**, and back.

## Choose the first tab on the Write page

The first enabled feather opens when you click **Write**. To put another one first, drag its tab on the **Write** page to the front. The order is saved straight away.

## Turn a feather off

1. Go to **Extend → Feathers**.
2. Click **Disable** next to the feather.

The posts you wrote with that feather stay in the database, but Chyrp hides them everywhere: on the site, in the feeds and under **Manage → Posts**. Turn the feather on again and they come back as they were.

> [!WARNING]
> Turn off only feathers you have never posted with, unless you mean to hide those posts.

## Feathers from elsewhere

A feather made by someone else goes into its own folder in `feathers/`, such as `feathers/gallery/`. It then shows on **Extend → Feathers** like the others. Your theme needs a template for it in `themes/<theme>/feathers/`; Stardust+ has templates only for the eight above. [Feathers](../develop/feathers.md) in the Develop section explains how a feather is built.

Next: [Text](text.md)
