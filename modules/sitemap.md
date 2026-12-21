---
title: Sitemap module
description: Serve an XML sitemap of your Chyrp site's public posts and pages, and tell Google and other search engines where it is.
checked: 2.17.0
---

# Sitemap module

The Sitemap module serves an XML sitemap: a list of your site's addresses that search engines read to find every post and page. It updates itself whenever someone asks for it, so a new post is in it at once.

## Turn it on

Go to **Extend → Modules** and click **Enable** next to **Sitemap**. It has no settings.

Your sitemap is now at one of these addresses:

| | Address |
| --- | --- |
| With clean URLs | `https://example.com/sitemap.xml` |
| Without clean URLs | `https://example.com/?action=sitemap` |

Open it in your browser to check it. You see a list of addresses, each with the date the post or page last changed.

## What's in it

- Your site's address.
- Every public post, newest first, from the feathers that are turned on.
- Every public page that is shown in the page list, unless a page above it is private.

Drafts, scheduled and private posts, posts for groups or registered users, and hidden pages are left out. The sitemap lists only what a visitor who isn't logged in may see. If the Guest group can't view the site at all, the sitemap answers "not found".

A site with more than 50,000 addresses gets a sitemap index, which points to numbered files: `sitemap-1.xml`, `sitemap-2.xml` and so on, or `/?action=sitemap&part=1` without clean URLs.

## Tell search engines where it is

Chyrp doesn't come with a `robots.txt`. Do one of these:

- Add a line with your sitemap's address to your own `robots.txt`. It belongs at the top of your domain, such as `https://example.com/robots.txt`, even when Chyrp is in a folder:

    ```text
    Sitemap: https://example.com/sitemap.xml
    ```

- Submit the address in Google Search Console, Bing Webmaster Tools, or the tools of the search engine you care about.

## If something goes wrong

- **`/sitemap.xml` says "not found".** Your site doesn't use clean URLs, or the web server doesn't pass the address to Chyrp. Use `/?action=sitemap`, or set up clean URLs: see ["Not found" with clean URLs](../troubleshooting/not-found.md).
- **The whole sitemap says "not found".** The Guest group lacks **View Site**. A site closed to guests has nothing to list.
- **A post is missing.** It isn't public, or its feather is turned off.

Next: [Theme Editor](theme-editor.md)
