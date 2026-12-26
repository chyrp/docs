---
title: Manage pages
description: Edit and delete Chyrp pages, and drag them into the order and nesting that your site's menu shows.
checked: 2.22.0
---

# Manage pages

**Manage → Pages** lists your pages, newest first, and below them **Reorder Pages**, where you set the order of the menu and which page sits under which.

## The list of pages

Click **Manage**, then **Pages**.

| Column | What it shows |
| --- | --- |
| **Title** | The page's title. Click it to open the page on your site. |
| **Created** | When it was published. |
| **Last Updated** | When it was last saved. |
| **Status** | **Public** when **Allow everyone to view?** is ticked, **Private** when it isn't. |
| **Author** | The login of whoever wrote it. |
| **Controls** | **edit** and **delete**. |

Click **Title**, **Created**, **Last Updated**, **Status** or **Author** to sort the list by that column, and again to reverse it. **Add Page**, above the list, writes a new page.

To find a page, type words from its title or text into the search box and press <kbd>Enter</kbd>. Clicking into the box suggests filters such as **Private** or **Not in the page list**, and keywords such as `author:teo` work as for posts; see [Manage posts](posts.md#find-a-post).

Managing pages needs a group with **Edit Pages** or **Delete Pages**. On a new site, only the Admin group has them.

## Edit a page

1. Click **edit** next to the page.
2. Change the title, the text, or anything under **More Options**: **Show in pages list?**, **Allow everyone to view?**, **Slug**, **Parent**. See [Write a page](../writing/write-a-page.md#the-pages-options).
3. Click **Save**.

Chyrp goes back to the list with "Page updated. View Page →".

Changing **Slug** changes the page's address, and links to the old one stop working.

## Order and nest pages

![Reorder Pages: the pages as a tree, ready to drag.](../images/managing/pages/reorder-pages.webp)

Under **Reorder Pages**, the pages are shown as a tree, in the order of the menu.

- **Move a page:** drag it up or down.
- **Put a page under another:** drop it onto that page.
- **Bring a page back to the top level:** drag it between two top-level pages.

Each change is saved as soon as you let go. The tree includes private pages and pages left out of the pages list, so you can place them before you show them.

In a window narrower than about 770 pixels, such as on a phone, each page has a number box instead. Among pages at the same level, lower numbers come first. Change the numbers and tap **Reorder**. To nest a page there, set its **Parent** on its edit page.

For the whole task of adding a page to the menu, see [Add a page to the menu](../writing/add-a-page-to-the-menu.md).

## Delete a page

1. Click **delete** next to the page, or **Delete** on its edit page.
2. Chyrp shows the beginning of the page. If it has pages under it, they're listed under **Child pages**.
3. To delete those as well, tick **Delete children?** (1). Otherwise they stay, as top-level pages without a parent.
4. Click **DESTROY!**.

![Deleting a page that has child pages, with Delete children? (1), DESTROY! and Cancel.](../images/managing/pages/delete-page.webp)

> [!WARNING]
> A deleted page can't be brought back. To hide a page but keep it, untick **Allow everyone to view?** and **Show in pages list?** instead.

## What goes wrong

**"Title and slug cannot be blank."** A page needs a title or a slug. Type one and save again.

**A page moved in the menu after deleting another.** Its parent was deleted without **Delete children?**, so it moved to the top level. Drag it where it belongs.

**Dragging does nothing.** Dragging needs JavaScript and a mouse or trackpad. In a narrow window, use the number boxes.

Next: [Moderate comments](comments.md)
