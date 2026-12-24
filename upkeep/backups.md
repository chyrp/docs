---
title: Back up your site
description: Save and restore a Chyrp site's database (MySQL, MariaDB, PostgreSQL or SQLite) and its files, and check that the backups work.
checked: 2.19.0
---

# Back up your site

A Chyrp site is two things: the **database**, with posts, pages, comments, users and groups, and the **files**, with your settings and everything uploaded. A backup needs both. Make one before every upgrade, and regularly in between.

## What to back up

| What | Where | Why |
| --- | --- | --- |
| The database | Your database server, or the SQLite file | Everything written on the site. |
| `includes/config.yaml.php` | Chyrp's folder | All settings, the database login and the security key. Without it, the database alone doesn't make a working site. |
| `uploads/` | Chyrp's folder | Every photo, file, avatar and picture uploaded. |
| Your own themes, modules and feathers | `themes/`, `modules/`, `feathers/` | Anything that didn't come with Chyrp, and themes you changed. |
| `.htaccess` and `favicon.ico` | Chyrp's folder | If you changed them. |

The simplest way to get all the files is to copy Chyrp's whole folder. Chyrp's own files can always be downloaded again, but a copy of everything restores without thinking.

> [!WARNING]
> `config.yaml.php` holds your database password and the site's security key, and the database holds users' e-mail addresses and password hashes. Keep backups where only you can read them, never in the web folder.

## Back up the database

<!-- tabs -->

#### MySQL and MariaDB

```sh
mysqldump --single-transaction --default-character-set=utf8mb4 -u chyrp -p chyrp > chyrp-2026-12-21.sql
```

`-u chyrp` is the database user, the last `chyrp` the database's name; both are in `includes/config.yaml.php` under `sql`. On MariaDB the command is also called `mariadb-dump`.

On shared hosting, use phpMyAdmin from your host's control panel instead: choose your database, then **Export**, **Quick** and **SQL**.

#### PostgreSQL

```sh
pg_dump -Fc -U chyrp chyrp > chyrp-2026-12-21.dump
```

`-Fc` writes PostgreSQL's own compressed format, which `pg_restore` reads.

#### SQLite

```sh
sqlite3 /var/lib/chyrp/site.db ".backup 'site-2026-12-21.db'"
```

`.backup` makes a consistent copy even while the site is in use. The database file's path is in `includes/config.yaml.php` under `sql`, as `database`.

Without the `sqlite3` command, as on most shared hosts, download the database file with FTP or the file manager at a quiet moment, together with the `-wal` file next to it if there is one: the latest changes can still be in that file.

<!-- /tabs -->

## Back up the files

On your own server, one archive with Chyrp's whole folder:

```sh
tar -czf chyrp-files-2026-12-21.tar.gz -C /var/www chyrp
```

On shared hosting, download Chyrp's folder with your FTP program, or make a zip file of it in the panel's file manager and download that. Many hosts also make backups of the whole account; check how far back they go and how to restore one.

## Restore a backup

1. Put the files back: unpack the archive, or upload the folder, in place of the site's folder.
2. Empty the database, or create a new, empty one.
3. Load the database backup into it, as shown below.
4. If the database's name, user or password changed, correct them in `includes/config.yaml.php` under `sql`.
5. Open the site and log in.

### Load the database backup

<!-- tabs -->

#### MySQL and MariaDB

```sh
mysql --default-character-set=utf8mb4 -u chyrp -p chyrp < chyrp-2026-12-21.sql
```

In phpMyAdmin: your database, **Import**, choose the `.sql` file, **Import**.

#### PostgreSQL

```sh
pg_restore --no-owner -U chyrp -d chyrp chyrp-2026-12-21.dump
```

#### SQLite

Delete the `-wal` and `-shm` files next to the database file if there are any, then copy the backup over it:

```sh
cp site-2026-12-21.db /var/lib/chyrp/site.db
```

Then make sure the web server may write to it again. See [Folders Chyrp writes to](../hosting/writable-folders.md).

<!-- /tabs -->

## Export your content

**Manage → Export** downloads your posts, pages, groups and users as a zip file, which **Manage → Import** reads on another Chyrp site. It moves content between sites, but it isn't a backup: your settings and uploaded files aren't in it, nor everything that modules keep, such as categories. See [Import and export](../managing/import-and-export.md).

## Check your backups

Once in a while, restore a backup into a throwaway site, on your computer or in a folder of your web space, and look at it. That's how you know it's complete.

Related: [Upgrade Chyrp](upgrade.md), [Move to a new host or address](move.md)
