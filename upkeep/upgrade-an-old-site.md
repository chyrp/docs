---
title: Upgrade an old site
description: Bring a Chyrp 1.x or 2.0–2.5 site up to the current release in one upgrade, with its posts, pages, users, groups and passwords.
checked: 2.19.0
---

# Upgrade an old site

A site that still runs Chyrp 1.x or 2.0 to 2.5 can go straight to the current release in one upgrade. Posts, pages, users, groups and passwords come along. The upgrader converts the old configuration files and the database as it goes.

The steps are those of [Upgrade Chyrp](upgrade.md). This page adds what is different for old sites.

## What changes

| | Before | After the upgrade |
| --- | --- | --- |
| PHP | PHP 5 or 7 | PHP 8.3 or newer |
| Configuration | `includes/config.php` and `includes/database.php` (1.x), or `config.yml.php` and `database.yml.php` | One file, `includes/config.yaml.php`. The upgrader writes it and deletes the old ones. |
| Passwords | MD5 (1.x) or phpass (2.x) | They keep working. Chyrp stores an MD5 password in its current form the first time its owner logs in. |
| Theme | Firecrest, or 1.x's default | Stardust+, unless Firecrest's folder is still there. Other themes made for old versions need changes before they work. |
| Time zone | A time offset (1.x) | A time zone. Sites without one get America/New_York: set your own under **Settings → General**. |
| Uploads folder | `upload/` (1.x) | `uploads/` |
| Text on MySQL | utf8 | utf8mb4, so emoji work. The upgrader converts Chyrp's tables. |
| Modules | Extension Manager, Dropbox, Cascade | Extension Manager and Dropbox are turned off and deleted. Cascade's setting moves to **Settings → Content** as **Next Page**. |

## Before you start

1. **Back up everything:** the database and the whole folder. See [Back up your site](backups.md). Keep the backup until the new site has run for a while.
2. **Check the PHP version your host offers.** The old Chyrp doesn't run on PHP 8, and the new one doesn't run on PHP 5 or 7. Switch the PHP version at the same time as you replace the files.
3. **Check the database extension.** 1.x sites use MySQL. On the new PHP, the MySQLi extension must be there. See [Requirements](../start/requirements.md).
4. **Disable third-party modules and feathers** in the old admin, if it still works. Note which ones you used, to look for current versions on [Extend](https://chyrp.net/extend/) afterwards.

## Upgrade

1. Copy your configuration files out of `includes/`. Depending on the version, they are any of: `config.php`, `database.php`, `config.yml.php`, `database.yml.php`, `config.yaml.php`, `database.yaml.php`.
2. Add a key first, if your configuration has none. The upgrader asks for the `secure_hashkey` value and doesn't run without one. Sites from before Chyrp 1.1.3 have no `secure_hashkey` line. In the copy of `config.yml.php` or `config.yaml.php`, add this line, with a long random text of letters and digits instead of `your-key`:

    ```yaml
    secure_hashkey: your-key
    ```

    In a `config.php`, add it inside `class Config`, next to the other `var` lines:

    ```php
    var $secure_hashkey = "your-key";
    ```

3. Copy your uploaded files: the folder `upload/` (1.x) or `uploads/` (2.x).
4. Delete the old Chyrp files and upload the new release, as for a new install. Switch PHP to 8.3 or newer now.
5. Put the configuration files back into `includes/`, all of them, with their old names.
6. Put your uploaded files into `uploads/`, also those that were in `upload/`. Keep the `uploads/.htaccess` from the release.
7. Open `upgrade.php` in your browser.
8. Enter the `secure_hashkey` value from your configuration file. If the upgrader shows **Add a key first** instead, the file it names has no key yet: add the line it shows, save the file and click **Reload**.
9. Click **Upgrade me!**.
10. Delete `install.php`.

The upgrader's list is long for an old site: it converts the configuration, the groups and permissions, the posts and the users, step by step. Each line ends with **success!** or **failed!**.

## After the upgrade

1. Log in with your old username and password.
2. Under **Settings → General**, check **Chyrp URL** and **What time is it?**, and save.
3. Under **Manage → Users → Groups**, check what each group may do. The upgrader gives new permissions, such as **View Scheduled Posts** and **View Pages**, only to administrators' groups. See [Groups and permissions](../people/groups.md).
4. Under **Settings → Content**, untick **Enable XML-RPC Support** unless you post to your site from an app. Old sites have it on.
5. Under **Extend → Modules**, enable the modules you used before, such as comments and tags, and run `upgrade.php` again: their own upgrade tasks convert their data. Then delete `upgrade.php`.
6. Under **Extend → Themes**, choose your theme. A theme made for an old version may need changes first; Stardust+ works right away.
7. Read the **Upgrading** notes in `CHANGELOG.md` of the releases since yours, for anything that concerns your site.

## When a task fails

Fix what the line under it says and run `upgrade.php` again. It skips what is already done. The most common one on old sites:

> These URLs belong to more than one post (by ID). Change the slugs of all but one under Manage → Posts, then run upgrade.php again.

Old versions let two posts have the same address. Under **Manage → Posts**, edit all but one of the posts listed, give them a new **Slug** under **More Options**, and run the upgrader again.

If the upgrader can't put a table's rows back, it says which file in `includes/` holds them. Delete that file once they are back in the database.

If the upgrader points out `_users.bak.txt` or `_posts.bak.txt`, an earlier upgrade left them in Chyrp's folder, where anyone can open them. Keep a copy outside the site if you still need it, then delete them from the server.

The other messages are in [Upgrade Chyrp](upgrade.md#when-a-task-fails).

## If the site doesn't come back

- **"Config file not found."** The upgrader found no configuration file in `includes/`. Put it back with its old name.
- **"Chyrp requires PHP 8.3 or newer."** PHP is still the old version. Switch it in your hosting panel.
- **Every page says "Template Missing".** Run `upgrade.php`. If the message stays, the site's theme doesn't work with this version: log in to the admin and choose Stardust+ under **Extend → Themes**.
- **You can't log in.** Use **Lost Password?** on the login page, if the site can send e-mail. See [Locked out of the admin](../troubleshooting/locked-out.md).

To go back, restore the backup of the database and the folder, and switch PHP back.

Related: [Upgrade Chyrp](upgrade.md), [Back up your site](backups.md)
