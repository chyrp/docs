---
title: Tags and categories
description: Turn on tagging and categories in Chyrp, then give each post its tags and its category as you write it.
checked: 2.19.0
---

# Tags and categories

Tags and categories group posts by subject, so readers can find everything about one thing. A post can have many tags and one category. Each comes from a module that a new site doesn't have turned on.

| | Tags | Categories |
| --- | --- | --- |
| Module on **Extend → Modules** | **Tagginator** | **Categorize** |
| How many per post | Any number | One |
| Made | While writing, by typing a new tag | Beforehand, under **Manage → Categories** |
| Readers see | A page per tag, and a tag list in the sidebar of Stardust+ | A page per category, linked under each post |

## Turn them on

You need a group with **Toggle Extensions**, as the Admin group has.

1. Click **Extend**, then **Modules**.
2. Under **Disabled**, click **Enable** next to **Tagginator**, **Categorize**, or both.

The Write page then has **Tags** and **Category** under **More Options**. Turning them on also gives the Admin group the permissions they bring, such as **Manage Categories**. To let other groups use them, tick those permissions under **Manage → Users → Groups**; see [Groups and permissions](../people/groups.md).

## Tag a post

1. On the **Write** page, click **More Options ↓**.
2. Type the tags in **Tags**, separated by commas: `boats, restoration, wren`.
3. Click **Publish**.

![The Tags field with the tags already used on the site below it, three of them added to this post.](../images/writing/tags-and-categories/write-tags-field.webp)

Below the field, Chyrp lists every tag used on the site. Click one to add it to the post; it's highlighted while the post has it. Click it again to take it off. Picking from the list keeps you from making `boat` and `boats` by accident.

A tag may have spaces, such as `the tidemark`. Under each post, Stardust+ shows "Tags:" with a link to each tag's page.

To rename or delete a tag on every post at once, go to **Manage → Tags**. See [Tags](../modules/tags.md).

## Put a post in a category

First add the category:

1. Go to **Manage → Categories**.
2. Click **Add Category**.
3. Type its **Name**, such as `Harbour life`.
4. Leave **URL** empty, and Chyrp makes the category's address from the name. Type one if the name has characters that don't belong in an address.
5. Leave **Show on home?** ticked to show the category's posts on the home page.
6. Click **Add**.

Then, while writing the post:

1. Click **More Options ↓**.
2. Choose the category under **Category**. **- None -** leaves the post without one.
3. Click **Publish**.

![The Category menu under More Options.](../images/writing/tags-and-categories/write-category-field.webp)

### Keep a category off the home page

Untick **Show on home?** for a category, and its posts appear only on the category's own page, not on the home page. Use it for a kind of post that regular readers don't need, such as announcements for one club. Change it with **edit** next to the category under **Manage → Categories**. See [Categorize](../modules/categorize.md).

## Change the tags or category of a post

Edit the post from **Manage → Posts**, change **Tags** or **Category** under **More Options**, and click **Save**. **Manage → Posts** shows each post's tags and category in its own columns.

## What goes wrong

**There's no Tags or Category field.** The module is off, or **More Options** is closed. Open **More Options ↓** under the post.

**There's no Categories tab under Manage.** Your group lacks **Manage Categories**.

**A post is missing from the home page.** Its category has **Show on home?** off.

**Disabling a module asks about your data.** **Tagginator** and **Categorize** ask whether to keep their data when you disable them. Deleting it removes every tag, or every category and the posts' categories, for good. See [Add features with modules and feathers](../appearance/modules-and-feathers.md).

Next: [Write a page](write-a-page.md)
