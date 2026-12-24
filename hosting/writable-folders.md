---
title: Folders Chyrp writes to
description: Which files and folders Chyrp writes to, and how to give the web server write permission to those and nothing else, never 777.
checked: 2.19.0
---

# Folders Chyrp writes to

PHP runs as the web server's user, or on many shared hosts as your own account. That user must be able to write to a few places, and only to those.

## What Chyrp writes, and where

| Place | What Chyrp writes there | Without it |
| --- | --- | --- |
| `includes/` | The installer writes `config.yaml.php`, the site's settings. Saving settings replaces that file. | The installer stops: "Chyrp's includes directory is not writable by the server." |
| `includes/config.yaml.php` | Every change under **Settings**, and turning modules and feathers on and off. | Saving settings says: Could not set "…" configuration setting because … is not writable. |
| `includes/caches/` | Compiled templates, thumbnails of pictures, and comments marked up with Markdown or Textile. | Pages are slower, thumbnails are made again on every view, and comments are shown as plain text. |
| `uploads/` | Everything uploaded: photos, audio, files, avatars, and pictures added in the editor. | Uploads fail. |
| The SQLite database's folder | The database file, and the files SQLite keeps next to it, with the same name and an ending such as `-wal`, `-shm` or `-journal`. | The installer says "SQLite database file could not be created." Later, nothing can be saved. |
| Chyrp's main folder | Only `.htaccess`, by the installer and the upgrader. | They ask you to create or change the file yourself. |
| `themes/` | Only if you edit a theme with the Theme Editor module. | The Theme Editor can't save. |

Everything else, such as `admin/`, `modules/`, `feathers/` and the PHP files, Chyrp only reads.

## Make a folder writable

How depends on which user PHP runs as.

### PHP runs as your own account

This is the case on most shared hosts, with suPHP, PHP-FPM per account or LiteSpeed. Everything you upload is yours, so PHP can already write to it. The usual permissions are enough:

- folders `755`
- files `644`

In an FTP program or file manager, these are the **Permissions** or **Change permissions** of a file or folder.

### PHP runs as the web server's user

This is the case on your own server, where Apache or PHP-FPM run as `www-data`, `apache`, `nginx` or similar. Give that user the folders it writes to:

```sh
cd /var/www/chyrp
sudo chown -R www-data includes/caches uploads
sudo chown www-data includes includes/config.yaml.php
```

Leave the rest owned by your own account, so that PHP can't change Chyrp's code.

For SQLite, give the database's folder to the same user:

```sh
sudo chown -R www-data /var/lib/chyrp
```

To find the user PHP runs as, look at the processes of PHP-FPM or Apache:

```sh
ps -eo user,comm | grep -E 'php|apache2|httpd' | sort -u
```

Ignore `root`: it starts the server, and the workers run as the other user.

## Don't use 777

`chmod 777` lets every user on the server write to a folder, not only PHP. The installer and upgrader suggest it in a few places, but `755` with the right owner, as above, is enough.

> [!WARNING]
> PHP can write to `uploads/` and `includes/caches/`, so the server must never run scripts from them. Keep the rules that refuse them: see [Apache](apache.md), [nginx](nginx.md) or [Caddy](caddy.md).

## After an upgrade

When you copy a new release onto your site, the new folders and files belong to whoever copied them. Check that `includes/caches/` and `uploads/` are still writable, and that `includes/config.yaml.php` is the one you kept. See [Upgrade Chyrp](../upkeep/upgrade.md).

Related: [Chyrp can't write its files](../troubleshooting/cant-write-files.md), [Shared hosting](shared-hosting.md)
