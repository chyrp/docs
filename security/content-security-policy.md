---
title: A Content Security Policy for Chyrp
description: Send a Content-Security-Policy that only allows your site's own scripts, and what the reCAPTCHA module and the bookmarklet need.
since: 2.22
checked: 2.23.0
---

# A Content Security Policy for Chyrp

A Content Security Policy tells the browser which scripts may run on your pages. With `script-src 'self'`, it runs only script files from your own site. A script someone manages to slip into a page, in a comment or a post for example, is refused.

From Chyrp 2.22, the admin, the Stardust theme and the bundled modules run no inline scripts and have no `javascript:` links, so this policy works on them. This page only sets `script-src`; it doesn't limit styles, pictures or frames.

## Try the policy without enforcing it

Send the policy as `Content-Security-Policy-Report-Only` first. The browser then runs every script as before, and only lists in its console what the policy would have refused.

1. Add the header from [Send the policy from your web server](#send-the-policy-from-your-web-server), with the name `Content-Security-Policy-Report-Only`.
2. Open your site and the admin in a browser with its developer tools open, and use the pages you use every day: write and edit a post, moderate comments, change settings.
3. Look for messages about the Content Security Policy in the console.

No messages means the policy fits your site. Change the header's name to `Content-Security-Policy` to enforce it.

## Send the policy from your web server

<!-- tabs -->

#### Apache

With **mod_headers** on, in the `.htaccess` file in Chyrp's folder or in the site's configuration:

```apache
Header always set Content-Security-Policy "script-src 'self'"
```

#### nginx

In the site's `server` block:

```nginx
add_header Content-Security-Policy "script-src 'self'" always;
```

nginx drops a `server` block's `add_header` lines in a `location` that has `add_header` lines of its own, such as the `nosniff` line for `uploads/` in [Run Chyrp on nginx](../hosting/nginx.md). Repeat the line in such a `location`.

#### Caddy

In the site's block of the Caddyfile:

```caddy
header Content-Security-Policy "script-src 'self'"
```

<!-- /tabs -->

## Allow reCAPTCHA's scripts

The [reCAPTCHA module](../modules/recaptcha.md) loads Google's script on the registration page. With the module on, add Google's two addresses for it, so that the policy in the header reads `script-src 'self' https://www.google.com/recaptcha/ https://www.gstatic.com/recaptcha/`.

## What the policy doesn't cover

- **The bookmarklet.** The **Chyrp!** link next to **Bookmarklet:** on the Write page is a `javascript:` address, because that's how a bookmarklet works. It runs on the page you're reading when you click it, so your site's policy doesn't apply to it. A site with a strict policy of its own may stop it from opening.
- **The installer.** `install.php` has an inline script that hides the fields SQLite doesn't need when you choose it. Under the policy that script doesn't run and the fields stay; SQLite doesn't use them.
- **Other themes and modules.** A theme or module that isn't bundled with Chyrp may still print inline scripts or `onclick` attributes. Try the policy in report-only mode after installing one. The fix belongs in the theme or module: move the script into a file and pass values to it in `data-` attributes.
- **Pages kept by Cacher.** `upgrade.php` clears the pages the Cacher module kept, so none still holds an old inline script. If Cacher keeps its pages in Memcached, click **Clear Cache** under **Settings → Cache** after upgrading.
