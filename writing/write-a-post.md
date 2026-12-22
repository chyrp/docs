---
title: Write a post
description: Use Chyrp's Write page to publish a post or save a draft, set its address, date and status, and fix what commonly goes wrong.
checked: 2.19.0
---

# Write a post

Every post starts on the **Write** page of the admin. You choose a feather, fill in its fields, and click **Publish**.

## Open the Write page

Click **Write** at the top of the admin. On your site, the admin bar at the top of the page has a **Write** link too.

The row of tabs under **Write** has one tab for each feather that is turned on, and **Page** at the end for [writing a page](write-a-page.md). A new site has only **Text**. To add more kinds of posts, see [Choose a feather](choose-a-feather.md).

![The Write page with the Text feather, with the title (1), the body (2), More Options (3), Save (4) and Publish (5).](../images/writing/write-a-post/write-text-form.webp)

## Write and publish a text post

1. Click **Write**.
2. Click the **Text** tab, if it isn't open already.
3. Type a **Title** (1). It's optional: a post without one shows its first words as its title in lists.
4. Type the post in **Body** (2). The toolbar above it formats the text; see [Format your text](format-your-text.md).
5. Click **Publish** (5).

Chyrp shows the post on your site with the message "Post created!". The post is now on the home page and in the feed.

If the post's status is one you can't see on the site, Chyrp takes you back to an empty Write page instead.

## The buttons under the post

| Button | What it does |
| --- | --- |
| **Preview →** | Shows a preview above the form. In 2.19.0 it shows the HTML source instead ([#739](https://github.com/chyrp/chyrp/issues/739)): to see the post as readers will, click **Save**, and Chyrp opens the draft on your site. |
| **Save** (4) | Saves the post as a draft. Only you and the groups that may view drafts see it. See [Drafts, scheduled and private posts](drafts-and-private-posts.md). |
| **Publish** | Saves the post with the status chosen under **More Options**: **Public** unless you change it. |

Some people may write drafts but not publish: their group has **Add Drafts** but not **Add Posts**. They see only **Save**, and an editor publishes the post later. See [Groups and permissions](../people/groups.md).

## More Options

Click **More Options ↓** (3) under the post to show the rest of its settings. Chyrp remembers whether they were open, so they stay open the next time. **↑ Fewer Options** hides them again.

![More Options open under a text post: Status, Pinned?, Slug, Timestamp, Trackbacks, Category, Comment Status and Tags.](../images/writing/write-a-post/write-more-options.webp)

| Field | What it does | Default |
| --- | --- | --- |
| **Status** | Who can read the post: **Public**, **Private**, **Scheduled**, **Registered Only**, or only the members of one group under **Group**. See [Drafts, scheduled and private posts](drafts-and-private-posts.md). | **Default Post Status** in **Settings → Content**, which is **Public** on a new site |
| **Pinned?** | Shows the post above all others on the home page, whatever its date. | Off |
| **Slug** | The last part of the post's address. See [The post's address](#the-posts-address). | Made from the title |
| **Timestamp** | The post's date and time, such as `2026-12-01 09:30:00`. Change it to date a post in the past, or in the future for a scheduled post. | The moment you publish |
| **Trackbacks** | Addresses of posts on other blogs that you refer to. Chyrp tells those blogs about your post when it's published. Separate several with commas. | Empty |

Feathers and modules add their own fields here:

- **Tags** and **Category** come with the Tagginator and Categorize modules. See [Tags and categories](tags-and-categories.md).
- **Comment Status** comes with the Comment System module: **Open**, **Closed**, **Private** (only groups with **Add Comments to Private Posts** may comment) or **Registered Only**. See [Moderate comments](../managing/comments.md).
- The Photo feather adds **Alt-Text**, **Source** and **From URL?**. See [Add pictures and files](pictures-and-files.md).

## The post's address

Chyrp makes the post's address from its **Slug**. If you leave **Slug** empty, Chyrp makes one from the title: lower case, spaces turned into hyphens, punctuation left out. "Low tide at the quay" becomes `low-tide-at-the-quay`.

| How the site is set up | The post's address |
| --- | --- |
| Clean URLs off, as on a new site | `https://example.com/?action=view&url=low-tide-at-the-quay` |
| Clean URLs on, with the default post address | `https://example.com/2026/12/01/low-tide-at-the-quay/` |

To change the pattern, see [Clean URLs and post addresses](../settings/clean-urls.md).

- A post without a title and without a slug gets its feather and number as its slug, such as `text.42`.
- If another post already has the slug, Chyrp adds a number: `low-tide-at-the-quay-2`.
- Use letters, numbers and hyphens. The **Slug** field turns red while it has a character that doesn't belong in an address.
- Changing the title later doesn't change the slug. To change the address, edit **Slug**. Links to the old address stop working.

## Change or delete a post

To change a post you have published, open it from **Manage → Posts**, or click **Edit** under it on your site. To delete it, click **Delete**. See [Manage posts](../managing/posts.md).

## What goes wrong

**"Body can't be blank."** A text post needs a body. Each feather has its own required field: **Photo** for a photo, **URL** for a link, **Quote** for a quote.

**The post doesn't show on the home page.** Check its **Status** in **Manage → Posts**. Only **Public** posts show to everyone. A **Scheduled** post shows once its **Timestamp** has passed. With Categorize on, posts in a category whose **Show on home?** is off appear only on the category's page.

**The post is at the top of the home page for weeks.** It's pinned, or its **Timestamp** is in the future. Turn off **Pinned?** or correct the date.

**"Access Denied" after clicking Publish.** Your login ended while you were writing. Log in again in another tab, then click **← Back** on the error page and click **Publish** again.

Next: [Choose a feather](choose-a-feather.md)
