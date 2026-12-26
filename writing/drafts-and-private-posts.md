---
title: Drafts, scheduled and private posts
description: Save a Chyrp post as a draft, schedule it to publish later, or make it private, for registered users only or for chosen groups.
checked: 2.19.0
---

# Drafts, scheduled and private posts

A post's status decides who can read it. You choose it under **More Options** on the Write page, or save the post as a draft with **Save**.

## Who sees each status

| Status | Who can read the post |
| --- | --- |
| **Draft** | Groups with **View Drafts**, and its author if their group has **View Own Drafts**. Nobody sees it on the home page or in the feed. |
| **Public** | Everyone who may view the site. |
| **Private** | Groups with **View Private Posts**. |
| **Scheduled** | Nobody, until its **Timestamp** has passed; then it becomes **Public**. Before that, groups with **View Scheduled Posts** see it. |
| **Registered Only** | Everyone who is logged in. |
| A group's name, under **Group** | Members of that group, and the post's author. |

In a new site, the Admin group has every permission, and the Friend group has **View Private Posts** and **View Scheduled Posts**. Members also see **Registered Only** posts; guests see only public posts. To change who may do what, see [Groups and permissions](../people/groups.md).

People who may read a post that isn't public see it on the site with a note above it, such as "This post is a draft." or "This post is scheduled to be published 2 weeks from now".

## Keep a post as a draft

1. Write the post on the **Write** page.
2. Click **Save**.

Chyrp shows you the draft on the site with "This post is a draft." Drafts don't send trackbacks or pingbacks.

To find your drafts later, click **Your Drafts** in the admin bar on your site, or look in **Manage → Posts**, where their status is **Draft**.

### Publish a draft

1. Go to **Manage → Posts**.
2. Click **edit** next to the draft.
3. Click **Publish**.

![Editing a draft: the Publish button next to Save.](../images/writing/drafts-and-private-posts/edit-draft-buttons.webp)

**Publish** makes the post **Public**. To give it another status instead, open **More Options**, choose it under **Status**, and click **Save**.

A draft keeps the date it was saved. To publish it with today's date, change **Timestamp** under **More Options** before you click **Publish**.

## Schedule a post

1. Write the post on the **Write** page.
2. Click **More Options ↓**.
3. Under **Status**, choose **Scheduled**.
4. In **Timestamp**, type the date and time to publish it, such as `2027-01-05 09:00:00`.
5. Click **Publish**.

![More Options with Status set to Scheduled and a Timestamp in the future.](../images/writing/drafts-and-private-posts/schedule-post.webp)

The time is your site's time zone, set under **Settings → General**. When the time has come, the post becomes public with the next visit to any page of your site, and Chyrp sends its trackbacks and pingbacks then.

> [!WARNING]
> A future **Timestamp** alone doesn't hold a post back. A **Public** post with a date next week is on your site at once, at the top of the home page. Choose **Scheduled** too.

## Make a post private

1. Click **More Options ↓** under the post.
2. Under **Status**, choose **Private**, **Registered Only**, or a group under **Group**.
3. Click **Publish**, or **Save** when you edit a post.

Use **Registered Only** for posts that every member may read, and a group for posts meant for a few people. For a group of readers of your own, add a group under **Manage → Users → Groups** and put those users in it; see [Groups and permissions](../people/groups.md).

## Start every post with another status

**Settings → Content → Default Post Status** sets the status that the Write page starts with. Choose **Registered Only** there if most of your posts are for members. See [Content settings](../settings/content.md).

## What goes wrong

**A scheduled post didn't appear at its time.** It goes public with the first visit to your site after that time. Open your site, and it appears.

**Readers see a "404" for a private post.** They aren't logged in, or their group lacks the permission for that status.

**Someone can't publish, only save.** Their group has **Add Drafts** but not **Add Posts**. Publish their draft for them, or give the group **Add Posts** under **Manage → Users → Groups**.

Next: [Add pictures and files](pictures-and-files.md)
