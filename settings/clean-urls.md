---
title: Clean URLs and post addresses
description: Turn on clean URLs, choose what a post's address is made of, and point an address of your own at any part of your site.
checked: 2.17.0
---

# Clean URLs and post addresses

Without clean URLs, every address on your site goes through a question mark: a post is at `/?action=view&url=low-tide-at-the-quay`. With them, the same post is at `/2026/12/01/low-tide-at-the-quay/`, an address readers can read and remember. You set both under **Settings → Routes**.

![The Route settings page with the Clean URLs checkbox, the Post View URL and the list of parts it can use.](../images/settings/clean-urls/route-settings.webp)

## Turn on clean URLs

Clean URLs need your web server to send every address that isn't a file to Chyrp's `index.php`. Apache does that with the `.htaccess` file the installer writes; nginx and Caddy need a line in their configuration first.

1. Set up your web server: [Apache](../hosting/apache.md), [nginx](../hosting/nginx.md) or [Caddy](../hosting/caddy.md).
2. Go to **Settings → Routes**.
3. Tick **Clean URLs?**
4. Click **Update**.
5. Open your site and click a post's title. The post opens at its new address.

If the post shows "Not Found" instead, the server doesn't pass the address on to Chyrp yet. Untick **Clean URLs?**, click **Update**, and see ["Not found" with clean URLs](../troubleshooting/not-found.md).

The old addresses keep working after the change, so links that others shared before don't break.

### Addresses with and without clean URLs

| What | Without clean URLs | With clean URLs |
| --- | --- | --- |
| A post | `/?action=view&url=low-tide` | `/2026/12/01/low-tide/` (from **Post View URL**) |
| A page | `/?action=page&url=about` | `/about/` |
| A sub-page | `/?action=page&url=walks` | `/about/walks/` |
| A month's archive | `/?action=archive&year=2026&month=12` | `/archive/2026/12/` |
| A tag | `/?action=tag&name=harbour` | `/tag/harbour/` |
| Page 2 of the front page | `/?page=2` | `/page/2/` |
| The feed | `/?feed` | `/feed/` |
| Log in | `/?action=login` | `/login/` |

Modules add their own, such as `/category/boats` for Categorize and `/sitemap.xml` for Sitemap.

## Choose a post's address

**Post View URL** is the pattern every post's address follows. It counts only with clean URLs on. The default is `(year)/(month)/(day)/(url)/`.

Write the address after your site's own, using any of these parts and your own text between them:

| Part | What it becomes | Example |
| --- | --- | --- |
| `(year)` | The year the post was written | 2026 |
| `(month)` | Its month | 12 |
| `(day)` | Its day | 01 |
| `(hour)` | Its hour | 09 |
| `(minute)` | Its minute | 45 |
| `(second)` | Its second | 30 |
| `(id)` | The post's number | 214 |
| `(author)` | The author's username | mara |
| `(clean)` | A name made from the title; two posts can share it | low-tide-at-the-quay |
| `(url)` | The post's slug, which is unique | low-tide-at-the-quay-2 |
| `(feather)` | The post's feather | photo |
| `(feathers)` | The feather, plural | photos |

The slug is the post's **Slug** on the Write page, under **More Options**. Chyrp makes one from the title, adding a number when another post has it already.

Some patterns that work well:

- `(year)/(month)/(day)/(url)/`: the default, for a blog with dated posts.
- `(year)/(url)/`: shorter, still dated.
- `(url)/`: the shortest; the address doesn't show when a post was written.
- `(feathers)/(id)/`: by kind of post, such as `/photos/214/`.

To change it:

1. Go to **Settings → Routes**.
2. Type the new pattern into **Post View URL**.
3. Click **Update**.

Every post's address changes at once. Links on your own site follow; links that other sites or readers saved lead to "Not Found". Choose a pattern before you publish much, and keep it.

### Rules for a pattern that works

- **Include `(url)` or `(id)`.** They are the only parts that are unique to one post. With only `(clean)` or dates, two posts can have the same address, and readers only reach one of them.
- **Don't start with a part that can be the name of a folder.** Chyrp's folders `admin`, `includes`, `feathers`, `modules`, `themes` and `uploads` always win. With `(author)/(url)/`, the posts of a user named "admin" lead to the admin.
- **Mind your pages.** With `(url)/`, posts and pages share the same addresses. If a post and a page have the same slug, the post is shown.
- **End with a slash, or don't, and stay with it.** Chyrp follows your choice for every other address too: without a slash at the end of the pattern, `/archive/` becomes `/archive`. A post's address only works exactly as the pattern makes it.

## Point an address of your own at part of your site

Chyrp can show any part of your site at an address you choose: a page as your home page, or your posts under `/blog/`. There is no screen for this; you add it to `includes/config.yaml.php` on the server, under `routes:`.

1. Download `includes/config.yaml.php` and keep a copy.
2. Find the line `routes:`. Modules add their own addresses there already, such as `tag/(name)/: tag`.
3. Add yours under it, indented by two spaces like the others:

    ```yaml
    routes:
      /: page;url=about
      blog/: index
    ```

4. Upload the file again.

The first line shows the page with the slug `about` as your home page. The second shows your posts at `/blog/`. To the left of the colon is the address, to the right what Chyrp shows there: an action such as `index`, `archive` or `page`, then each detail after a `;`.

Both work best with clean URLs on. Leave the lines that modules added as they are; they come and go with the modules.

> [!WARNING]
> A mistake in `includes/config.yaml.php` stops the whole site. If that happens, upload the copy you kept.

## What goes wrong

**Every post says "Not Found" after you turned on clean URLs.** The web server doesn't send those addresses to Chyrp. Untick **Clean URLs?** and set up the server first; see ["Not found" with clean URLs](../troubleshooting/not-found.md).

**You can't reach Settings → Routes because the admin is broken.** The admin is at `/admin/` with or without clean URLs. If that doesn't load either, set `clean_urls: false` in `includes/config.yaml.php`.

**A post leads to "Not Found" but others work.** The address was typed without its last slash, or another post had the same address under a pattern without `(url)` or `(id)`.

Next: [Users](../people/users.md)
