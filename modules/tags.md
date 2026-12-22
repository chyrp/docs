---
title: Tags module
description: Tag Chyrp posts and pages with the Tagginator module, give each tag its own page, and rename, delete or add tags across the site.
checked: 2.19.0
---

# Tags module

The Tagginator module lets you give each post as many tags as you like, such as `boats` or `winter walks`. Every tag gets a page listing its posts, and Stardust+ lists your tags in its sidebar. On **Extend → Modules** it is called **Tagginator**.

## Turn it on

Go to **Extend → Modules** and click **Enable** next to **Tagginator**. It has no settings and adds no permissions: everyone who may edit posts may tag them.

## Tag a post

1. On the Write or Edit page, click **More Options ↓**.
2. In **Tags**, type the tags, separated by commas: `boats, winter, the Mary Ellen`.
3. Click **Publish** or **Save**.

![The Tags field under More Options, with the site's existing tags listed below it.](../images/modules/tags/tags-write-field.webp)

The tags your site already has are listed under the field. Click one to add it, and click it again to take it out. Capitals and spaces are kept as you type them; the tag's address uses a cleaned-up form, so `Winter walks` lives at `winter-walks`.

## Tag pages

Each tag has a page with its posts:

| | Address |
| --- | --- |
| Without clean URLs | `/?action=tag&name=winter-walks` |
| With clean URLs | `/tag/winter-walks/` |
| All tags | `/?action=tags`, or `/tags/` with clean URLs |

To show posts that have two tags at once, join the tags with `+`: `/tag/boats+winter/`. In Stardust+, while you look at a tag's page, the sidebar puts **(+)** next to the other tags to do this for you.

Stardust+ shows a post's tags under it, after **Tags:**, and the sidebar lists the most used tags with the number of posts each has, and **All →** for the rest.

## Manage your tags

Go to **Manage → Tags**.

![Manage → Tags, with all tags at the top and the posts and their tags below.](../images/modules/tags/tags-manage.webp)

- **All Tags** shows every tag, larger the more posts it has. Point at a tag to see its edit and delete icons.
- **Post Tags** lists your posts with their tags. **Search…** finds posts by tag or address.

### Rename a tag

1. Under **All Tags**, point at the tag and click its edit icon.
2. Type the new name.
3. Click **Rename**.

Every post with the tag gets the new name.

### Delete a tag

Under **All Tags**, point at the tag and click its delete icon. Chyrp removes it from every post at once, without asking first. The posts stay.

### Tag many posts at once

1. Under **Post Tags**, tick the posts.
2. Type the tag in **Tag Selected Post(s) with:**.
3. Click **Tag →**.

On a computer you can also drag a tag from **All Tags** onto a post.

## Turn it off

When you click **Disable**, Chyrp asks whether to keep the tags. **Disable and Keep Data** keeps them in the posts for when you turn the module on again; **Disable and Delete Data** removes every tag from every post. See [Modules](index.md#turn-a-module-off).

Next: [Categorize](categorize.md)
