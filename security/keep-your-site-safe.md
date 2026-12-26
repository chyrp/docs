---
title: Keep your site safe
description: 'A security checklist for Chyrp sites: upgrades, install files, uploads, HTTPS, the config file, passwords, groups and extensions.'
checked: 2.19.0
---

# Keep your site safe

Most of a site's safety comes from a few habits and a correct server setup. Go through this list after installing, and again after moving to another server.

## Upgrade when a release is out

Many Chyrp releases fix security problems, and each fix is published together with its release, so old versions become easier to attack once a release is out. Security fixes are made only for the latest release.

- Leave **Check for Updates?** ticked under **Settings → General**. The admin then tells you when a new release is out.
- Upgrade soon after a release, as [Upgrade Chyrp](../upkeep/upgrade.md) describes. Read the release notes: some releases ask you to do one more thing after upgrading.

## Delete install.php and upgrade.php

Delete `install.php` after installing. After every upgrade, delete `install.php` and `upgrade.php`: each release brings them back, and a working site has no use for them.

## Make sure uploads can't run as scripts

Anyone who may write posts can upload files, and the web server must never run a script from `uploads/` or `includes/caches/`.

- **Apache:** keep `uploads/.htaccess` and `includes/caches/.htaccess`, which come with Chyrp, and allow them with `AllowOverride FileInfo AuthConfig`. See [Apache](../hosting/apache.md).
- **nginx and Caddy:** they don't read `.htaccess` files. Add the rules to the site's configuration. See [nginx](../hosting/nginx.md) and [Caddy](../hosting/caddy.md).

Each of those pages ends with a test that takes a minute. Run it after every change to the server.

## Use HTTPS

With HTTPS, passwords and the login cookie travel encrypted.

1. Get a certificate for your domain. Most hosts give one free, and Caddy gets one by itself.
2. Under **Settings → General**, change **Chyrp URL**, and **Alternate URL** if you use it, to start with `https://`. See [Move to a new host or address](../upkeep/move.md#only-the-address-changes).
3. Have the web server send visitors from `http://` to `https://`.

On HTTPS, Chyrp marks the login cookie Secure, so the browser never sends it over plain `http://`. Chyrp knows a visit came over HTTPS from the web server's `HTTPS` setting, or from port 443. Behind a proxy or CDN that reaches your server over plain HTTP, the web server has to set `HTTPS` to `on` for those visits; otherwise the cookie isn't marked Secure.

## Keep the configuration file private

`includes/config.yaml.php` holds the database password and the site's security key, `secure_hashkey`.

- The file starts with a line of PHP, so opening it in a browser only shows "Access denied." Leave that first line as it is when you edit the file.
- Never post the file, or the key, in the forum, an issue or a screenshot.
- Keep a SQLite database outside the web folder, where nobody can download it or the files SQLite keeps next to it.
- Keep backups out of the web folder too. See [Back up your site](../upkeep/backups.md).

## Use good passwords

- Give every account its own long password, especially those in the Admin group.
- Choose a username other than `admin` for your own account when installing.
- Changing a password, under **User Controls** or **Manage → Users**, logs that account out everywhere else.
- **Lost Password?** e-mails a link that works once and expires after a day.

## Give each group only what it needs

Under **Manage → Users → Groups**, check what each group may do, and put people in the group that fits them. See [Groups and permissions](../people/groups.md).

- Keep the Admin group to the people who run the site. Its members can change settings, turn modules on and off, and edit the theme with the Theme Editor module.
- For people who write, use a group that may add and edit its own posts, not one with **Change Settings** or **Toggle Extensions**. See [Let someone write for your site](../people/add-a-writer.md).
- Leave registration off under **Settings → Users** unless visitors need accounts. If they do, tick **Activate by email**, enable the reCAPTCHA module, and tick **Enable Recaptcha**. See [User settings](../settings/users.md).
- To lock an account out, move it to the Banned group, or edit it under **Manage → Users** and untick **Approved?**.

## Turn off what you don't use

- **XML-RPC** lets apps post to your site with a username and password. It's off on a new site; sites upgraded from old versions may have it on. Untick **Enable XML-RPC Support** under **Settings → Content** if you don't post from an app.

    ![The Enable XML-RPC Support setting under Settings → Content.](../images/security/keep-your-site-safe/content-xmlrpc.webp)

- **Trackbacks and pingbacks** wait for your approval in **Manage → Comments**, as long as **Hold trackbacks and pingbacks for approval** stays ticked in the comment settings.
- **Modules** you don't use: disable them under **Extend → Modules**.

## Only install extensions you trust

A module, feather or theme runs with the same rights as Chyrp itself: it can read the database and every file Chyrp can. Install extensions only from people you trust, keep them up to date, and remove those you no longer use, from **Extend** and from the server.

## Keep the files read-only

The web server needs to write only to `includes/` with its configuration file, `includes/caches/`, `uploads/` and the SQLite database's folder. Everything else can belong to your own account and stay read-only for PHP. Never make folders writable for everyone with `777`. See [Folders Chyrp writes to](../hosting/writable-folders.md).

## If you found a problem in Chyrp

Report it privately, never in a public issue or the forum. See [Report a security problem](report.md).
