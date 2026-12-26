---
title: Install Chyrp
description: Download Chyrp or get it with Composer, create a database, upload the files and run the installer, with each field explained.
checked: 2.19.0
---

# Install Chyrp

Installing takes about ten minutes: download Chyrp, put its files on your web space, create a database and fill in one form. Check the [Requirements](requirements.md) first.

To install from a terminal instead of the form, see [Install and upgrade from the command line](command-line.md). To run Chyrp in a container, see [Run Chyrp with Docker](../hosting/docker.md).

## 1. Download Chyrp

1. Open the [releases page](https://github.com/chyrp/chyrp/releases) on GitHub.
2. Under the latest release, download `chyrp-X.Y.Z.zip`, or `chyrp-X.Y.Z.tar.gz` if you prefer.
3. Download the `.sha256` file next to it as well.

### Check the download

The `.sha256` file holds the checksum of the archive. Put both files in one folder, open a terminal there, and run:

<!-- tabs -->

#### macOS

```sh
shasum -a 256 -c chyrp-2.19.0.zip.sha256
```

#### Linux

```sh
sha256sum -c chyrp-2.19.0.zip.sha256
```

#### Windows

```sh
certutil -hashfile chyrp-2.19.0.zip SHA256
```

Compare the long number it prints with the one in `chyrp-2.19.0.zip.sha256`. They must be the same.

<!-- /tabs -->

On macOS and Linux, `chyrp-2.19.0.zip: OK` means the download is complete and unchanged. If it says `FAILED`, download the archive again.

### Download with Composer {since 2.19}

If [Composer](https://getcomposer.org) is installed on your server, one command downloads the latest release into a new folder, here `blog`:

```sh
composer create-project chyrp/chyrp blog
```

Make that folder your site's web root, or move its contents into the web root. Then go on with [2. Create a database](#2-create-a-database) and skip [3. Upload the files](#3-upload-the-files).

## 2. Create a database

Create an empty database and a database user who may do everything in it. On shared hosting, you do this in your host's control panel; see [Shared hosting](../hosting/shared-hosting.md#2-create-a-database). On your own server:

<!-- tabs -->

#### MySQL and MariaDB

```sql
CREATE DATABASE chyrp CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'chyrp'@'localhost' IDENTIFIED BY 'a long password';
GRANT ALL PRIVILEGES ON chyrp.* TO 'chyrp'@'localhost';
```

#### PostgreSQL

```sql
CREATE USER chyrp WITH PASSWORD 'a long password';
CREATE DATABASE chyrp OWNER chyrp;
```

The user must own the database: the installer creates a few functions in it, such as `year()` and `month()`, that Chyrp uses for its archive.

#### SQLite

Nothing to create. Choose a folder for the database file **outside your web root**, so that nobody can download it, and let the web server write to it:

```sh
mkdir /var/lib/chyrp
chown www-data /var/lib/chyrp
```

Use the web server's own user instead of `www-data` if it has another name, such as `nginx` or `apache`. The installer creates the file in that folder.

<!-- /tabs -->

Note the database name, the user and the password. The installer asks for them.

## 3. Upload the files

1. Unpack the archive. It contains one folder, `chyrp`, with Chyrp's files in it.
2. Upload the **contents** of that folder to your web space: for a site at `https://example.com/`, into the web root, often called `public_html`, `htdocs` or `www`.

To run Chyrp in a folder of your site, such as `https://example.com/blog/`, upload the contents into that folder instead.

Hidden files belong to Chyrp too: `uploads/.htaccess` and `includes/caches/.htaccess` stop uploaded files from running as scripts on Apache. If your FTP program hides files whose names start with a dot, turn on "Show hidden files" before you upload.

## 4. Let the web server write

The web server needs to write to these folders:

- `includes/`, where the installer writes the configuration file, `config.yaml.php`.
- `includes/caches/`, for templates and thumbnails.
- `uploads/`, for uploaded files.
- The main folder, where the installer writes the `.htaccess` file for clean URLs on Apache. If it can't write there and there's no `.htaccess` yet, the installer stops and shows the lines to put into that file. Create it, on any web server: see [If the installer stops](#if-the-installer-stops).

On many shared hosts this is already the case. If not, see [Folders Chyrp writes to](../hosting/writable-folders.md).

## 5. Run the installer

Open `install.php` in your browser, for example `https://example.com/install.php`. The installer is one page with three parts.

![The installer, before anything is filled in: Database Setup, Website Setup and Admin Account.](../images/start/install/installer-empty.webp)

### Database Setup

| Field | What to enter |
| --- | --- |
| **Adapter** | Your database: MySQL (for MySQL and MariaDB), SQLite 3 or PostgreSQL. MySQL is chosen at first. Only databases whose PHP extension is installed are listed. |
| **Host** | The database server's address. "localhost" is right on most hosts. Some hosts give you another name in their panel. |
| **Username** | The database user. |
| **Password** | That user's password. |
| **Database** | The database's name. For SQLite, the full path of the file to create, such as `/var/lib/chyrp/site.db`. |
| **Table Prefix** | Optional. Something like `chyrp_`, if the database also holds tables of other software. Chyrp then starts the name of each of its tables with it. |

When you choose **SQLite 3** under **Adapter** (1), the Host, Username, Password and Table Prefix fields disappear, and **Database** (2) asks for the full path.

![The installer filled in for SQLite, with the Adapter (1) and the database file (2) marked.](../images/start/install/installer-sqlite.webp)

### Website Setup

| Field | What to enter |
| --- | --- |
| **Site Name** | Your site's name, shown at the top of every page and in the browser's tab. It says "My Awesome Site" until you change it. |
| **Description** | Optional. One sentence about your site. Stardust+ shows it under the name, and search engines may show it too. |
| **What time is it?** | Your time zone. Each entry shows the current time there: pick the one that shows your time. Chyrp suggests the server's time zone, or Atlantic/Reykjavik, which is UTC, if the server has none. |

You can change all three later under **Settings → General**.

### Admin Account

| Field | What to enter |
| --- | --- |
| **Username** | The name you log in with. It says "admin" at first. A name of your own is harder to guess. |
| **Password** and **Password (again)** | A long password, twice. |
| **E-Mail Address** | Your address. You can also log in with it, and Lost Password sends its links there. |

Click **Install! →**.

## 6. Delete install.php

The installer says "Done!" and lists what to do next.

![The installer's last screen, saying that Chyrp has been installed.](../images/start/install/installer-done.webp)

1. Delete `install.php` from your web space.
2. Click **Take me to my site! →**.

The installer refuses to run on a site that is already installed, and says "Already Installed". Delete the file all the same: every upgrade brings it back, and a site has no use for it.

If the "Done!" page also says "CHMOD `/includes/caches` to 777", the web server can't write to `includes/caches/`. Make that folder writable as shown in [Folders Chyrp writes to](../hosting/writable-folders.md); 777 isn't necessary.

## 7. Log in

1. On your site, click **Log In** in the sidebar, or open `/?action=login`, such as `https://example.com/?action=login`.
2. Enter your username or e-mail address, and your password.
3. Click **Admin** in the bar at the top of the site, or open `/admin/`.

## What a new site has

The installer sets your site up like this. Each of these is a setting you can change:

- The theme is Stardust+.
- Only the Text feather is on, and no module. Comments, tags and categories are modules: turn on what you want under **Extend → Modules**. See [Add features with modules and feathers](../appearance/modules-and-feathers.md).
- Clean URLs are off, so a post's address looks like `/?action=view&url=my-post`. To turn them on, see [Clean URLs and post addresses](../settings/clean-urls.md). Your web server has to be ready for them first: see [Apache](../hosting/apache.md), [nginx](../hosting/nginx.md) or [Caddy](../hosting/caddy.md).
- Visitors can't register. See [User settings](../settings/users.md).
- Your account is in the Admin group. There are four more groups: Member, Friend, Banned and Guest. See [Groups and permissions](../people/groups.md).
- New posts are public when you publish them.
- The admin checks once a day whether a new Chyrp release is out, and tells you on its pages.

A tour of the site and the admin is next: [A tour of your site](tour.md).

## If the installer stops

The installer lists what's wrong at the top of the page, in red. Fix it and click **Install! →** again: what you entered is kept.

| The installer says | What to do |
| --- | --- |
| Chyrp's includes directory is not writable by the server. | Let the web server write to `includes/`. See [Folders Chyrp writes to](../hosting/writable-folders.md). |
| STOP! Before you go any further, you must create a .htaccess file in Chyrp's install directory and put this in it: | The web server can't write to the main folder. Create a file named `.htaccess` there with the lines the installer shows, or make an empty `.htaccess` the server can write to. On nginx and Caddy the file isn't used, but the installer still asks for it. |
| Could not connect to the specified database: | The host, user, password or database name is wrong, or the user has no rights to the database. The message under it comes from the database and says which. |
| SQLite database file could not be created. | The web server can't write to the folder you gave under **Database**. Check the path, and that the folder exists and is writable. |
| Please enter a name for your website. | Fill in **Site Name**. |
| Please enter a username for your account. | Fill in **Username** under Admin Account. |
| Password cannot be blank. / Passwords do not match. | Enter the same password in both fields. |
| E-Mail address cannot be blank. | Fill in **E-Mail Address**. |
| Chyrp requires PHP 8.3 or newer. | Choose a newer PHP version in your hosting panel, or ask your host. |
| Already Installed | Chyrp is installed already. To start over on purpose, see below. |

## Start over

The installer runs only on a site that isn't installed. To install again from scratch:

1. Delete `includes/config.yaml.php`.
2. Empty the database: drop all its tables, or for SQLite delete the database file.
3. Open `install.php` again. Upload it again first if you deleted it.

> [!WARNING]
> This deletes everything on the site: posts, pages, users and settings. [Back up your site](../upkeep/backups.md) first if there's anything to keep.

Next: [A tour of your site](tour.md)
