---
title: Manage posts
description: Find, search, edit and delete Chyrp posts from Manage → Posts or from the site itself, and change many posts at once.
checked: 2.22.0
---

# Manage posts

**Manage → Posts** lists the posts you may change, newest first, 25 to a page. From there you find a post, open it to edit, or delete it.

## The list of posts

Click **Manage**. **Posts** is the first tab.

![Manage → Posts: the search box, the ?, “1–25 of 37” with its arrows and the Write button, and the table of posts with their status, author, tags, category and comments.](../images/managing/posts/manage-posts.webp)

Above the list are the search box, a **?** with help on searching, how many posts the page shows, such as "1–25 of 37", with arrows to the previous and next page, and **Write** for a new post. The same count and arrows are under the list when it has more than one page.

| Column | What it shows |
| --- | --- |
| **Title** | The post's title, or its first words if it has none. Click it to open the post on your site, or its edit page if only the admin can show it to you. |
| **Posted** | The date of its **Timestamp**. Hold the pointer over it for the time. |
| **Status** | **Public**, **Draft**, **Private**, **Scheduled**, **Registered Only**, or "Group:" and a group's name. |
| **Author** | Who wrote it. |
| **Tags**, **Category**, **Comments** | Shown when the Tagginator, Categorize and Comment System modules are on. The number of comments links to them. |
| **Controls** | **edit** and **delete**, for each post you may change. |

The list starts with the newest post first, pinned or not. A scheduled post with a date ahead of today sits at the top.

Click **Title**, **Posted**, **Status** or **Author** at the top of a column to sort by it, and click again to reverse the order. The arrow next to a header shows which column sorts the list. Sorting keeps your search.

Which posts you see depends on your group. Groups with **Edit Posts** or **Delete Posts**, such as Admin, see every post. Writers who may change only their own posts see only theirs. See [Groups and permissions](../people/groups.md).

## Find a post

Type words from the post into the search box and press <kbd>Enter</kbd>, or click the magnifier. Chyrp looks in every field of the posts and in their slugs.

When you click into the box, it lists filters you can add, such as **Drafts**, **Written by you**, a writer, a feather or a month; typing narrows the list. What the list is narrowed to shows under the search as **Showing only:**, with an **×** on each part to remove it, and **Clear all**.

If nothing matches, the list says "No posts match." with a link to clear the search.

### Search with keywords

Type `name:value` to match one property of the posts exactly. Combine several with spaces, and add plain words if you like.

| Keyword | Finds |
| --- | --- |
| `status:draft` | Drafts. Also `status:public`, `status:private`, `status:scheduled`, `status:registered_only`. |
| `author:mara` | Posts by the user whose login is `mara`. `author:me` finds your own. |
| `feather:photo` | Posts of one feather: `text`, `photo`, `quote`, `link`, `video`, `audio`, `chat`, `file`. |
| `year:2026 month:12` | Posts from that month. `year:`, `month:` and `day:` also work alone, and `day:today` and `day:yesterday` find the posts of that day. |
| `pinned:1` | Pinned posts. |
| `title:wren` | Posts with that word in a field, here **Title**. Other fields work too, such as `caption:` or `source:`. |

For example, `author:teo status:draft` lists Teo's drafts, and `feather:photo year:2026` this year's photo posts. Put quotes around a value with spaces: `title:"two words"`. The **?** next to the search box lists these keywords.

## Edit a post

1. Click **edit** next to the post.
2. Change what you need. The form is the Write page's, with the post filled in; see [Write a post](../writing/write-a-post.md).
3. Click **Save**.

Chyrp goes back to the list with "Post updated. View Post →". For a draft, the form also has **Publish**.

![Editing the post “Wren floats”, with the Delete button (1) at the top.](../images/managing/posts/edit-post.webp)

### Edit from your site

On your site, each post you may change has **Edit** and **Delete** links under it. With **Enable Inline Post Management** ticked in **Settings → Content**, as on a new site, **Edit** opens the form right there on the page, with **Save** and **Cancel**. Without it, **Edit** opens the admin's edit page.

## Delete a post

1. Click **delete** next to the post in **Manage → Posts**, or **Delete** (1) on the edit page.
2. Chyrp asks "Are you sure you want to delete …?" and shows the post's beginning. Click **DESTROY!**.

**Cancel** goes back without deleting. On your site, **Delete** asks in a dialog box instead, and deletes the post when you click **OK**.

![The page that asks whether to delete a post, with DESTROY! and Cancel.](../images/managing/posts/delete-post.webp)

> [!WARNING]
> Deleting can't be undone. The post goes with its comments and likes, and a photo, audio or file post with its file. To take a post off the site but keep it, edit it and set its **Status** to **Draft** instead.

## Change many posts

**Manage → Posts** changes one post at a time. To add or change a tag on many posts at once, use **Manage → Tags**; see [Tags](../modules/tags.md).

## What goes wrong

**A post is missing from the list.** Its feather is turned off: posts of a disabled feather are hidden until you enable it again under **Extend → Feathers**. Or your group may change only your own posts.

**There's no Posts tab under Manage.** Your group can't edit or delete any post, or you have none yet.

**"Post updated. With its new status, you can't view it any more."** You changed the status to one your group can't see, such as another group's. An administrator can still find it.

Next: [Manage pages](pages.md)
