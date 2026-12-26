---
title: Uploads fail or are too large
description: Fix failed uploads in Chyrp and raise the upload size limit in PHP (upload_max_filesize, post_max_size), the web server and Attachments.
checked: 2.19.0
---

# Uploads fail or are too large

Three limits decide how large a file you can upload: two in PHP, and one in the web server. Chyrp's Attachments module adds a fourth of its own. A file has to fit under every one of them.

## What you see

| Message | Cause | Fix |
| --- | --- | --- |
| `Couldn't upload file.` or `Couldn't upload audio file.` | The file is larger than PHP's `upload_max_filesize`. | [Raise PHP's limits](#raise-phps-limits) |
| `A file is larger than 2M, the most this server accepts.`, for a photo | The photo is larger than PHP's `upload_max_filesize`, which the message names. | [Raise PHP's limits](#raise-phps-limits) |
| **Access Denied** with `Invalid security key.`, right after you upload | The whole form, file included, is larger than PHP's `post_max_size`. PHP then drops everything in the form, including its security key. | [Raise PHP's limits](#raise-phps-limits) |
| `413 Request Entity Too Large` on a plain page, or the browser's own page for error 413 | The web server refused the upload before PHP saw it. | [Raise the web server's limit](#raise-the-web-servers-limit) |
| `Attachments can be at most 10 MB.` | The file is larger than the Attachments module's own limit. | [Raise the Attachments limit](#raise-the-attachments-limit) |
| **Invalid Extension** with `Only *.jpg, *.jpeg, *.png, *.gif, *.webp, and *.bmp files are accepted.` (the list depends on the feather) | The feather doesn't take this type of file. | [Use a type the feather takes](#use-a-type-the-feather-takes) |
| **Invalid Extension** with `Files of this type can't be uploaded.` | The file could run as a script on the server, such as a `.php` file. | Chyrp never accepts these. Put the file in a `.zip` archive to share it. |
| `Couldn't upload file. CHMOD uploads/ to 777 and try again.` | Chyrp can't write to the uploads folder. | [Chyrp can't write its files](cant-write-files.md#the-uploads-folder) |

The upload field on the Write page shows PHP's limit next to its label, for example **(Max. file size: 2M)**. That is `upload_max_filesize`.

![The Photo field on the Write page, with the largest file size next to its label.](../images/troubleshooting/uploads/photo-max-size.webp)

## Raise PHP's limits

PHP starts with `upload_max_filesize = 2M` and `post_max_size = 8M`; many hosts change them. Set both, with `post_max_size` a little larger than `upload_max_filesize`, since the form sends more than the file:

```ini
upload_max_filesize = 64M
post_max_size = 72M
```

Where to put them depends on how your host runs PHP:

- **Hosting panel:** most panels have a **PHP settings**, **PHP options** or **MultiPHP INI Editor** page with both settings. Use it if you have one.
- **`.user.ini`:** with PHP-FPM or CGI, create a file named `.user.ini` in Chyrp's folder with the two lines above. PHP reads it again after a few minutes (`user_ini.cache_ttl`, 5 minutes by default).
- **`php.ini`:** on your own server, change the `php.ini` your web server's PHP reads (for PHP-FPM, often `/etc/php/8.x/fpm/php.ini`), then restart PHP-FPM.

To check, open the Write page of the Photo feather again. The size next to **Photo** shows the new limit.

## Raise the web server's limit

<!-- tabs -->

#### Apache

Apache accepts up to 1 GB unless `LimitRequestBody` sets another limit. If you or your host set a lower one, raise it in the same place, in bytes, and reload Apache:

```apache
LimitRequestBody 75497472
```

#### nginx

nginx accepts 1 MB by default and answers larger uploads with "413 Request Entity Too Large". Raise `client_max_body_size` in the `server` block, to at least `post_max_size`, and reload nginx:

```nginx
client_max_body_size 72m;
```

#### Caddy

Caddy sets no limit unless a `request_body` directive with `max_size` is in your Caddyfile. If there's one, raise it and reload Caddy:

```caddy
request_body {
    max_size 72MB
}
```

<!-- /tabs -->

## Raise the Attachments limit

The Attachments module has its own largest size, 10 MB at first.

1. Go to **Settings → Attachments**.
2. Change **Largest File Size**, in megabytes. The line under it says how much the server itself accepts: **This server accepts uploads of at most 2M.** A larger value than that doesn't help until you [raise PHP's limits](#raise-phps-limits).
3. Click **Update**.

**Allowed File Types** on the same page lists the file extensions you can attach. See [Attachments](../modules/attachments.md).

## Use a type the feather takes

Each feather takes its own types of file:

- **Photo:** JPEG (`.jpg`, `.jpeg`), PNG, GIF, WebP and BMP. To post a HEIC or TIFF picture, save it as JPEG or PNG first, or post it with the File feather.
- **File:** documents (PDF, text, office and OpenDocument files, EPUB), archives (`.zip`, `.gz`, `.tar.gz`, `.7z`, `.rar` and others), pictures including WebP and TIFF, common audio and video files, and `.ics`, `.vcf` and `.json`. Put anything else in a `.zip` archive.

See [Feathers](../feathers/index.md) for the others.

Next: [Chyrp can't write its files](cant-write-files.md)
