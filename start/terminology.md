---
title: Words used in Chyrp
description: 'A glossary of Chyrp''s terms: feathers, modules, themes, posts, pages, groups, permissions, slugs, routes and the rest.'
checked: 2.17.0
---

# Words used in Chyrp

The names you meet in Chyrp's admin and in these docs, in alphabetical order.

- **Admin**: The part of your site where you write, manage and change settings, at `/admin/`. See [A tour of your site](tour.md#the-admin).
- **Admin bar**: The bar at the top of the site with Write, Add Page, Your Drafts and Admin, for people who may use them. See [A tour of your site](tour.md#the-admin-bar).
- **Clean URLs**: Post addresses such as `/2026/12/12/my-post/` instead of `/?action=view&url=my-post`. They're off on a new site and need the web server's help. See [Clean URLs and post addresses](../settings/clean-urls.md).
- **Draft**: A post that only you, and people allowed to view drafts, can see. See [Drafts, scheduled and private posts](../writing/drafts-and-private-posts.md).
- **Extension**: A feather, module, theme or translation: anything that adds to Chyrp.
- **Feather**: A kind of post, such as Text, Photo, Quote or Link. Each feather has its own Write form and its own look in the theme. See [Feathers](../feathers/index.md).
- **Feed**: Your site's newest posts in Atom format, for feed readers, at `/?action=feed`, or `/feed/` with clean URLs.
- **Group**: A set of people with the same permissions. Every account belongs to one group, and visitors who aren't logged in belong to the Guest group. See [Groups and permissions](../people/groups.md).
- **Module**: A feature you turn on under **Extend → Modules**, such as comments, tags, categories or Markdown. See [Modules](../modules/index.md).
- **Page**: Text that stands on its own, such as "About", outside the list of posts. Pages can have parent pages and appear in the site's list of pages. See [Write a page](../writing/write-a-page.md).
- **Permission**: Something a group may do, such as **Add Posts**, **Edit Own Posts** or **Change Settings**. See [Permissions](../reference/permissions.md).
- **Post**: An entry on your blog, made with a feather. Posts are listed newest first and appear in the feed.
- **Route**: The rule that turns an address into a page of your site. **Settings → Routes** sets clean URLs and the address of posts.
- **Security key**: The `secure_hashkey` value in `includes/config.yaml.php`. The upgrader asks for it, to make sure the person upgrading looks after the site.
- **Slug**: The part of a post's or page's address made from its title, such as `my-post`. You can change it under **More Options** when you write.
- **Status**: Who may see a post: Public, Private, Scheduled, Registered Only, chosen groups, or a draft. See [Drafts, scheduled and private posts](../writing/drafts-and-private-posts.md).
- **Theme**: How your site looks. Chyrp comes with Stardust+. Themes are written in Twig. See [Change the theme](../appearance/change-the-theme.md).
- **Twig**: The template language themes are written in.
- **Upgrader**: `upgrade.php`, which brings the database and settings up to date after you copy a new release onto your site. See [Upgrade Chyrp](../upkeep/upgrade.md).
- **XML-RPC**: A way for desktop and phone apps to post to your site. It's off on a new site; you turn it on with **Enable XML-RPC Support** under **Settings → Content**.
