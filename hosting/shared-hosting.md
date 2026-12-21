---
title: Shared hosting
description: Install Chyrp on shared web hosting with a control panel, FTP or a file manager, and a database from the panel.
checked: 2.17.0
---

# Shared hosting

On shared hosting you get web space, PHP and a database through a control panel such as cPanel, Plesk or DirectAdmin. You need no command line: the panel, an FTP program or the panel's file manager, and your browser are enough.

## 1. Choose the PHP version

Chyrp needs PHP 8.3 or newer. Most panels let you choose the version per site, on a page called something like **Select PHP Version**, **MultiPHP Manager** or **PHP Settings**.

1. Choose PHP 8.3 or newer for your domain.
2. If the page lists extensions, make sure these are ticked: `gd`, `mbstring`, and `mysqli` for MySQL or `pdo_sqlite` for SQLite. See [Requirements](../start/requirements.md) for the others.

## 2. Create a database

Most shared hosts offer MySQL or MariaDB. In cPanel it's **MySQL Databases**; other panels have a **Databases** page.

1. Create a database, such as `chyrp`. Many panels put your account name in front of it, as in `myaccount_chyrp`. Note the full name.
2. Create a database user with a long password. Note the full user name and the password.
3. Add the user to the database with **All Privileges**.

The database host is `localhost` on most shared hosts. If yours is different, the panel shows it on the databases page.

SQLite needs no database from the panel: Chyrp keeps the whole site in one file. Put it in a folder **outside** your web folder, such as `/home/myaccount/chyrp-data/`, so that nobody can download it. Create that folder in the file manager first.

## 3. Upload Chyrp

Download Chyrp and check the download as [Install Chyrp](../start/install.md#1-download-chyrp) describes. Then upload it in one of two ways.

### With the panel's file manager

1. Open the file manager and go to your web folder, often `public_html`.
2. Upload `chyrp-X.Y.Z.zip`.
3. Select the zip file and choose **Extract**. You get a folder named `chyrp`.
4. Open `chyrp`, select everything in it, and move it up one level into `public_html`. For a site in a folder, such as `example.com/blog/`, move it into that folder instead.
5. Delete the empty `chyrp` folder and the zip file.

Most file managers hide files whose names start with a dot. Turn on **Show Hidden Files** in their settings to see `uploads/.htaccess` and `includes/caches/.htaccess`.

### With FTP

1. Unpack the zip file on your computer.
2. Connect to your web space with an FTP program such as FileZilla, using the FTP or SFTP details from your panel. Use SFTP or FTPS if your host offers it, so your password isn't sent in plain text.
3. Upload the **contents** of the `chyrp` folder into your web folder.

Turn on "Show hidden files" in the FTP program before you upload, so that the `.htaccess` files go up too.

## 4. Run the installer

Open `https://example.com/install.php` and fill in the form as [Install Chyrp](../start/install.md#5-run-the-installer) describes, with the database name, user and password from step 2. Then delete `install.php` in the file manager or FTP program.

On most shared hosts, PHP runs as your own account, so it can write to every folder you uploaded and the installer needs nothing more. If it says a folder isn't writable, see [Folders Chyrp writes to](writable-folders.md).

## 5. Turn on HTTPS

Most panels give each domain a free certificate, on a page called **SSL/TLS**, **SSL Status** or **Let's Encrypt**. Turn it on, then make sure the addresses under **Settings → General** start with `https://`. See [General settings](../settings/general.md).

## PHP settings

The largest upload depends on PHP's `upload_max_filesize` and `post_max_size`. Many panels have a page for these, such as **MultiPHP INI Editor** or **PHP Settings**. If yours doesn't, put a file named `.user.ini` into Chyrp's folder:

```ini
upload_max_filesize = 32M
post_max_size = 32M
```

PHP reads `.user.ini` again within five minutes. `.user.ini` works where PHP runs as FastCGI or PHP-FPM, which is the case on most shared hosts.

## Clean URLs

Shared hosts almost always run Apache or LiteSpeed, which read Chyrp's `.htaccess` file. Clean URLs work once you turn them on under **Settings → Routes**. If posts then say "Not Found", see ["Not found" with clean URLs](../troubleshooting/not-found.md).

Related: [Apache](apache.md), [Folders Chyrp writes to](writable-folders.md), [Back up your site](../upkeep/backups.md)
