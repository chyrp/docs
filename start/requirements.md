---
title: Requirements
description: The PHP version and extensions, the database (MySQL, MariaDB, PostgreSQL or SQLite) and the web server Chyrp needs to run.
checked: 2.19.0
---

# Requirements

Chyrp needs PHP, a database and a web server. Most web hosts have all three.

## PHP

Chyrp needs **PHP 8.3 or newer**. Every change is tested on PHP 8.6. On an older PHP, the site, the installer and the upgrader say "Chyrp requires PHP 8.3 or newer" and stop.

### PHP extensions

| Extension | What Chyrp uses it for | |
| --- | --- | --- |
| MySQLi | Connecting to MySQL or MariaDB. | Needed for MySQL and MariaDB |
| PDO with `pdo_pgsql` | Connecting to PostgreSQL. | Needed for PostgreSQL |
| PDO with `pdo_sqlite` | Connecting to SQLite. | Needed for SQLite |
| GD | Making thumbnails of uploaded pictures. Without it, Photo posts and avatars show no pictures. | Needed for pictures |
| mbstring | Letters outside English in titles, addresses and shortened texts. The Tags module needs it to sort tags. | Recommended |
| cURL | Checking for new Chyrp releases, reCAPTCHA, and fetching files from an address. Without it, Chyrp uses PHP's own stream functions, which need `allow_url_fopen`. | Recommended |
| intl | Dates in languages other than English. | Recommended for other languages |
| zlib | Compressing pages and scripts before they're sent. | Recommended |
| SimpleXML | Imports from WordPress and other blogs, and the Aggregator module. | Recommended |

You need only the extension for your own database. The installer's **Adapter** menu lists only the databases whose extension is there.

### PHP settings

- `upload_max_filesize` and `post_max_size` set the largest file you can upload. PHP's defaults are 2 MB and 8 MB. `post_max_size` has to be at least as large as `upload_max_filesize`.
- `memory_limit` must leave room for thumbnails of large photos. Chyrp raises it to 48 MB for thumbnails if it's lower, where the host allows that.
- `date.timezone` is the time zone the installer suggests. You choose your own while installing.

## A database

One of these:

- **MySQL or MariaDB.** Every change to Chyrp is tested on MariaDB 11.8, in its default SQL mode and in a strict one like MySQL 8's. From Chyrp 2.22 on, MySQL 8 works with or without a table prefix. Chyrp stores text as utf8mb4, so emoji and other 4-byte characters work.
- **PostgreSQL.** Tested on PostgreSQL 19.
- **SQLite 3.** The whole database is one file, with no database server to run.

If you can't choose, take the database your host offers.

## A web server

Any web server that runs PHP works, such as Apache, nginx or Caddy. Two things depend on the server's settings:

- **Clean URLs**, such as `/2026/12/12/my-post/` instead of `/?action=view&url=my-post`. The server has to send addresses that aren't files to Chyrp's `index.php`.
- **Uploads that can't run as scripts.** The server must refuse to run PHP and other scripts from `uploads/` and `includes/caches/`.

Apache does both with the `.htaccess` files Chyrp comes with. On nginx and Caddy you add a few lines to the site's configuration. See [Apache](../hosting/apache.md), [nginx](../hosting/nginx.md) and [Caddy](../hosting/caddy.md).

## Room to write

The web server has to be able to write to a few places: `includes/` for the configuration file, `includes/caches/`, `uploads/`, and the folder of the SQLite database if you use one. See [Folders Chyrp writes to](../hosting/writable-folders.md).

## Browsers

The admin and Stardust+ work in current browsers on computers and phones. Internet Explorer isn't supported.

Next: [Install Chyrp](install.md)
