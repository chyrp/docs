---
title: Chyrp can't write its files
description: Fix permission errors when Chyrp can't write its settings file, uploads, cache or SQLite database, on shared hosting or your own server.
checked: 2.19.0
---

# Chyrp can't write its files

Chyrp runs as the web server's user, not as you. It needs to write to a few places: its settings file, the uploads folder, its cache folder and, with SQLite, the database. When one of them belongs to your account and the web server may only read it, Chyrp says so.

## What you see

| Message | Where it shows | What needs write access |
| --- | --- | --- |
| `Chyrp's includes directory is not writable by the server.` | The installer | `includes/` |
| `SQLite database file could not be created.` | The installer | The folder you chose for the SQLite file |
| `STOP! Before you go any further, you must create a .htaccess file in Chyrp's install directory` | The installer | Chyrp's own folder, once, or create `.htaccess` yourself with the lines the installer shows |
| `CHMOD /includes/caches to 777.` | The installer's **Done!** page | `includes/caches/` |
| `Could not set "enabled_modules" configuration setting because /includes/config.yaml.php is not writable.` (any setting's name) | The admin, after you save settings or enable an extension | `includes/config.yaml.php` |
| `Please CHMOD /uploads/ to 777.` or `Please create the /uploads/ directory at your Chyrp install's root and CHMOD it to 777.` | **Extend**, after you enable the Photo, Audio or File feather or the Attachments module | `uploads/` |
| `Couldn't upload file. CHMOD uploads/ to 777 and try again.` | The Write page, after an upload | `uploads/` |
| **Database Error** with `attempt to write a readonly database` | Any page that saves something | The SQLite file and its folder |
| `The file couldn't be saved.` | The Theme Editor | The theme's files |

Chyrp's messages say `777`. That works, but lets every account on the server change the files. Give the web server the folder instead, as below.

## Give the web server write access

### On shared hosting

On most shared hosting, PHP runs as your own account, and folders with permissions `755` and files with `644` are enough. If Chyrp still can't write:

1. Open your hosting panel's file manager, or connect with your FTP or SFTP program.
2. Right-click the folder from the table above and choose **Permissions** (or **Change permissions**, **CHMOD**).
3. Set it to `775`. Tick **Apply to subfolders** or **Recurse** for `uploads/` and `includes/caches/`.
4. Try again in Chyrp.
5. Only if `775` doesn't help, use `777` for that folder, and ask your host how they prefer it done.

### On your own server

Find the web server's user. It's `www-data` on Debian and Ubuntu, `apache` or `nginx` on Red Hat and Fedora, and whatever `user` is set to in your PHP-FPM pool. Then make it the owner of the places Chyrp writes to, from Chyrp's folder:

```sh
sudo chown www-data includes includes/config.yaml.php
sudo chown -R www-data includes/caches uploads
```

Everything else in Chyrp's folder can stay yours. The web server only needs to read it.

## The settings file

`includes/config.yaml.php` holds your settings. The installer creates it, so `includes/` must be writable while you install. Afterwards, Chyrp only writes to the file itself.

If you make the file read-only on purpose, settings you save in the admin don't stick, and enabling a module or feather fails with **Could not set**. Make it writable while you change settings or extensions.

## The uploads folder

Every picture, file and attachment goes into `uploads/`, or the folder set as **Uploads Path** in **Settings → Content**. If that folder doesn't exist, Chyrp creates it, which needs write access to the folder above it.

Keep `uploads/.htaccess` from the release in place. It keeps Apache from running uploaded files as scripts. See [Keep your site safe](../security/keep-your-site-safe.md).

## The cache folder

`includes/caches/` holds compiled templates, and the pages the Cacher module saves. Without write access, your site still works, only slower, and the Cacher module can't do its work.

After you change a theme's files by hand and don't see the change, empty this folder: delete the `.cache` files in it, and keep `.htaccess` and `.gitignore`.

## The SQLite database

SQLite writes to the database file and keeps other files next to it, such as `site.db-wal` and `site.db-shm`, so the web server needs write access to both the file and its folder. Keep that folder outside the website's public folder, so nobody can download the database or those files.

```sh
sudo chown -R www-data /var/lib/chyrp
```

Here `/var/lib/chyrp` is the folder that holds the database file; use yours. The path is under `database:` in `includes/config.yaml.php`.

## The theme's files

The Theme Editor module saves your changes into the theme's files under `themes/`. To edit a theme from the admin, the web server needs write access to that theme's folder. See [Theme Editor](../modules/theme-editor.md).

See [Folders Chyrp writes to](../hosting/writable-folders.md) for the full list.

Next: [Locked out of the admin](locked-out.md)
