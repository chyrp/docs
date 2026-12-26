---
title: A tour of your site
description: 'Find your way around a Chyrp site: the public site, the admin bar, and the Write, Manage, Settings and Extend tabs of the admin.'
checked: 2.23.0
---

# A tour of your site

A Chyrp site has two sides: the site your visitors see, and the admin, where you write and change things. This page shows both.

## The site

This is what visitors see, here with Stardust+, the theme Chyrp comes with.

![A Chyrp site: the site's name at the top, posts on the left and the sidebar on the right.](../images/start/tour/site-front.webp)

- **The header** has your site's name and description, set under **Settings → General**. The button on the right switches between light and dark.
- **The posts**, newest first. Under each post are its date and, with the matching modules on, its categories, comments and tags. When you're logged in and allowed to, **Edit** and **Delete** links appear there too.
- **The sidebar** has a search box, the list of pages, the login links, and, with the Tags module on, the most used tags. Under **Archives** are the posts by month.
- **The footer** links to your site's feed, under **atom**.

On a phone, the sidebar moves below the posts.

The first time someone visits, the site shows "By browsing this website you are agreeing to our use of cookies." To turn that off, untick **Notify visitors about cookies?** under **Settings → General**.

## Log in

Click **Log In** in the sidebar. You can log in with your username or your e-mail address. **Lost Password?** sends you a link to set a new password.

Once you're logged in, the sidebar says "Welcome," with your name, and has these links:

- **User Controls**: your full name, e-mail address, website, avatar and password.
- **Toggle Admin Bar**: shows or hides the admin bar, for people who have one.
- **Log Out**.

## The admin bar

When you're logged in and may write or change settings, a bar appears at the top of every page of the site.

![The admin bar above the site's header: Write, Add Page, Your Drafts, Admin and Close.](../images/start/tour/admin-bar.webp)

| Link | What it does | Who sees it |
| --- | --- | --- |
| **Write** | Opens the Write page for a new post. It says **Write Draft** for people who may only write drafts. | People who may add posts or drafts |
| **Add Page** | Opens the Write page for a new page. | People who may add pages |
| **Your Drafts** | Lists your drafts on the site. | People who may view drafts |
| **Admin** | Opens the admin. | People who may change settings or turn modules on and off |
| **Close** | Hides the bar for 30 days in this browser. **Toggle Admin Bar** in the sidebar brings it back. | Everyone who sees the bar |

What each person sees depends on their group. See [Groups and permissions](../people/groups.md).

## The admin

The admin is at `/admin/` on your site, such as `https://example.com/admin/`. It has the same parts on every page.

![The admin on the Write page, with the four tabs (1), View Site (2), the light and dark button (3) and Log Out (4).](../images/start/tour/admin-write.webp)

- **The tabs (1):** Write, Manage, Settings and Extend. Your site's name, on the left, leads back to the site.
- **The pages of the tab:** each tab has its own row of pages under the tabs, such as Text, Page and the other feathers under Write. **Settings → General → Admin Menu** can list them in a column beside the page instead; see [General settings](../settings/general.md#admin-menu).
- **The bar under the tabs:** "Hello," with your name, **View Site ›** (2) to open the site, the light and dark button (3), and **Log Out ›** (4).

On a phone, the pages of the tab are under a **Menu** button. Manage's **Menu** names the page you're on, such as "Content › Posts", and lists its pages in their groups.

![The admin on a phone, with the Menu of the Manage tab open, listing its pages under Content, People and Data.](../images/start/tour/admin-phone-menu.phone.webp)

Messages appear at the top of the page: what was saved, what went wrong, and a notice when a new Chyrp release is out.

People see only the tabs and pages they may use. Someone who may only write and edit their own posts, for example, sees Write and Manage.

### Write

A tab for each feather that is turned on, and **Page**. See [Write a post](../writing/write-a-post.md) and [Write a page](../writing/write-a-page.md).

### Manage

Everything already on the site, in four groups:

- **Content**: **Posts** and **Pages**, and pages that modules add, such as **Tags**, **Categories**, **Comments** and **Attachments**. **Spam** is a tab of **Comments**.
- **People**: **Users**, with **Groups** as a tab of it.
- **Modules**: pages of other modules.
- **Data**: **Import** and **Export**, to move posts, pages, users and groups between sites.

See [Manage posts](../managing/posts.md), [Manage pages](../managing/pages.md), [Users](../people/users.md) and [Import and export](../managing/import-and-export.md).

### Settings

- **General**: the site's name, addresses, e-mail, time zone and language. See [General settings](../settings/general.md).
- **Content**: posts per page, feeds, uploads and the editor. See [Content settings](../settings/content.md).
- **Users**: registration and the default groups. See [User settings](../settings/users.md).
- **Routes**: clean URLs and the address of posts. See [Clean URLs and post addresses](../settings/clean-urls.md).
- Pages that modules add, such as **Comments** or **Attachments**.

### Extend

- **Modules**: turn features on and off.
- **Feathers**: turn kinds of posts on and off.
- **Themes**: choose how the site looks.
- Pages that modules add, such as **Theme Editor**.

See [Add features with modules and feathers](../appearance/modules-and-feathers.md) and [Change the theme](../appearance/change-the-theme.md).

## Light and dark

The site and the admin follow your system's light or dark mode. The button with the moon or the sun switches between them; your browser remembers the choice, separately for the site and for the admin. Visitors choose for themselves in the same way.

Next: [Words used in Chyrp](terminology.md)
