---
title: Run Chyrp on Apache
description: 'Configure Apache for Chyrp: mod_rewrite and .htaccess for clean URLs, uploads that can''t run as scripts, and setups without .htaccess.'
checked: 2.19.0
---

# Run Chyrp on Apache

Chyrp works on Apache with PHP, as `mod_php` or through PHP-FPM. Three `.htaccess` files do the server's part of the work:

| File | What it does |
| --- | --- |
| `.htaccess` in Chyrp's folder | Sends addresses that aren't files to `index.php`, for [clean URLs](../settings/clean-urls.md). The installer writes it. |
| `uploads/.htaccess` | Stops scripts in `uploads/` from running, and tells browsers to use the file type the server sends. It comes with Chyrp. |
| `includes/caches/.htaccess` | Stops scripts in `includes/caches/` from running. It comes with Chyrp. |

For them to work, Apache needs two modules and permission to read the files.

## The modules

- **mod_rewrite**, for clean URLs.
- **mod_headers**, for the `X-Content-Type-Options: nosniff` header on uploaded files. Without it, that line is skipped.

On Debian and Ubuntu, turn them on and restart Apache:

```sh
sudo a2enmod rewrite headers
sudo systemctl restart apache2
```

On shared hosting they're almost always on already.

## Let Apache read the .htaccess files

`AllowOverride` decides what `.htaccess` files may do. Chyrp's files need `FileInfo` for the rewrite rules and the header, and `AuthConfig` for refusing scripts. `All` covers both. In your site's configuration:

```apache
<VirtualHost *:80>
    ServerName example.com
    DocumentRoot /var/www/chyrp

    <Directory /var/www/chyrp>
        AllowOverride FileInfo AuthConfig
        Require all granted
    </Directory>
</VirtualHost>
```

With less, part of it silently stops working:

| `AllowOverride` | Clean URLs | Scripts in `uploads/` |
| --- | --- | --- |
| `None` | "Not Found" for every post | **Run** |
| `FileInfo` only | Work | Every file in `uploads/` gives "500 Internal Server Error" |
| `FileInfo AuthConfig` or `All` | Work | Refused with "403 Forbidden" |

## The .htaccess file the installer writes

If the web server may write to Chyrp's folder, the installer creates this `.htaccess`:

```apache
<IfModule mod_rewrite.c>
RewriteEngine On
RewriteBase /
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^.+$ index.php [L]
</IfModule>
```

`RewriteBase` is the path of Chyrp's folder: `/` for a site at `https://example.com/`, and `/blog/` for one at `https://example.com/blog/`.

If the installer can't write the file, it shows these lines and asks you to create it. If an `.htaccess` is already there, it adds them at the end.

The upgrader checks the file too, and adds a block with one more line if it doesn't find its own version:

```apache
RewriteRule ^.+\.twig$ index.php [L]
```

That line keeps the theme's `.twig` templates from being downloaded. Two blocks in the file work the same as one.

## Without .htaccess files

On your own server you can put the rules into Apache's configuration instead, and leave `AllowOverride None`. Apache then doesn't look for `.htaccess` files at all:

```apache
<VirtualHost *:80>
    ServerName example.com
    DocumentRoot /var/www/chyrp

    <Directory /var/www/chyrp>
        AllowOverride None
        Require all granted

        RewriteEngine On
        RewriteCond %{REQUEST_FILENAME} !-f
        RewriteCond %{REQUEST_FILENAME} !-d
        RewriteRule ^.+$ index.php [L]
        RewriteRule ^.+\.twig$ index.php [L]
    </Directory>

    <Directory ~ "^/var/www/chyrp/(uploads|includes/caches)/">
        <FilesMatch "(?i)\.(php\d*|pht|phtm|phtml|phar|phps|pgif|shtml|shtm|stm|cgi|fcgi|pl|py|rb|sh|asp|aspx|jsp)(\.|$)">
            Require all denied
        </FilesMatch>
        Header set X-Content-Type-Options "nosniff"
    </Directory>
</VirtualHost>
```

Change `/var/www/chyrp` to your folder. If you keep uploads elsewhere (**Uploads Path** under **Settings → Content**), change `uploads` in the second block to match.

## Check that it works

1. Turn on clean URLs under **Settings → Routes**, as [Clean URLs and post addresses](../settings/clean-urls.md) describes.
2. Open a post. Its address looks like `/2026/12/12/my-post/` and the post appears.
3. Create a file named `test.php` in `uploads/` that contains `<?php echo "runs";`.
4. Open `https://example.com/uploads/test.php`. Apache must answer "Forbidden". If the page says "runs", scripts in `uploads/` can run: check `AllowOverride` and that `uploads/.htaccess` is there.
5. Delete `test.php`.

## When something goes wrong

- **"Not Found" for every post with clean URLs on:** mod_rewrite is off, `AllowOverride` is `None`, or the `.htaccess` file is missing. See ["Not found" with clean URLs](../troubleshooting/not-found.md).
- **Pictures and other uploads give "500 Internal Server Error":** Apache doesn't allow what `uploads/.htaccess` asks for. Allow `AuthConfig` as shown above, or move the rules into the configuration and delete `uploads/.htaccess` and `includes/caches/.htaccess`.
- **The `.htaccess` files are missing after uploading Chyrp:** your FTP program left out files whose names start with a dot. Turn on "Show hidden files" and upload them again.

Related: [nginx](nginx.md), [Caddy](caddy.md), [Folders Chyrp writes to](writable-folders.md)
