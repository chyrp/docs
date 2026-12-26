---
title: Let someone write for your site
description: Make a Writers group, give a writer or contributor an account, and decide whether their posts go live at once or wait for review.
checked: 2.22.0
---

# Let someone write for your site

A new Chyrp site has a group for administrators and groups for readers, but none for writers. To let someone write without letting them change your settings, make a Writers group once, then add each writer to it.

This page sets up two kinds of writer: one who publishes on their own, and one whose posts wait as drafts until you publish them.

## Make a Writers group

1. Go to **Manage → Users → Groups**.
2. Click **New Group** above the list.
3. Type `Writers` as the **Name**.
4. Under **Site**, tick **View Site**.
5. Under **Posts**, tick **View Private Posts**, **View Scheduled Posts**, **Add Posts**, **Edit Own Posts** and **Delete Own Posts**.
6. Under **Drafts**, tick **View Own Drafts**, **Add Drafts**, **Edit Own Drafts** and **Delete Own Drafts**.
7. If you use the Comment System module, under **Comments** tick **Add Comments**, **Edit Own Comments** and **Delete Own Comments**.
8. Leave everything under **Users** and **Groups** unticked, and **Change Settings** and **Toggle Extensions** too.
9. Click **Add Group**.

![The New Group form for Writers, with the permissions for their own posts and drafts ticked.](../images/people/add-a-writer/writers-group.webp)

Writers can now write, edit and delete their own posts, but not anyone else's. To let them write pages too, tick **Add Pages**. Pages have no "own" permissions: **Edit Pages** and **Delete Pages** cover every page.

### Writers whose posts wait for you

For a writer whose posts you read before they go live, make a second group, **Contributors**, the same way, with two changes:

- Under **Posts**, leave **Add Posts** unticked.
- Under **Posts**, leave **Edit Own Posts** and **Delete Own Posts** unticked too, so a post can't change after you published it.

Contributors then have **Save** on the Write page, but no **Publish**. Each post they write is a draft until you publish it.

## Give the writer an account

1. Go to **Manage → Users**.
2. Click **New User**.
3. Type their username as **Login**, choose **Writers** (or **Contributors**) as **Group**, and type a password twice.
4. Fill in their **Full Name**, so their posts show it, and their **E-Mail**.
5. Leave **Approved?** ticked.
6. Click **Add User**.

Send them your site's address, their username and the password. They log in from the **Log In** link on your site, with the username or the e-mail address, and change the password under **User Controls**.

If they already registered on your site, edit their account under **Manage → Users** and change their **Group** instead. See [Users](users.md).

## What the writer sees

After logging in, the writer has a bar at the top of your site with **Write** and **Your Drafts**; a contributor's says **Write Draft**. In the admin, they see the **Write** tab, with one tab for each enabled feather, and **Manage → Posts** with their own posts.

![The admin as a writer sees it: only Write and Manage, and the Write page for a Text post.](../images/people/add-a-writer/writer-admin.webp)

They don't see **Settings** or **Extend**, and **Manage** shows them only their own posts. Their name appears on their posts where your theme shows the author.

## Publish a contributor's draft

1. Go to **Manage → Posts**.
2. Find the draft; its status says **Draft**.
3. Click **edit**.
4. Read it, and change what you need.
5. Click **Publish**.

The post goes live under the contributor's name. Your own group needs **Edit Drafts** or **Edit Posts** for this, and **Add Posts**; Admin has them.

## What goes wrong

**The writer sees "Access Denied" when they click Write.** Their group lacks **Add Posts** and **Add Drafts**. Edit the group.

**The writer can't edit a post they wrote.** Their group lacks **Edit Own Posts**, or the post is a draft and the group lacks **Edit Own Drafts**.

**The writer has no Photo or Link tab.** Only enabled feathers have a tab. Enable more under **Extend → Feathers**; see [Add features with modules and feathers](../appearance/modules-and-feathers.md).

Next: [Registration and logging in](registration-and-login.md)
