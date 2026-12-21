---
title: Run Chyrp on nginx
description: 'An nginx server block for Chyrp with PHP-FPM: clean URLs, Chyrp in a subfolder, and uploads that can''t run as scripts.'
checked: 2.17.0
---

# Run Chyrp on nginx

nginx doesn't read `.htaccess` files, so the rules that Apache takes from Chyrp's `.htaccess` files go into the site's nginx configuration. Chyrp needs two things from it:

- **Clean URLs:** addresses that aren't files go to `index.php`.
- **Uploads that can't run as scripts:** PHP and other scripts in `uploads/` and `includes/caches/` are refused, and uploaded files are sent with `X-Content-Type-Options: nosniff`.

## A server block for Chyrp

This is a complete site for Chyrp at `https://example.com/`, with PHP-FPM. Change the root folder, the server name and the address of PHP-FPM to your own:

```nginx
server {
    listen 80;
    server_name example.com;
    root /var/www/chyrp;
    index index.php;

    # Clean URLs: everything that isn't a file goes to Chyrp.
    location / {
        try_files $uri $uri/ /index.php?$args;
    }

    # Uploaded files are never run as scripts.
    location ^~ /uploads/ {
        add_header X-Content-Type-Options "nosniff" always;
        location ~* \.(php\d*|pht|phtm|phtml|phar|phps|pgif|shtml|shtm|stm|cgi|fcgi|pl|py|rb|sh|asp|aspx|jsp)(\.|$) {
            deny all;
        }
    }

    # Neither are files in Chyrp's cache.
    location ^~ /includes/caches/ {
        location ~* \.(php\d*|pht|phtm|phtml|phar|phps|pgif|shtml|shtm|stm|cgi|fcgi|pl|py|rb|sh|asp|aspx|jsp)(\.|$) {
            deny all;
        }
    }

    location ~ \.php$ {
        try_files $uri =404;
        fastcgi_pass unix:/run/php/php8.3-fpm.sock;
        include fastcgi_params;
        fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
    }
}
```

The `^~` in front of `/uploads/` and `/includes/caches/` makes nginx use those blocks instead of the one that runs PHP, wherever they are in the file.

On Debian and Ubuntu, PHP-FPM's socket is named after its version, such as `/run/php/php8.4-fpm.sock`. Many other setups use `127.0.0.1:9000`.

For HTTPS, add your certificate as for any other site, or let Certbot do it.

After a change, check the configuration and reload nginx:

```sh
sudo nginx -t
sudo systemctl reload nginx
```

## Chyrp in a folder

For Chyrp at `https://example.com/blog/`, put the folder's path into the three blocks:

```nginx
    location /blog/ {
        try_files $uri $uri/ /blog/index.php?$args;
    }

    location ^~ /blog/uploads/ {
        add_header X-Content-Type-Options "nosniff" always;
        location ~* \.(php\d*|pht|phtm|phtml|phar|phps|pgif|shtml|shtm|stm|cgi|fcgi|pl|py|rb|sh|asp|aspx|jsp)(\.|$) {
            deny all;
        }
    }

    location ^~ /blog/includes/caches/ {
        location ~* \.(php\d*|pht|phtm|phtml|phar|phps|pgif|shtml|shtm|stm|cgi|fcgi|pl|py|rb|sh|asp|aspx|jsp)(\.|$) {
            deny all;
        }
    }
```

The `root` stays the web root, the folder that contains `blog/`.

If you keep uploads elsewhere (**Uploads Path** under **Settings → Content**), change `/uploads/` to match.

## The installer and .htaccess

The installer asks for a `.htaccess` file even on nginx, if the web server can't write to Chyrp's folder. nginx doesn't use the file, but the installer stops without it: create an empty `.htaccess` that the web server may write to, or one with the lines the installer shows.

## Check that it works

1. Turn on clean URLs under **Settings → Routes**, as [Clean URLs and post addresses](../settings/clean-urls.md) describes.
2. Open a post. Its address looks like `/2026/12/12/my-post/` and the post appears.
3. Create a file named `test.php` in `uploads/` that contains `<?php echo "runs";`.
4. Open `https://example.com/uploads/test.php`. nginx must answer "403 Forbidden". If the page says "runs", the `/uploads/` block is missing or doesn't match your folder.
5. Delete `test.php`.

## When something goes wrong

- **"404 Not Found" from nginx for every post:** the `try_files` line is missing, or its path doesn't match Chyrp's folder.
- **Every page downloads as a file, or shows PHP code:** the `\.php$` block is missing or points to the wrong PHP-FPM address.
- **"502 Bad Gateway":** PHP-FPM isn't running, or `fastcgi_pass` names the wrong socket.

See also ["Not found" with clean URLs](../troubleshooting/not-found.md) and [A blank page or "500"](../troubleshooting/blank-page.md).

Related: [Apache](apache.md), [Caddy](caddy.md), [Folders Chyrp writes to](writable-folders.md)
