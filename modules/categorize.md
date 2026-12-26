---
title: Categorize module
description: Sort Chyrp posts into categories, give each category its own page, and keep some categories off the home page.
checked: 2.19.0
---

# Categorize module

The Categorize module puts each post in one category, such as `Boats` or `Kitchen`. Each category gets a page with its posts, and you choose whether its posts also appear on the home page.

Use categories for the few big subjects of your site and [tags](tags.md) for everything else: a post has one category, but any number of tags.

## Turn it on

1. Go to **Extend → Modules** and click **Enable** next to **Categorize**.
2. To let people other than admins add and edit categories, go to **Manage → Users → Groups**, edit their group and tick **Manage Categories**.

Anyone who can write a post can choose its category. **Manage Categories** is needed only for the list of categories itself.

## Add a category

1. Go to **Manage → Categories**.
2. Click **Add Category** above the list.
3. Fill in the fields below.
4. Click **Add Category**.

![The New Category form with its Name, URL and Show on home? fields.](../images/modules/categorize/categorize-new.webp)

| Field | What it does |
| --- | --- |
| **Name** | The category's name as readers see it. |
| **URL** (optional) | The name in the category's address. Left empty, Chyrp makes it from the name: `Harbour life` becomes `harbour-life`. Fill it in when the name has characters that don't belong in an address, or to make the address shorter. Two categories can't have the same one. |
| **Show on home?** | On, the category's posts appear on the home page as well. Off, they appear only on the category's page. Ticked for a new category. |

## Put a post in a category

1. On the Write or Edit page, click **More Options ↓**.
2. Choose the category in **Category**. **- None -** leaves the post without one.
3. Click **Publish** or **Save**.

## Category pages

Each category has a page with its posts:

| | Address |
| --- | --- |
| Without clean URLs | `/?action=category&name=harbour-life` |
| With clean URLs | `/category/harbour-life/` |

Stardust+ shows a post's category under it, linked to the category's page. The site's feed gives each post its category too, for feed readers that sort by it.

## Edit or delete a category

Go to **Manage → Categories**. The list shows each category's name, its address under **URL**, and a tick under **Show on home?** when its posts appear on the home page, 25 categories at a time. Click a column's header to sort by it. The search box finds categories by name; `home:no` lists those kept off the home page, and `url:boats` those whose address has `boats` in it.

- Click **edit** to change its name, address or **Show on home?**, then click **Update**.
- Click **delete** to delete it. Chyrp deletes it at once, without asking first. Its posts stay, without a category.

## Turn it off

When you click **Disable**, Chyrp asks whether to keep the categories. **Disable and Keep Data** keeps them and the posts' choices. **Disable and Delete Data** deletes every category and takes every post out of its category. Either way the **Manage Categories** permission is removed from the groups that had it; see [Modules](index.md#turn-a-module-off).

Next: [Markdown](markdown.md)
