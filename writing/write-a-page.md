---
title: Write a page
description: Write a page such as About or Contact, place it under another page, and choose who can read it.
checked: 2.17.0
---

# Write a page

Pages hold what doesn't belong in the stream of posts: About, opening hours, a list of links. A page has no date, feather, tags or comments, and it doesn't appear on the home page or in the feed. Readers find it in the pages list of your theme; see [Add a page to the menu](add-a-page-to-the-menu.md).

## Write and publish a page

1. Click **Write**, then the **Page** tab at the end of the row. On your site, **Add Page** in the admin bar opens the same form.
2. Type a **Title**.
3. Write the page in **Body**. The editor's toolbar works as for posts; see [Format your text](format-your-text.md).
4. Click **More Options ↓**.
5. Tick **Allow everyone to view?** (1).
6. Click **Publish**.

Chyrp opens the new page with "Page created!".

> [!NOTE]
> **Allow everyone to view?** starts unticked. A page published without it is private: only groups with **View Pages**, which on a new site is the Admin group alone, can open it. Everyone else gets "Access Denied". You see it because you're an administrator.

![The Page form with More Options open: Show in pages list?, Allow everyone to view? (1), Slug and Parent.](../images/writing/write-a-page/write-page-form.webp)

## The page's options

| Field | What it does | Default |
| --- | --- | --- |
| **Show in pages list?** | Lists the page in your theme's pages list, which is the menu in Stardust+. Untick it for a page you link to yourself, such as a thank-you page. | Ticked |
| **Allow everyone to view?** | Lets everyone who may view the site read the page. Unticked, only groups with **View Pages** can. | Unticked |
| **Slug** | The last part of the page's address. | Made from the title |
| **Parent** | Another page this one belongs under. **----------** means none. | None |

A page needs a title or a slug; with neither, Chyrp says "Title and slug cannot be blank."

## The page's address

| How the site is set up | The page's address |
| --- | --- |
| Clean URLs off, as on a new site | `https://example.com/?action=page&url=opening-hours` |
| Clean URLs on | `https://example.com/page/opening-hours/` |
| Clean URLs on, under the parent page "About" | `https://example.com/page/about/opening-hours/` |

The slug follows the same rules as a post's; see [Write a post](write-a-post.md#the-posts-address).

## Put a page under another

Choose the other page under **Parent**. In Stardust+, the page then appears indented below its parent in the pages list, and has a link back to the parent above its title. Pages can be nested as deep as you like.

To change the parent later, edit the page, or drag it in **Manage → Pages**; see [Manage pages](../managing/pages.md).

## Change or delete a page

Open **Manage → Pages** and click **edit** or **delete** next to the page. On your site, a page you may edit shows **Edit** and **Delete** links at the top right. After **Save**, Chyrp says "Page updated." with a link to view it.

## What goes wrong

**Visitors get "Access Denied" on the page.** **Allow everyone to view?** is unticked. Edit the page, tick it, and click **Save**.

**The page isn't in the menu.** **Show in pages list?** is unticked, or the page is private, or its parent isn't in the list. See [Add a page to the menu](add-a-page-to-the-menu.md).

**The new page is at the top of the menu.** New pages come first. Move it in **Manage → Pages**; see [Add a page to the menu](add-a-page-to-the-menu.md#put-it-in-its-place).

Next: [Add a page to the menu](add-a-page-to-the-menu.md)
