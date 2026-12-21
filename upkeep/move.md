---
title: Move to a new host or address
description: Move a Chyrp site to another server, another domain or from http to https, and change every address that points to the old one.
checked: 2.17.0
---

# Move to a new host or address

Chyrp stores its own address in its settings, and posts can contain links and pictures with the full address. When you move, you copy the site and then change those addresses.

## Only the address changes

For a new domain on the same server, or a switch from `http://` to `https://`, the files and the database stay where they are.

1. Make the new address lead to Chyrp's folder: add the domain to the site in your hosting panel or web server, and get a certificate for HTTPS.
2. Log in at the **old** address and go to **Settings → General**.
3. Change **Chyrp URL** (1) to the new address, such as `https://example.org`, without a slash at the end.
4. Leave **Alternate URL** empty, unless you use it on purpose.
5. Click **Update**.
6. Open the new address and log in again: logins belong to one address.

![The Chyrp URL and Alternate URL fields under Settings → General, with the new address in Chyrp URL (1).](../images/upkeep/move/move-addresses.webp)

Then change the old address in your content and in the module settings, as described [below](#change-the-old-address-in-your-content).

To send visitors of the old address to the new one, set up a redirect for the old domain in your hosting panel or web server.

## Move to another server

1. [Back up your site](backups.md) on the old server: the database and Chyrp's whole folder.
2. On the new server, create a database and a user, as in [Install Chyrp](../start/install.md#2-create-a-database). Don't run the installer.
3. Load the database backup into the new database, as in [Back up your site](backups.md#restore-a-backup). For SQLite, copy the database file to a folder outside the web root.
4. Upload Chyrp's whole folder to the new server, `includes/config.yaml.php` and `uploads/` included.
5. Let the web server write to the folders it needs. See [Folders Chyrp writes to](../hosting/writable-folders.md).
6. Set up the web server for clean URLs and safe uploads: [Apache](../hosting/apache.md), [nginx](../hosting/nginx.md), [Caddy](../hosting/caddy.md) or [Shared hosting](../hosting/shared-hosting.md).
7. Change `includes/config.yaml.php` as described below.
8. Point your domain to the new server, open the site and log in.

### Change config.yaml.php

Open `includes/config.yaml.php` in a text editor. Leave the first line, which starts with `<?php`, as it is.

1. Under `sql`, enter the new database's details. For MySQL, MariaDB and PostgreSQL, `host`, `username`, `password` and `database`. For SQLite, `database` is the full path of the file:

    ```yaml
    sql:
      host: localhost
      username: chyrp
      password: the new password
      database: chyrp
      prefix: ~
      adapter: mysql
    ```

2. If the address changes too, change `url` and `chyrp_url` to the new one, without a slash at the end:

    ```yaml
    url: https://example.org
    chyrp_url: https://example.org
    ```

3. Search the file for the old address. Some modules keep full addresses in their settings, such as the Likes module for its picture. Replace each one with the new address.
4. Save the file.

On a new server whose address changed, change the addresses in this file, not under **Settings → General**. The settings page sends the form to the address that's in the file, which is still the old one.

## Change the old address in your content

Pictures and links you added in the editor are stored with their full address, such as `https://old.example.com/uploads/harbour.jpg`. After a change of address they still point to the old one.

To change them all at once, run these statements on the database, with your old and new address. They're the same on MySQL, MariaDB, PostgreSQL and SQLite:

```sql
UPDATE post_attributes SET value = REPLACE(value, 'https://old.example.com', 'https://example.org');
UPDATE pages SET body = REPLACE(body, 'https://old.example.com', 'https://example.org');
UPDATE users SET website = REPLACE(website, 'https://old.example.com', 'https://example.org');
```

With the Comments module, also:

```sql
UPDATE comments SET body = REPLACE(body, 'https://old.example.com', 'https://example.org');
```

If you chose a **Table Prefix** when installing, put it in front of each table's name, such as `chyrp_pages`. Run them in phpMyAdmin's **SQL** tab, with `psql`, or with `sqlite3`. [Back up your site](backups.md) first.

## Check the moved site

- Posts, pages and pictures appear, and links on the site lead to the new address.
- You can log in and save a setting under **Settings → General**.
- You can upload a picture.
- With clean URLs on, a post's address such as `/2026/12/12/my-post/` works. If it says "Not Found", the new web server isn't set up for clean URLs yet: see ["Not found" with clean URLs](../troubleshooting/not-found.md).

If saving settings fails with "is not writable", the web server can't write to `includes/config.yaml.php` on the new server. See [Folders Chyrp writes to](../hosting/writable-folders.md).

Related: [Back up your site](backups.md), [General settings](../settings/general.md)
