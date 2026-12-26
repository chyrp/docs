---
title: Upgrade Chyrp
description: 'Update a Chyrp 2.x site to the latest release: back up, replace the files, run the upgrader, or do it all from a terminal.'
checked: 2.19.0
---

# Upgrade Chyrp

Each Chyrp release fixes problems, and many fix security problems. Upgrading means replacing Chyrp's files with the new ones, keeping your own, and running the upgrader. It takes about a quarter of an hour.

This page is for sites on Chyrp 2.6 or newer. For older sites, see [Upgrade an old site](upgrade-an-old-site.md).

## Know when a release is out

The admin checks GitHub for a new release once a day and says so at the top of its pages: "Chyrp vX.Y.Z is available, you have vX.Y.Z." **Learn More** opens the new release's notes, with buttons to download it and to open its release page. The check is on unless you turned off **Check for Updates?** under **Settings → General**.

Your version is at the bottom of every admin page, such as "v2.19.0". All releases are on the [releases page](https://github.com/chyrp/chyrp/releases).

## Before you start

1. Read the release notes of every version between yours and the new one. They're in the changelog, `CHANGELOG.md`, and on the releases page. Look for a part called **Upgrading**: some releases need a step of their own.
2. [Back up your site](backups.md): the database and the whole Chyrp folder.
3. Find your security key. Open `includes/config.yaml.php` in a text editor or your host's file manager and copy the value after `secure_hashkey:`, a string of 32 letters and digits. The upgrader asks for it.

## Upgrade

1. Download the new release and check the download, as [Install Chyrp](../start/install.md#1-download-chyrp) describes.
2. Copy these from your site to a safe place, as they are yours and not part of the release:
    - Your configuration file. In Chyrp 2.6 and later, that's `includes/config.yaml.php`.
    - The `uploads/` folder.
    - Themes, modules and feathers that didn't come with Chyrp: their folders in `themes/`, `modules/` and `feathers/`.
    - Your own `favicon.ico`, if you replaced Chyrp's.
    - `.htaccess` in Chyrp's folder, if you added rules of your own to it.
3. Under **Extend → Modules** and **Extend → Feathers**, disable the modules and feathers that didn't come with Chyrp. Click **Disable**, and if Chyrp asks, keep their data.
4. Delete Chyrp's files from your site and upload the new ones in their place, as for a new install.
5. Put back what you kept:
    - `config.yaml.php` into `includes/`.
    - Your uploaded files into `uploads/`. Keep the `uploads/.htaccess` that comes with the release.
    - Your own themes, modules and feathers into their folders.
    - Your `favicon.ico` and `.htaccess`.
6. Open `upgrade.php` in your browser, such as `https://example.com/upgrade.php`, and run the upgrader as described below.
7. Enable your own modules and feathers again, then run `upgrade.php` once more. It also runs their upgrade tasks.
8. Delete `install.php` and `upgrade.php`. The next release brings them back.
9. Open your site and the admin, and check that everything is there.

> [!TIP]
> If you upload with FTP, make sure your FTP program shows hidden files, so that the new `uploads/.htaccess` and `includes/caches/.htaccess` go up too.

## The upgrader

The upgrader first asks you to make sure you're ready.

![The upgrader's first screen, "Halt!", with the field for the security key and the "Upgrade me!" button.](../images/upkeep/upgrade/upgrader-halt.webp)

1. Paste your security key, the `secure_hashkey` value, into the field.
2. Click **Upgrade me!**.

If the key is wrong, the upgrader says "That is not this site's security key." Copy the value again: only the letters and digits after `secure_hashkey:`, without quotation marks.

If the upgrader shows **Add a key first**, the configuration file has no `secure_hashkey`. Add the line it shows, save the file and click **Reload**. See [Upgrade an old site](upgrade-an-old-site.md#upgrade).

The upgrader then lists each task it did, each with **success!** or **failed!**, and ends with **Done!**. Only the tasks your site needs are listed: from one release to the next, that's often a line or two, or none. Under the list:

- **What now?** says to look for failed tasks, to run the upgrader again for modules and feathers that have upgrade tasks, and to delete `upgrade.php` when you're done.
- **Tips** link to **General Settings** and **Manage Groups**, to check your time zone and the permissions.
- **All done!** takes you to your site.

The upgrader only does what is left to do. Running it again is safe, and is the way to finish a task that failed after you fixed its cause.

### When a task fails

The line under a failed task says what to do. The common ones:

| The upgrader says | What to do |
| --- | --- |
| Connecting to the database... failed! | The upgrader couldn't reach the database and did none of its database tasks. The message under it comes from the database. Check that the database server runs, and the host, user and password under `sql:` in `includes/config.yaml.php`, then run `upgrade.php` again. |
| These URLs belong to more than one post (by ID). | Two posts have the same slug. Change all but one under **Manage → Posts** (**Edit**, then **More Options**), then run `upgrade.php` again. The same goes for pages under **Manage → Pages**. |
| These e-mail addresses belong to more than one user. | Change or delete those users under **Manage → Users**, then run `upgrade.php` again. |
| These logins differ only in letter case. | Change all but one of them under **Manage → Users**, then run `upgrade.php` again. |
| Try creating the file and/or CHMODding it to 777 temporarily. | The upgrader couldn't write `.htaccess`. Make Chyrp's folder or the file writable for a moment, run the upgrader, and make it read-only again. See [Folders Chyrp writes to](../hosting/writable-folders.md). |

### "Appending to .htaccess file"

On Apache, the upgrader looks for its own rewrite rules in `.htaccess` and adds them if they aren't there. The installer writes a slightly different version, so the first upgrade after installing adds a second block. Both blocks work together; you can leave them.

## Upgrade with a terminal

On your own server, the same steps look like this. The example keeps the old site in `chyrp.old` until the new one works:

```sh
cd /var/www
curl -LO https://github.com/chyrp/chyrp/releases/download/v2.19.0/chyrp-2.19.0.tar.gz
curl -LO https://github.com/chyrp/chyrp/releases/download/v2.19.0/chyrp-2.19.0.tar.gz.sha256
sha256sum -c chyrp-2.19.0.tar.gz.sha256

mv chyrp chyrp.old
tar -xzf chyrp-2.19.0.tar.gz        # unpacks into chyrp/

cp chyrp.old/includes/config.yaml.php chyrp/includes/
rsync -a --exclude .htaccess chyrp.old/uploads/ chyrp/uploads/
rm chyrp/install.php
```

`--exclude .htaccess` keeps the new `uploads/.htaccess` from the release.

Then copy `.htaccess`, if you have one, and your own themes, modules and feathers from `chyrp.old`, give the web server its folders back as in [Folders Chyrp writes to](../hosting/writable-folders.md), and open `upgrade.php`.

From Chyrp 2.23 on, you can run the upgrader in the terminal too, as the web server's user, without the security key:

```sh
cd chyrp
sudo -u www-data php upgrade.php
```

See [Install and upgrade from the command line](../start/command-line.md#upgrade). A site in Docker upgrades itself when you pull a newer image: see [Run Chyrp with Docker](../hosting/docker.md#upgrade).

When the site works, delete `chyrp.old`.

## If something goes wrong

- **A blank page or an error after copying the files:** run `upgrade.php`. Until it has run, the site may show errors.
- **"Template Missing":** the theme the site used isn't there. Put your theme's folder back into `themes/`, or choose another theme under **Extend → Themes**.
- **The admin looks broken:** your browser still has the old styles. Reload the page, or empty the browser's cache.
- **Groups can't do what they could before:** a release may have added permissions. Tick them under **Manage → Users → Groups**. See [Groups and permissions](../people/groups.md).
- **You want the old version back:** restore the backup of the database and the folder, as [Back up your site](backups.md) describes.

Related: [Upgrade an old site](upgrade-an-old-site.md), [Back up your site](backups.md)
