---
title: '"Not found" with clean URLs'
description: Fix Not Found errors on posts and pages after turning on clean URLs in Chyrp, with the rewrite rules for Apache, nginx and Caddy.
checked: 2.19.0
---

# "Not found" with clean URLs

With **Clean URLs?** on, your posts have addresses such as `/2026/12/01/low-tide/` instead of `/?action=view&url=low-tide`. Those folders don't exist on the server: the web server has to hand every such address to Chyrp's `index.php`. When it doesn't, the front page still works, but posts, pages, tags, the archive and the login form all give a **Not Found** page.

## Which "Not Found" do you see?

- **The web server's page**: plain text on a white page, such as "Not Found. The requested URL was not found on this server." (Apache) or "404 Not Found" with "nginx" under it. Chyrp never saw the request. Set up rewriting on the server, below.
- **Your theme's page**: your site's header and sidebar around "Not Found" and "Sorry, but you are looking for something that isn't here." Chyrp got the request but found nothing at that address. See [Your theme's Not Found page](#your-themes-not-found-page).

## Send clean addresses to Chyrp

<!-- tabs -->

#### Apache

Chyrp's installer writes a `.htaccess` file into Chyrp's folder:

```apache
<IfModule mod_rewrite.c>
RewriteEngine On
RewriteBase /
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^.+$ index.php [L]
</IfModule>
```

Apache only follows it when all of these are true:

1. **The file is there.** Some upload tools skip files that start with a dot. Check that `.htaccess` is in Chyrp's folder on the server, next to `index.php`. If it's missing, create it with the lines above.
2. **`mod_rewrite` is on.** Without it, Apache skips the whole block without a word. On Debian and Ubuntu, run `sudo a2enmod rewrite` and reload Apache. On shared hosting it's almost always on.
3. **Apache reads `.htaccess` in that folder.** The `<Directory>` block for your site needs `AllowOverride FileInfo AuthConfig` or `AllowOverride All`. With `AllowOverride None`, Apache ignores the file.
4. **`RewriteBase` names Chyrp's folder.** `/` when Chyrp is at the top of the site, `/blog/` when it's in a `blog` folder. A wrong one gives "500 Internal Server Error" instead of "Not Found".

See [Apache](../hosting/apache.md) for the whole setup.

#### nginx

nginx doesn't read `.htaccess`. Add this to the `server` block of your site, then reload nginx:

```nginx
location / {
    try_files $uri $uri/ /index.php?$args;
}
```

If Chyrp is in a `/blog/` folder, use `location /blog/` and `/blog/index.php?$args`. See [nginx](../hosting/nginx.md) for the whole server block.

#### Caddy

Caddy's `php_fastcgi` directive already sends addresses that aren't files to `index.php`:

```caddy
example.com {
    root * /var/www/blog
    php_fastcgi unix//run/php/php-fpm.sock
    file_server
}
```

If you replaced its built-in `try_files` with your own, make sure the last entry is `index.php`. See [Caddy](../hosting/caddy.md).

<!-- /tabs -->

To test, open a post from your front page. Its address is a clean one, and the post shows inside your theme.

## Turn clean URLs off

If you can't change the server's settings, go back to plain addresses. Your posts keep working at `/?action=view&url=...`.

1. Go to **Settings → Routes**.
2. Clear **Clean URLs?**.
3. Click **Update**.

![The Routes settings, with Clean URLs? ringed.](../images/troubleshooting/not-found/routes-clean-urls.webp)

If you're logged out, you can't get back in this way: the login form sends you to `/login/`, which is one of the addresses that fail. Turn clean URLs off in the settings file instead:

1. Open `includes/config.yaml.php` in a text editor, on the server or in a copy you download.
2. Change `clean_urls: true` to `clean_urls: false`.
3. Save the file, or upload it back.

The login form now posts to `/?action=login`, and you can log in.

## Your theme's Not Found page

Chyrp shows this page when no post, page or other item has the address you opened.

- **You changed the Post View URL.** Every post moves to an address of the new form, and links to the old ones end on this page. Set **Post View URL** under **Settings → Routes** back to what it was, for example `(year)/(month)/(day)/(url)/`, the value a new site starts with. See [Clean URLs and post addresses](../settings/clean-urls.md).
- **You changed a post's slug.** The post's address changes with it. Edit the post and put the old slug back under **Slug**.
- **The post isn't public.** Visitors who may not see a draft, scheduled or private post get this page instead. Log in to check, or see [Drafts, scheduled and private posts](../writing/drafts-and-private-posts.md).

Next: [E-mail isn't sent](email.md)
