---
title: Choose a feather
description: Pick the feather that fits what you post (text, photo, quote, link, video, audio, chat or file) and turn on the ones you need.
checked: 2.22.0
---

# Choose a feather

Each post in Chyrp has a feather: the kind of post it is. A feather decides which fields the Write page asks for and how your theme shows the post. You choose it with the tabs at the top of the **Write** page.

![The row of feather tabs on the Write page: Text, Audio, Chat, File, Link, Photo, Quote, Video and Page.](../images/writing/choose-a-feather/write-feather-tabs.webp)

## Which feather for what

Chyrp comes with eight feathers. A new site has only **Text** turned on.

| Feather | Use it for | What you fill in |
| --- | --- | --- |
| [Text](../feathers/text.md) | Articles, notes, anything written | **Title** (optional), **Body** |
| [Photo](../feathers/photo.md) | One picture with a caption | **Title** (optional), **Photo**, **Caption** (optional) |
| [Quote](../feathers/quote.md) | A quotation and who said it | **Quote**, **Source** (optional) |
| [Link feather](../feathers/link.md) | Pointing readers to a page elsewhere | **Title** (optional), **URL**, **Description** (optional) |
| [Video](../feathers/video.md) | A YouTube or Vimeo video, or another site's embed code | **Title** (optional), **Video**, **Caption** (optional) |
| [Audio](../feathers/audio.md) | A recording that plays on the page | **Title** (optional), **Audio File**, **Description** (optional) |
| [Chat](../feathers/chat.md) | A conversation, one line per speaker | **Title** (optional), **Dialogue** |
| [File](../feathers/file.md) | A file for readers to download | **Title** (optional), **File**, **Caption** (optional) |

Some details worth knowing before you choose:

- **Video:** paste the address of a YouTube or Vimeo video, such as `https://www.youtube.com/watch?v=…`, and Chyrp embeds the player. For other sites, paste the embed code from their **Share** or **Embed** button. The help icon next to **Video** says the same.
- **Audio:** takes MP3, M4A, MP4, OGA, OGG and WebM files.
- **Photo:** takes JPEG, PNG, GIF and BMP files.
- **File:** takes documents, spreadsheets, e-books, archives, pictures, audio and video in common formats, such as PDF, DOCX, ODT, EPUB, ZIP, JPEG, MP3 and MP4. Other types, such as `.exe` or `.php`, are refused.
- **Chat:** write one line per message, starting with the speaker's name and a colon, such as `Mara: The tide's out.` The help icon next to **Dialogue** explains how to mark yourself and link a name.

The size of an upload is limited by your server; the limit is shown next to the field, for example "(Max. file size: 2M)". See [Add pictures and files](pictures-and-files.md).

## Turn on more feathers

You need a group with **Toggle Extensions**, as the Admin group has.

1. Click **Extend**.
2. Click **Feathers**.
3. Under **Disabled**, find the feather and click **Enable**.

Chyrp says, for example, "“Photo” feather enabled." The feather's tab appears on the **Write** page.

![The Feathers page under Extend, with the Enabled and Disabled lists.](../images/writing/choose-a-feather/extend-feathers.webp)

Photo, Audio and File save uploads in the uploads folder. If Chyrp can't write there, it says so when you enable the feather. See [Folders Chyrp writes to](../hosting/writable-folders.md).

For everything on the Extend pages, see [Add features with modules and feathers](../appearance/modules-and-feathers.md).

## Put the feathers in your order

The first tab is the one the **Write** page opens with. To change the order, drag a tab left or right on the **Write** page. The new order is saved at once. With **Side column** chosen under **Settings → General → Admin Menu**, the feathers are a list in the column beside the **Write** page instead: drag them up or down there.

## Turn a feather off

On **Extend → Feathers**, click **Disable** next to the feather.

The posts written with it stay in the database, but they disappear from your site and from **Manage → Posts** until you enable the feather again. To keep showing them, leave the feather on.

## Change the feather of a post

A post keeps its feather. To make a text post into a photo post, write a new Photo post and delete the old one.

Next: [Format your text](format-your-text.md)
