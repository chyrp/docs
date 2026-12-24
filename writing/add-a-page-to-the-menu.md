---
title: Add a page to the menu
description: Show a Chyrp page in your site's navigation menu, move it to the right place in the list, and take it out again.
checked: 2.19.0
---

# Add a page to the menu

In Chyrp, the menu of a site is its pages list: every page with **Show in pages list?** ticked, in the order you give them. Stardust+, the theme that comes with Chyrp, shows it under **Pages** at the top of the sidebar. Other themes may show it elsewhere, such as along the top.

![The Pages list in the sidebar of Stardust+, with two pages indented under their parents.](../images/writing/add-a-page-to-the-menu/site-pages-list.webp)

This page takes an opening-hours page from start to finish.

## Write the page

1. Click **Write**, then **Page**.
2. Type the **Title**: `Opening hours`. It's also the page's name in the menu, so keep it short.
3. Write the page in **Body**.
4. Click **More Options ↓**.
5. Check that **Show in pages list?** and **Allow everyone to view?** are ticked. Without **Allow everyone to view?**, visitors don't see the page in the menu, and can't open it.
6. To show it under another page in the menu, choose that page under **Parent**.
7. Click **Publish**.

For every field of the form, see [Write a page](write-a-page.md).

## Put it in its place

A new page goes to the top of the menu. To move it:

1. Go to **Manage → Pages**.
2. Under **Reorder Pages**, drag the page up or down to where it belongs.
3. To put it under another page, drop it onto that page. To take it out again, drag it back between two top-level pages.

The order is saved as soon as you let go.

![Reorder Pages under Manage → Pages, with pages nested under About and Wren.](../images/writing/add-a-page-to-the-menu/menu-reorder-pages.webp)

On a phone, or in a window narrower than about 770 pixels, each page has a number box instead. Among pages at the same level, lower numbers come first. Change the numbers and tap **Reorder**. The boxes change the order only: to move a page under another, choose its **Parent** when you edit it.

## Check it

Open your site in a private browser window, where you aren't logged in. The page should be in the menu, and open when you click it.

You see private pages in your own menu while you're logged in as an administrator, because your group has **View Pages**. Checking as a visitor shows what everyone else sees.

## Take a page out of the menu

Edit the page from **Manage → Pages**, untick **Show in pages list?** under **More Options**, and click **Save**. The page stays at its address, so links to it keep working.

## What goes wrong

**The page is missing from the menu.** One of these:

- **Show in pages list?** is unticked.
- **Allow everyone to view?** is unticked, and the visitor's group lacks **View Pages**.
- The page's parent is out of the list. A page shows only under a parent that is in the list itself.

**The menu is in the wrong order after adding several pages.** Each new page starts at the top. Drag them into place under **Reorder Pages** once you've added them all.

**Dragging doesn't work.** Dragging needs a mouse or trackpad and JavaScript. Use the number boxes in a narrow window, or set **Parent** on the page itself.

Next: [Manage pages](../managing/pages.md)
