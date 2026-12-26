---
title: Comments module
description: 'Set up Chyrp''s Comment System: who may comment, moderation before comments appear, Akismet spam filtering, trackbacks and pingbacks.'
checked: 2.19.0
---

# Comments module

The Comment System module puts a comment form under your posts. It adds **Settings → Comments**, **Manage → Comments** with its **Spam** tab, a **Comment Status** for each post, and a feed of each post's comments.

## Turn on comments

1. Go to **Extend → Modules** and click **Enable** next to **Comment System**.
2. Go to **Manage → Users → Groups** and click the edit icon next to **Guest**.
3. Under **Comments**, tick **Add Comments**.
4. Click **Update**.
5. Do the same for **Member**, and for any other group whose people should comment.

![The Comments permissions of the Guest group, with Add Comments ticked.](../images/modules/comments/comments-guest-permissions.webp)

Until a group has **Add Comments**, its people see the comments but no form. Only the Admin group has the module's permissions when you turn it on.

## Settings

Go to **Settings → Comments**. Click **Update** when you're done.

![The Comments settings page.](../images/modules/comments/comments-settings.webp)

| Setting | Default | What it does |
| --- | --- | --- |
| **Akismet API Key** | Empty | Sends each new comment to [Akismet](https://akismet.com/), which says whether it's spam. Spam goes straight to **Manage → Comments → Spam**. Chyrp checks the key when you save it and says "Invalid Akismet API key." if it's wrong. |
| **Allowed HTML Tags** | `strong, em, blockquote, code, pre, a` | The HTML tags commenters may use, separated by a comma and a space. Chyrp removes every other tag. Groups with **Can Use HTML In Comments** may use any HTML. |
| **Allow Nested Comments** | Off | Puts a **Reply** link on each comment. Replies are shown indented under the comment they answer. |
| **Default Comment Status** | **Denied** | The status a new comment gets. **Denied** holds it until you approve it, **Approved** shows it at once, **Spam** sends it to **Manage → Comments → Spam**. |
| **Hold trackbacks and pingbacks for approval** | On | Holds the notes other sites send when they link to your posts, like comments with **Denied**. Off, they appear at once. |
| **Comments Per Page** | `25` | How many comments a post shows before the rest go on further pages. |
| **Reload Comments** | Off | Adds new comments to an open page without reloading it. |
| **Look for New Ones** | every `30` seconds | How often an open page asks for new comments, with **Reload Comments** on. |

A comment on your own post is approved whatever **Default Comment Status** says.

> [!NOTE]
> To remove the Akismet key, turn the module off and on again. Clearing the field and clicking **Update** keeps the old key. Turning the module off also resets the other settings and its permissions; see [Modules](index.md#turn-a-module-off).

## Who may do what

The module adds these permissions. Tick them for each group under **Manage → Users → Groups**.

| Permission | What it allows |
| --- | --- |
| **Add Comments** | Commenting on public posts. |
| **Add Comments to Private Posts** | Commenting on posts whose **Comment Status** is **Private**. |
| **Edit Comments** | Editing anyone's comment, changing its status and date. |
| **Edit Own Comments** | Editing one's own comments, as a logged-in user. |
| **Delete Comments** | Deleting anyone's comment, and emptying **Manage → Comments → Spam**. |
| **Delete Own Comments** | Deleting one's own comments. |
| **Can Use HTML In Comments** | Using any HTML, not only the **Allowed HTML Tags**. |

Users with **Edit Comments** or **Delete Comments** see every comment under **Manage → Comments**; users with only **Edit Own Comments** or **Delete Own Comments** see their own there. To open **Manage → Comments → Spam**, they need both **Edit Comments** and **Delete Comments**. [Moderate comments](../managing/comments.md) shows how to approve, edit and delete them.

## Close comments on one post

Each post has a **Comment Status** under **More Options ↓** on the Write and Edit pages:

| Status | Who may comment |
| --- | --- |
| **Open** | Every group with **Add Comments**. The default. |
| **Closed** | Nobody. The post shows "Comments are not accepted on this entry." |
| **Private** | Groups with both **Add Comments** and **Add Comments to Private Posts**. |
| **Registered Only** | Logged-in users with **Add Comments**. Visitors see a link to log in. |

## What readers see

Stardust+ shows the number of comments under each post, and on the post's own page the comments and a form with **Your Name**, **Your E-Mail**, **Your Website** and **Your Comment**. Logged-in users only write the comment. The button is **Speak**.

A comment that waits for approval is shown only to the person who wrote it, marked "Your comment is awaiting moderation." Everyone else sees it once you approve it.

Each post has its own feed of comments. Stardust+ links it in the page's head, so feed readers find it from the post's address.

## Trackbacks and pingbacks

When another blog links to one of your posts, it may send a trackback or pingback. Chyrp keeps them as comments of their own kind. It accepts them only on posts whose **Comment Status** is **Open**, and only while the Guest group has **Add Comments**.

## If something goes wrong

- **Nobody can comment.** The group has no **Add Comments**, or the post's **Comment Status** isn't **Open**. Check both.
- **Comments never appear.** **Default Comment Status** is **Denied**, so each one waits for you under **Manage → Comments**.
- **Real comments end up as spam.** Akismet marked them. Find them under **Manage → Comments → Spam** and approve them; Chyrp tells Akismet it was wrong.
- **"Message can't be blank."**, **"Author can't be blank."**, **"E-Mail address can't be blank."** or **"Invalid e-mail address."** The commenter left out a field the form needs.

Next: [Tags](tags.md)
