---
title: Photo feather
description: Post a photo in Chyrp with a caption and alt text, replace the picture later, and fix uploads that fail.
checked: 2.19.0
---

# Photo feather

The Photo feather posts one picture with a caption. Chyrp keeps the picture in your uploads folder and sends smaller copies of it to phones.

## Turn it on

A new site has only the Text feather. Go to **Extend → Feathers** and click **Enable** next to **Photo**. See [Feathers](index.md#turn-a-feather-on).

## Post a photo

1. Click **Write**, then the **Photo** tab.
2. Type a **Title**, or leave it empty.
3. Under **Photo**, click the button to choose a picture from your computer or phone.
4. Write a **Caption**, or leave it empty.
5. Click **More Options ↓** and describe the picture in **Alt-Text**.
6. Click **Publish**.

![The Write page with the Photo feather, More Options open, and the Alt-Text field ringed.](../images/feathers/photo/feather-photo-form.webp)

## The fields

| Field | What it does |
| --- | --- |
| **Title** (optional) | Makes the post's address and names the post in the feed and in **Manage → Posts**. Stardust+ doesn't show it on the post. |
| **Photo** | The picture: a JPG, JPEG, PNG, GIF, WebP or BMP file. The note beside it shows the largest file your server accepts. |
| **Caption** (optional) | Text under the picture. It has the same formatting as a text post's body. |

Below the buttons, **More Options ↓** has three fields only the Photo feather adds:

| Field | What it does |
| --- | --- |
| **Alt-Text** | What the picture shows, for readers who use a screen reader or whose browser doesn't load it. Without it, Chyrp uses the file's name, such as `IMG_2041.jpg`. |
| **Source** | An address the picture links to, such as the photographer's page. Without it, clicking the picture opens the file itself. |
| **From URL?** | The address of a picture on the web, used when you choose no file under **Photo**. Chyrp copies the picture to your site. |

## Change the picture of a post

1. Go to **Manage → Posts** and click the post's edit icon.
2. Under **Photo**, choose the new picture. The name of the current one shows beside the field.
3. Click **Save**.

Chyrp deletes the old file from the uploads folder. When you delete a photo post, its file goes with it.

## How it looks

Stardust+ shows the picture at up to 434 pixels wide, linked to its **Source** or to the full-size file, with the caption below. The picture is resized on your server by `includes/thumb.php`, so phones download a smaller file.

In the feed, the entry has the picture at up to 500 by 500 pixels, then the caption. Its title is the post's title or, without one, the first line of the caption.

## If something goes wrong

- **"Only \*.jpg, \*.jpeg, \*.png, \*.gif, \*.webp, and \*.bmp files are accepted."** The Photo feather takes only those types, when you post a photo and when you change it. Save a HEIC or TIFF picture as JPG or PNG first; most photo apps can export it.
- **"A file is larger than 2M, the most this server accepts."** The picture is larger than your server allows, and the message says how large a file may be. Make the picture smaller, or raise the limit: see [Uploads fail or are too large](../troubleshooting/uploads.md).
- **"Couldn't upload photo."** No picture was chosen. Choose one under **Photo**, or fill in **From URL?**.
- **"Couldn't copy the file. Files can only be copied from public web addresses."** The address in **From URL?** isn't a public picture. Open it in a browser to check, or download the picture and choose the file instead.
- **The picture doesn't show.** Chyrp couldn't write it to the uploads folder, or your server can't read it. See [Chyrp can't write its files](../troubleshooting/cant-write-files.md).

Next: [Quote](quote.md)
