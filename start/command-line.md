---
title: Install and upgrade from the command line
description: Install Chyrp with php install.php and upgrade it with php upgrade.php, from options or CHYRP_ environment variables, without a browser.
since: 2.23
checked: 2.23.0
---

# Install and upgrade from the command line

`php install.php` installs Chyrp from a terminal, with the same steps and the same result as the installer's form. `php upgrade.php` runs the upgrader, modules and feathers included. Use them in scripts, hosting control panels, containers and server images. Both run only from the command line: a visit to `install.php` or `upgrade.php` in a browser gets the usual form.

For Chyrp in a container, the [Docker image](../hosting/docker.md) runs both for you.

## Before you install

Do the first steps of [Install Chyrp](install.md) as usual:

1. [Download Chyrp](install.md#1-download-chyrp) and put its files where the site will be.
2. [Create a database](install.md#2-create-a-database), or for SQLite a folder for its file.
3. [Let the web server write](install.md#4-let-the-web-server-write) to `includes/`, `includes/caches/`, `uploads/` and the main folder.

Then run the installer in Chyrp's folder, as the user the web server runs as, so that the web server can change the files the installer writes. That user is often `www-data`; on some systems it's `nginx` or `apache`.

## Install

```sh
cd /var/www/chyrp
sudo -u www-data php install.php \
    --db-adapter=mysql --db-host=localhost --db-name=chyrp --db-user=chyrp --db-password-file=/run/secrets/db \
    --site-url=https://example.com --site-name="My Blog" --admin-email=you@example.com --admin-password=generate
```

When it's done, it says `Chyrp is installed at https://example.com.` Then delete `install.php`, as after the form.

`php install.php --help` lists every option and its default.

### The options

| Option | What to give | Default |
| --- | --- | --- |
| `--db-adapter` | `mysql`, `mariadb`, `pgsql` or `sqlite`. Required. | |
| `--db-host` | The database server. | `localhost` |
| `--db-port` | Its port. | the database's usual port |
| `--db-name` | The database's name. For SQLite, the path of the database file, best outside the web root. Required. | |
| `--db-user` | The database user. | |
| `--db-password` | That user's password. | |
| `--db-password-file` | A file to read the password from, instead of `--db-password`. | |
| `--db-prefix` | Put before each table's name, for a database that holds other software's tables too. | none |
| `--site-url` | The site's address, starting with `http://` or `https://`, such as `https://example.com/blog`. Required. | |
| `--site-name` | The site's name. | My Awesome Site |
| `--site-description` | One sentence about the site. | none |
| `--site-email` | The site's e-mail address. | `--admin-email` |
| `--timezone` | The site's time zone, such as `Europe/Berlin`. | PHP's `date.timezone`, or Atlantic/Reykjavik, which is UTC |
| `--admin-login` | The first user's username. This user is in the Admin group. | `admin` |
| `--admin-email` | The first user's e-mail address. | `--site-email` |
| `--admin-password` | The first user's password, or `generate`. Required. | |
| `--admin-password-file` | A file to read the password from, instead of `--admin-password`. | |

Give `--site-email`, `--admin-email` or both. For SQLite, the host, user, password and port are ignored.

### A password made for you

`--admin-password=generate` makes a random password of 24 letters and digits and prints it once, at the end:

```text
Chyrp is installed at https://example.com.
Password for admin: …
```

Keep it somewhere safe. No other password is ever printed.

### Environment variables and files

Every option can be an environment variable instead: `CHYRP_` and the option's name in capitals, with underscores for the hyphens, such as `CHYRP_DB_HOST` for `--db-host`. An option on the command line wins over the variable.

```sh
export CHYRP_DB_ADAPTER=sqlite
export CHYRP_DB_NAME=/var/lib/chyrp/site.db
export CHYRP_SITE_URL=https://example.com
export CHYRP_ADMIN_EMAIL=you@example.com
export CHYRP_ADMIN_PASSWORD=generate
sudo -E -u www-data php install.php
```

The two passwords can also come from files, so that they don't show in the list of running programs or in the shell's history: `--db-password-file` and `--admin-password-file`, or `CHYRP_DB_PASSWORD_FILE` and `CHYRP_ADMIN_PASSWORD_FILE`. A line break at the end of the file isn't part of the password.

### When it stops

The installer writes why it stopped on stderr, and its exit status says what kind of problem it was:

| Exit status | Meaning |
| --- | --- |
| 0 | Chyrp is installed. |
| 1 | The install stopped part way. |
| 2 | An option is missing or wrong, such as an unknown database adapter, an address without `http://` or `https://`, or a password file it can't read. |
| 3 | Chyrp is installed here already. |
| 4 | PHP or the folder doesn't meet the requirements, such as a folder the installer can't write to, or a database whose PHP extension is missing. |
| 5 | The database can't be reached. |

The messages are the same as the form's; [If the installer stops](install.md#if-the-installer-stops) says what to do about each. After status 1, empty the database before you try again, as in [Start over](install.md#start-over).

## Upgrade

Replace the files as in [Upgrade Chyrp](../upkeep/upgrade.md#upgrade). Then, instead of opening `upgrade.php` in a browser, run it in Chyrp's folder, as the user the web server runs as:

```sh
cd /var/www/chyrp
sudo -u www-data php upgrade.php
```

It runs every task of the browser's upgrader, those of the enabled modules and feathers included, without asking for the security key. It prints each task with its result and ends with `Done!`. Like the browser's upgrader, it does only what is left to do, so running it again is safe.

Enable your own modules and feathers again afterwards, then run `php upgrade.php` once more for their upgrade tasks. Delete `install.php` and `upgrade.php` when you're done.

| Exit status | Meaning |
| --- | --- |
| 0 | Every task succeeded, or there was nothing to do. |
| 1 | A task failed, or Chyrp isn't installed in this folder. |
| 2 | An unknown option. `php upgrade.php` takes none apart from `--help`. |

A task that fails is marked **failed!**, with what to do or the database's own message under it, and at the end the upgrader says how many tasks failed. Fix the cause and run it again: see [When a task fails](../upkeep/upgrade.md#when-a-task-fails).

Next: [A tour of your site](tour.md)
