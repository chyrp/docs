---
title: Attachments module
description: Choose which file types and sizes modules may attach to Chyrp posts and pages, and see or delete the attached files.
checked: 2.22.0
---

# Attachments module

The Attachments module keeps track of files that are attached to posts, pages and other things on your site. It doesn't add an upload field by itself: modules that let people attach files use it, and its settings decide which files they accept. None of the other modules that come with Chyrp attach files; turn Attachments on when a module you add asks for it.

To put a picture or a file in a post, use the [Photo](../feathers/photo.md) or File feather, or the picture button of the rich text editor. [Add pictures and files](../writing/pictures-and-files.md) shows each way.

## Turn it on

Go to **Extend → Modules** and click **Enable** next to **Attachments**. Chyrp stores attached files in the folder `attachments/` inside your uploads folder, so the uploads folder must be one Chyrp can write to; see [Folders Chyrp writes to](../hosting/writable-folders.md).

## Settings

Go to **Settings → Attachments**. Click **Update** when you're done.

![The Attachments settings page.](../images/modules/attachments/attachments-settings.webp)

| Setting | Default | What it does |
| --- | --- | --- |
| **Allowed File Types** | `jpg, jpeg, png, gif, webp, pdf, txt, zip` | The file extensions that may be attached, separated by commas. Chyrp drops any type a web server could run as a program, such as `php`, even if you type it. |
| **Largest File Size** | `10` MB | The largest file that may be attached, in megabytes. The note below the field shows the most your server accepts; a larger number here has no effect. |
| **Clean Up** | Off | Deletes attachments and their files when the post, page or other item they belong to is deleted. Off, they stay on **Manage → Attachments** after the item is gone. |

To accept larger files than your server allows, raise `upload_max_filesize` and `post_max_size` in PHP's settings: see [Uploads fail or are too large](../troubleshooting/uploads.md).

## See and delete attachments

Go to **Manage → Attachments**. The list shows 25 attachments at a time, newest first. Click **File** or **Attached To** to sort by that column.

| Column | What it shows |
| --- | --- |
| **File** | The file's name, linked to the file, with a small picture for images. |
| **Size** | The file's size, or **(missing)** if the file is no longer in the uploads folder. |
| **Attached To** | What the file belongs to, such as "Post #12", linked to it. **(missing)** means the item was deleted. |
| **Controls** | **delete** |

Type part of a file name in the search box and press <kbd>Enter</kbd> to find older ones. `entity_type:post` lists the files attached to posts, and `entity_type:page` those attached to pages.

To delete an attachment, click **delete**, then **DESTROY!**. Chyrp deletes the file as well.

## Who may do what

The module adds the **Manage Attachments** permission. It lets a group open **Manage → Attachments** and delete any attachment. When you turn the module on, every group with **Change Settings** gets it.

People without it can still delete the attachments of posts and pages they may edit.

## If something goes wrong

- **"Attachments can be at most 10 MB."** The file is larger than **Largest File Size**, or than your server allows.
- **"No file types are allowed for attachments."** **Allowed File Types** is empty. Type at least one extension.
- **A file type is refused.** Chyrp names the types it accepts. Add the extension to **Allowed File Types**.
- **"The largest file size must be a number of megabytes above zero."** Type a number such as `10` or `2.5` in **Largest File Size**.

## Turn it off

When you click **Disable**, Chyrp asks whether to keep the attachments. **Disable and Delete Data** deletes every attachment and its file from the uploads folder. Either way, the settings go back to their defaults and **Manage Attachments** is removed; see [Modules](index.md#turn-a-module-off).

Next: [Sitemap](sitemap.md)
