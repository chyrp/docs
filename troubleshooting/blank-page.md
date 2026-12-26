---
title: A blank page or "500"
description: 'Fix a white page or HTTP 500 error in Chyrp: find the PHP error in the log, then fix the module, settings, database or PHP version.'
checked: 2.19.0
---

# A blank page or "500"

A white page, or a browser message such as "HTTP ERROR 500", means PHP stopped with an error before Chyrp could show anything. Most servers keep the error out of the page and write it to a log. Read the log first: it names the file and line that failed.

## Find the error message

1. Open your PHP error log.
    - **Shared hosting:** look for **Error log**, **Logs** or **PHP errors** in your hosting panel. Some hosts write a file named `error_log` into the folder of the script that failed.
    - **Your own server:** PHP-FPM writes to the log set by `error_log` in its pool settings, often in `/var/log/php*-fpm.log`. With Apache, look in `/var/log/apache2/error.log` (Debian, Ubuntu) or `/var/log/httpd/error_log` (Red Hat, Fedora). With nginx, look in `/var/log/nginx/error.log`.
2. Load the broken page again, so the newest line in the log is about it.
3. Read the last lines. A typical one looks like this:

```text
PHP Parse error:  syntax error, unexpected identifier "is" in /var/www/blog/modules/markdown/markdown.php on line 12
```

The path tells you where to look: `modules/` or `feathers/` means a module or feather, `themes/` a theme, `includes/` Chyrp itself.

> [!TIP]
> If you can't find a log, show errors on the page for a moment: put `display_errors = On` in `php.ini`, or in a file named `.user.ini` in Chyrp's folder if your host runs PHP-FPM or CGI. Load the page, note the message, and set it back to `Off`. The message shows file paths to every visitor while it's on.

## Fix the cause

### A module, feather or theme has an error

The log names a file under `modules/`, `feathers/` or `themes/`. This happens most often right after you enabled or updated an extension, or edited a template.

Switch the extension off without the admin, as [A theme or module broke the site](broken-extension.md) shows. Your site comes back at once.

### The settings file is damaged

Chyrp shows a plain page with this text, with status 500:

```text
Chyrp can't read its settings.

The file includes/config.yaml.php is empty or damaged. Correct it, or put back a copy from your backup.
```

`includes/config.yaml.php` holds every setting of your site, as YAML. It gets damaged when an upload is cut off, the disk is full, or an edit breaks the YAML.

1. Put back `includes/config.yaml.php` from your [backup](../upkeep/backups.md), or open it in a text editor.
2. Check that the first line is exactly this:

    ```php
    <?php header("Status: 403"); exit("Access denied."); ?>
    ```

3. Check the YAML below it: one setting per line, `name: value`, lists indented with two spaces and a dash, no tabs.
4. Save the file and load your site again.

If you have no copy and can't repair the file, make a new one:

1. Unpack the same Chyrp release into a temporary folder and run its installer with a new, empty SQLite database.
2. Copy the new `includes/config.yaml.php` over your damaged one.
3. In the copy, change the `sql:` settings to your own database's, and `url` and `chyrp_url` to your site's address.
4. Log in, set your settings again under **Settings**, and enable your modules and feathers again under **Extend**. Their data is still in your database.
5. Delete the temporary folder.

> [!WARNING]
> Don't run the installer on your site's own database to get a new settings file. It keeps your posts and users, but leaves the default and guest groups unset, and visitors then see **You are not allowed to view this site.**

### Chyrp can't reach its database

Chyrp shows its own error page titled **Database Error**, with the database's message under it. For SQLite, a wrong path or a missing folder looks like this:

```text
SQLSTATE[HY000] [14] unable to open database file
```

The database settings are under `sql:` in `includes/config.yaml.php`:

```yaml
sql:
  host: localhost
  username: blog
  password: the-database-password
  database: blog
  prefix: ~
  adapter: mysql
```

- **MySQL, MariaDB or PostgreSQL:** check that the database server is running and that `host`, `username`, `password` and `database` match what your host or database panel shows. A host that moved your database to another server gives you a new `host`.
- **A database server on a port of its own:** add a line `port:` under `sql:` with the number, such as `port: 3307`. MySQL and MariaDB use it from Chyrp 2.23 on; before, only PostgreSQL did.
- **SQLite:** `database` is the full path of the database file. After a move to another server or folder, change it to the new path. The web server must be able to write to the file and to its folder; see [Chyrp can't write its files](cant-write-files.md#the-sqlite-database).

Save the file and reload the page.

### PHP is too old

Chyrp 2.19 needs PHP 8.3 or newer. On an older PHP, the page says:

```text
Chyrp requires PHP 8.3 or newer.
```

Choose a newer PHP version in your hosting panel, or ask your host. See [Requirements](../start/requirements.md).

### Apache says "500 Internal Server Error"

Apache's own error page, not Chyrp's, comes from the server settings. Its error log says why:

- `Request exceeded the limit of 10 internal redirects due to probable configuration error.` The `RewriteBase` line in Chyrp's `.htaccess` names another folder than the one Chyrp is in, usually after a move. Change it to Chyrp's folder: `RewriteBase /` at the top of the site, `RewriteBase /blog/` in a `/blog/` folder.
- `.htaccess: Require not allowed in <FilesMatch> context`, for every address under `/uploads/`. Apache doesn't let `uploads/.htaccess` use `Require`. Allow it with `AllowOverride FileInfo AuthConfig` (or `AllowOverride All`) for Chyrp's folder, as [Apache](../hosting/apache.md) shows.

After you change Apache's settings, reload Apache.

Next: ["Not found" with clean URLs](not-found.md)
