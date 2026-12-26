---
title: Add pictures and files
description: Put images in Chyrp posts, make photo, audio, video and file posts, and see where uploads are stored and how large they may be.
checked: 2.19.0
---

# Add pictures and files

There are two ways to show a picture: inside the text of any post or page, with the editor's **Image** button, or as a post of its own with the Photo feather. Sounds and downloads have feathers of their own.

## A picture inside a post

The **Image** button is on the toolbar of the visual editor, above **Body** in text posts and pages.

1. Click where the picture should go.
2. Click **Image**.
3. Do one of these:
    - Next to **Upload**, choose a picture on your computer. Chyrp uploads it and puts it into the text.
    - Type the picture's web address after **or URL**, and click **Insert**.
    - Click one of the pictures shown below. They're the pictures already in your uploads folder.

![The editor's image panel: Upload, or URL, and the pictures already uploaded.](../images/writing/pictures-and-files/editor-image-panel.webp)

The **Image** button uploads PNG, JPEG and GIF pictures. Anything else ends with "Upload failed. Only PNG, JPEG and GIF images are accepted." Uploading needs a group with **Add Posts**.

The picture goes into the text at its full size; Stardust+ shrinks wide pictures to fit the column.

With the editor turned off, write an `<img>` tag, or Markdown's `![description](address)` with the Markdown module on.

## A photo post

1. Click **Write**, then the **Photo** tab. If there's none, enable the Photo feather: see [Choose a feather](choose-a-feather.md#turn-on-more-feathers).
2. Under **Photo**, choose the picture.
3. Add a **Title** and a **Caption** if you like. Both are optional.
4. Click **More Options ↓** and type **Alt-Text**: a short description for people who can't see the picture.
5. Click **Publish**.

![The Photo feather's form: Title, Photo with the largest file size, and Caption.](../images/writing/pictures-and-files/write-photo-form.webp)

The Photo feather takes JPEG, PNG, GIF and BMP files. Your theme shows the picture at a size that fits, with a sharper copy for high-resolution screens.

Under **More Options**, the Photo feather has three more fields:

| Field | What it does |
| --- | --- |
| **Alt-Text** | The description that screen readers read out, and that browsers show when the picture can't load. Without it, Chyrp uses the file name. |
| **Source** | Where the picture links to. Without it, clicking the picture opens the picture itself. |
| **From URL?** | Copies the picture from a public web address instead of uploading it from your computer. Leave **Photo** empty when you use it. |

To replace the picture of a photo post, edit the post and choose a new file under **Photo**. The edit page names the current one, after "Current file name". The old file is deleted when you save.

## Sounds, videos and downloads

| Feather | What to upload | More Options |
| --- | --- | --- |
| Audio | An MP3, M4A, MP4, OGA, OGG or WebM file under **Audio File**. Readers get a player. | **From URL?** |
| File | A document, spreadsheet, e-book, archive, picture, sound or video under **File**, such as a PDF, DOCX, EPUB or ZIP file. Readers get a download link. | **Source**, **From URL?**, **Mime type** |
| Video | Nothing: paste a YouTube or Vimeo address, or an embed code, under **Video**. | |

## Where uploads go

Uploads are saved in the uploads folder, `uploads/` in your Chyrp folder unless you change **Uploads Path** under **Settings → Content**. A file with the same name as one already there gets a number: `low-tide-2.jpg`.

Chyrp needs to be able to write to that folder. See [Folders Chyrp writes to](../hosting/writable-folders.md).

Deleting a photo, audio or file post deletes its file too. Pictures put into the text with the **Image** button stay in the uploads folder when you delete the post.

## How large a file may be

The largest upload is set by your server's PHP, not by Chyrp. The Write page shows it next to the file field, for example "(Max. file size: 2M)". The settings are `upload_max_filesize` and `post_max_size`, which your host can raise. See [Uploads fail or are too large](../troubleshooting/uploads.md).

## Attachments

The Attachments module keeps files that other modules attach to their content, with a list of them under **Manage → Attachments** and its own limits under **Settings → Attachments**. Chyrp's feathers don't use it: for pictures and files in posts, use the ways above. See [Attachments](../modules/attachments.md).

## What goes wrong

**"Invalid Extension"** The file type isn't one the feather takes, such as a HEIC picture in a photo post. Save it as JPEG or PNG and upload that.

**"Couldn't upload photo."** No picture was chosen.

**"A file is larger than 2M, the most this server accepts."** The picture is larger than the server allows. The message names the limit, the same size as next to the field.

**"Access Denied" with "Invalid security key." after uploading a large file.** The whole form was larger than `post_max_size`, so the server dropped it. Upload a smaller file, or ask your host to raise the limit.

**"Couldn't upload file. CHMOD uploads to 777 and try again."** Chyrp can't write to the uploads folder. See [Chyrp can't write its files](../troubleshooting/cant-write-files.md).

**"Couldn't copy the file. Files can only be copied from public web addresses."** The address under **From URL?** isn't reachable from the internet, or doesn't lead to the file itself.

Next: [Tags and categories](tags-and-categories.md)
