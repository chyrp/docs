---
title: Moderate comments
description: Approve, deny, edit and delete comments on a Chyrp site, catch spam with Akismet, and close comments on a single post.
checked: 2.23.0
---

# Moderate comments

Comments come with the Comment System module. On a new site, every comment waits for you: it's on the site only once you approve it. You do that under **Manage → Comments**.

## Turn comments on

1. Go to **Extend → Modules**.
2. Click **Enable** next to **Comment System**.
3. Go to **Manage → Users → Groups** and click **edit** next to **Guest**.
4. Tick **Add Comments**, and click **Update**.
5. Do the same for **Member** and any other group that may comment.

The module gives its permissions to the Admin group only, so until you tick **Add Comments** for them, guests and members see no comment form. For what each comment permission does, see [Groups and permissions](../people/groups.md).

Comments then show under each post on your site, with a form to add one.

![The comments under a post in Stardust+, with a reply under a comment.](../images/managing/comments/post-comments.webp)

## What happens to a new comment

| Who writes it | Its status |
| --- | --- |
| The author of the post | **Approved**: shown at once. |
| Anyone else | **Default Comment Status** under **Settings → Comments**: **Denied** on a new site, which means held back until you approve it. |
| Anyone, with an Akismet key set and Akismet calling it spam | **Spam** |

Commenters see their own waiting comment; nobody else does. Chyrp doesn't send you an e-mail about new comments, so look at **Manage → Comments** now and then. The number in brackets on its tab counts every comment that isn't spam, and the number in a circle beside it the spam that is waiting.

## Approve, deny and delete

Click **Manage**, then **Comments**.

![Manage → Comments after searching for “boat”: a waiting comment with the status Denied is ticked, and the With selected buttons are below the list.](../images/managing/comments/manage-comments.webp)

Each comment has two rows: the post, author, date and **Status** on top, the beginning of the text below. The newest comment comes first; click **Post**, **Author**, **Added** or **Status** to sort by that column, and again to reverse it.

1. Tick the box next to each comment you want to act on. The box in the heading ticks them all.
2. Under **With selected:**, click one:
    - **approve**: shows the comments on the site.
    - **deny**: hides them again, without deleting them.
    - **mark as spam**: moves them to **Spam**.
    - **delete**: deletes them for good.

Chyrp confirms, for example "Selected comments approved." When a comment is approved, readers who asked to hear about replies on that post get an e-mail.

To find comments, type words from their text into the search box and press <kbd>Enter</kbd>. What the list is narrowed to shows under it as **Showing only:**; click **×** or **Clear all** to see every comment again. Clicking into the box suggests filters, and the **?** next to it lists them.

## Edit a comment

1. Click **edit** next to the comment.
2. Change the text under **Body**.
3. To change more, click **More Options ↓**. Its fields are listed below.
4. Click **Save**.

| Field | What it does |
| --- | --- |
| **Author** | The name shown with the comment. Trackbacks and pingbacks are marked as such. |
| **Author E-Mail** | The commenter's e-mail address. It isn't shown on the site. |
| **Author Website** | The address the name links to. |
| **Notify the Author of Replies** | Sends the commenter an e-mail when someone else comments on the post. |
| **Status** | **Approved**, **Denied** or **Spam**. |
| **Timestamp** | When the comment was written. |

**Status** and **Timestamp** are there for groups with **Edit Comments**. Commenters who may edit their own comments see only the text and their details.

On your site, each comment you may change has **Edit** and **Delete** links.

## Deal with spam

Comments marked as spam leave the list and go to the **Spam** tab at the top of **Manage → Comments**, which shows how many there are.

- To rescue a comment, tick it and click **approve**, or **deny** to keep it hidden.
- To delete some, tick them and click **delete**.
- To delete all spam at once, click **Delete All** above the list, which shows how many there are. In 2.22.0 it deletes them without asking first ([#740](https://github.com/chyrp/chyrp/issues/740)).

![The Spam tab of Manage → Comments, with one spam comment and the Delete All button.](../images/managing/comments/manage-spam.webp)

### Let Akismet catch spam

[Akismet](https://akismet.com/) checks each new comment and files the likely spam under **Spam** for you.

1. Get an API key from Akismet.
2. Go to **Settings → Comments**.
3. Paste it into **Akismet API Key**, and click **Update**.

Chyrp checks the key with Akismet, and says "Invalid Akismet API key." if it's wrong. With a key set, marking a comment as spam, or approving one Akismet got wrong, tells Akismet so it learns.

## Comment settings

Go to **Settings → Comments**.

![Settings → Comments with its fields from Akismet API Key to Look for New Ones.](../images/managing/comments/comment-settings.webp)

| Setting | What it does | Default |
| --- | --- | --- |
| **Akismet API Key** | Spam checking by Akismet; see above. | Empty |
| **Allowed HTML Tags** | The HTML that commenters may use, separated by commas. Other tags are removed. Groups with **Can Use HTML In Comments** may use any HTML. | `strong, em, blockquote, code, pre, a` |
| **Allow Nested Comments** | Adds **Reply** to each comment, so readers can answer one another. | Off |
| **Default Comment Status** | The status of a new comment: **Approved** shows comments at once; **Denied** holds them for you; **Spam** sends them all to **Spam**. | **Denied** |
| **Hold trackbacks and pingbacks for approval** | Holds notices from other blogs that link to your posts until you approve them. Off, they appear at once. | On |
| **Comments Per Page** | How many comments a post shows before its comments are split into pages. | 25 |
| **Reload Comments** | Shows new comments on an open post without reloading the page. | Off |
| **Look for New Ones** | How often, in seconds, **Reload Comments** looks. | 30 |

## Close comments on one post

Under **More Options** of the post, set **Comment Status**:

| Comment Status | Who may comment |
| --- | --- |
| **Open** | Every group with **Add Comments**. |
| **Closed** | Nobody. The comments already there stay. |
| **Private** | Groups with both **Add Comments** and **Add Comments to Private Posts**. |
| **Registered Only** | Users who are logged in. |

## What goes wrong

**Readers see no comment form.** Their group lacks **Add Comments**, or the post's **Comment Status** isn't **Open**.

**A reader's comment doesn't appear.** It's waiting with the status **Denied**, or Akismet filed it under **Spam**. Approve it.

**Every comment goes to Spam.** **Default Comment Status** is set to **Spam**. Set it to **Denied** or **Approved**.

Next: [Import and export](import-and-export.md)
