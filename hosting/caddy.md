---
title: Run Chyrp on Caddy
description: A Caddyfile for Chyrp with PHP-FPM and automatic HTTPS, clean URLs, and uploads that can't run as scripts.
checked: 2.19.0
---

# Run Chyrp on Caddy

Caddy gets HTTPS certificates by itself, and its `php_fastcgi` directive already sends addresses that aren't files to `index.php`, so clean URLs work without extra rules. What you add is the part Chyrp's `.htaccess` files do on Apache: refusing scripts in `uploads/` and `includes/caches/`.

## A Caddyfile for Chyrp

This is a complete site for Chyrp at `https://example.com/`, with PHP-FPM. Change the domain, the root folder and the address of PHP-FPM to your own:

```caddy
example.com {
    root * /var/www/chyrp
    encode

    # Uploaded and cached files are never run as scripts.
    @scripts path_regexp scripts (?i)^/(uploads|includes/caches)/.*\.(php\d*|pht|phtm|phtml|phar|phps|pgif|shtml|shtm|stm|cgi|fcgi|pl|py|rb|sh|asp|aspx|jsp)(\.|/|$)
    error @scripts 403

    header /uploads/* X-Content-Type-Options "nosniff"

    php_fastcgi unix//run/php/php8.3-fpm.sock
    file_server
}
```

Caddy gets the certificate for `example.com` and sends visitors from `http://` to `https://` by itself. For that, the domain's DNS records must point to the server, and ports 80 and 443 must be open to the internet. See [Automatic HTTPS](https://caddyserver.com/docs/automatic-https) in Caddy's documentation.

On Debian and Ubuntu, PHP-FPM's socket is named after its version, such as `/run/php/php8.4-fpm.sock`. With PHP-FPM listening on a port, write `php_fastcgi 127.0.0.1:9000`.

The `/` in `(\.|/|$)` matters on Caddy. `php_fastcgi` runs `uploads/script.php` for an address such as `/uploads/script.php/anything`, so the rule has to refuse that address too.

If you keep uploads elsewhere (**Uploads Path** under **Settings → Content**), change `uploads` in the rule and in the `header` line to match.

After a change, reload Caddy:

```sh
sudo systemctl reload caddy
```

## The installer and .htaccess

The installer asks for a `.htaccess` file if the web server can't write to Chyrp's folder, also on Caddy. Caddy doesn't use the file, but the installer stops without it: create an empty `.htaccess` that the web server may write to, or one with the lines the installer shows.

## Check that it works

1. Turn on clean URLs under **Settings → Routes**, as [Clean URLs and post addresses](../settings/clean-urls.md) describes.
2. Open a post. Its address looks like `/2026/12/12/my-post/` and the post appears.
3. Create a file named `test.php` in `uploads/` that contains `<?php echo "runs";`.
4. Open `https://example.com/uploads/test.php` and `https://example.com/uploads/test.php/x`. Caddy must answer both with an empty page and the status 403. If either says "runs", check the `@scripts` rule.
5. Delete `test.php`.

## When something goes wrong

- **Every page is empty or "502":** PHP-FPM isn't running, or `php_fastcgi` names the wrong socket or address. Caddy's log says which.
- **Pages show PHP code or download:** `php_fastcgi` is missing.

See also ["Not found" with clean URLs](../troubleshooting/not-found.md) and [A blank page or "500"](../troubleshooting/blank-page.md).

Related: [Apache](apache.md), [nginx](nginx.md), [Folders Chyrp writes to](writable-folders.md)
