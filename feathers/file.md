---
title: File feather
description: Upload a PDF, spreadsheet, archive or other file to Chyrp and post it with a download link, its size and a caption.
checked: 2.19.0
---

# File feather

The File feather posts a file for readers to download: a PDF, a spreadsheet, an e-book, an archive. Chyrp keeps it in your uploads folder, and the post shows a link to it with its size.

## Turn it on

Go to **Extend → Feathers** and click **Enable** next to **File**. See [Feathers](index.md#turn-a-feather-on).

## Post a file

1. Click **Write**, then the **File** tab.
2. Type a **Title**, such as `Sourdough schedule (printable)`.
3. Under **File**, click the button and choose the file.
4. Write a **Caption** that says what's in it, or leave it empty.
5. Click **More Options ↓** and type a **Slug**, such as `sourdough-schedule`. Without one, the post's address is a number (see [The fields](#the-fields)).
6. Click **Publish**.

![The Write page with the File feather and More Options open, with the Source, From URL? and Mime type fields.](../images/feathers/file/feather-file-form.webp)

## The files it takes

The File feather takes these types, by the file's extension:

| Kind | Extensions |
| --- | --- |
| Documents | `.pdf`, `.txt`, `.md`, `.rtf`, `.csv`, `.tsv`, `.doc`, `.docx`, `.xls`, `.xlsx`, `.ppt`, `.pptx`, `.odt`, `.ods`, `.odp`, `.epub` |
| Archives | `.zip`, `.gz`, `.tar.gz`, `.tgz`, `.bz2`, `.tar.bz2`, `.7z`, `.rar` |
| Pictures | `.jpg`, `.jpeg`, `.png`, `.gif`, `.webp`, `.bmp`, `.tif`, `.tiff` |
| Sound | `.mp3`, `.m4a`, `.ogg`, `.oga`, `.opus`, `.wav`, `.flac` |
| Video | `.mp4`, `.m4v`, `.webm`, `.mov` |
| Other | `.ics` (calendar), `.vcf` (contact card), `.json` |

For any other type, put the file in a `.zip` archive and post that. Files that could run as code on the server, such as `.php` files, are never accepted.

Chyrp cleans up the file's name as it saves it: `Tide Table 2027.csv` becomes `Tide-Table-2027.csv`. If the uploads folder already has a file of that name, the new one gets a number, such as `Tide-Table-2027-2.csv`. Readers download the file under that name.

## The fields

| Field | What it does |
| --- | --- |
| **Title** (optional) | Shown as the post's heading, and names the post in the browser's title bar, the feed and **Manage → Posts**. |
| **File** | The file to download. The note beside it shows the largest file your server accepts, such as **(Max. file size: 2M)**. |
| **Caption** (optional) | Text under the download link. It has the same formatting as a text post's body. |

Under **More Options ↓**, the File feather adds three fields:

| Field | What it does |
| --- | --- |
| **Source** | Where the file comes from, as a web address. Chyrp saves it with the post. Stardust+ doesn't show it; a theme can, as `post.source`. |
| **From URL?** | The address of a file on the web, used when you choose no file under **File**. Chyrp copies the file to your site. |
| **Mime type** | Not saved in 2.19.0 ([#754](https://github.com/chyrp/chyrp/issues/754)). Leave it empty. |

In 2.19.0 the File feather doesn't make the post's address from its title ([#754](https://github.com/chyrp/chyrp/issues/754)): a new file post gets `file.` and its number, such as `file.45`, unless you type a **Slug** under **More Options ↓**. Without a title, the post takes its name from the first line of the caption, or else from the file's name.

## Change the file of a post

1. Go to **Manage → Posts** and click the post's edit icon.
2. Under **File**, choose the new file. The edit page names the current one, after "Current file name".
3. Click **Save**.

Chyrp deletes the old file from the uploads folder. When you delete a file post, its file goes with it.

## How it looks

![A file post in Stardust+: the title, the download link with the file's size, and the caption.](../images/feathers/file/feather-file-post.webp)

Stardust+ shows the title as a heading, then the file's name as a link with its size, such as "(0.2 KB)", then the caption. A post without a title starts with the link.

Most browsers open PDF files, text files and pictures when readers click the link, and download the rest.

In the feed, the entry holds the caption, then the address of the file. Its title is the post's title, the first line of the caption, or the file's name.

## If something goes wrong

- **"Invalid Extension"**, with a list of the accepted types. The file's type isn't in [the list](#the-files-it-takes). Put it in a `.zip` archive and post that.
- **"Files of this type can't be uploaded."** The file could run as code on your server. Chyrp never takes these; put the file in a `.zip` archive.
- **"Couldn't upload file."** No file arrived. Either none was chosen, or it was larger than your server allows: see [Uploads fail or are too large](../troubleshooting/uploads.md).
- **"Couldn't copy the file. Files can only be copied from public web addresses."** The address in **From URL?** isn't a public file. Open it in a browser to check, or download the file and choose it instead.
- **The link leads to a missing page.** The file isn't in the uploads folder, or the server can't read it. See [Folders Chyrp writes to](../hosting/writable-folders.md).

Next: [Modules](../modules/index.md)
