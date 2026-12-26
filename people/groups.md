---
title: Groups and permissions
description: The five groups of a new Chyrp site and what each may do; change a group's permissions, and add, rename or delete groups.
checked: 2.23.0
---

# Groups and permissions

Chyrp never asks what one person may do; it asks what their group may do. Every user is in exactly one group, and visitors who aren't logged in count as the "Guest" group. A group is a name and a set of permissions, ticked or not. You manage them under **Manage → Users → Groups**.

## The groups of a new site

| Group | Who it is for | What it may do |
| --- | --- | --- |
| **Admin** | You and whoever runs the site with you | Everything |
| **Member** | People who register, the **Default User Group** | View Site |
| **Friend** | People you let read your private posts | View Site, View Private Posts, View Scheduled Posts |
| **Banned** | People you keep out | Nothing |
| **Guest** | Visitors who aren't logged in, the **"Guest" Group** | View Site |

Chyrp has no group for writers; make one when you need it. See [Let someone write for your site](add-a-writer.md).

Which group new users join and which group counts for guests, you choose under **Settings → Users**. See [User settings](../settings/users.md#groups).

## See your groups

Click **Manage**, then **Users**, then the **Groups** tab. It lists each group with how many members it has, and under **Role** which group is the default for new users and which is for guests. Click the number of members to list them under **Manage → Users**. Click **Name** or **Members** to sort by that column.

![The Groups tab of Manage → Users, with a row for each group, its members and its role, and its edit and delete links.](../images/people/groups/manage-groups.webp)

To find out which group someone is in, type their username into the search box and press <kbd>Enter</kbd>.

## Change what a group may do

1. Go to **Manage → Users → Groups**.
2. Click **edit** next to the group.
3. Tick the permissions the group should have, and untick the others.
4. Click **Update**.

The change applies to every member at once, from the next page they open.

![The permissions of a group: Site, Posts, Drafts, Pages, Comments, Users, Groups and Other, with columns for viewing, adding, editing and deleting.](../images/people/groups/edit-group.webp)

The permissions are sorted by what they are about: **Site**, **Posts**, **Drafts**, **Pages**, **Comments**, **Users**, **Groups** and **Other**. Where it helps, they stand in columns for viewing, adding, editing and deleting. **Toggle All** ticks or unticks every box at once.

If you are a member of the group, Chyrp asks you to confirm before it saves: with the wrong boxes unticked, you lock yourself out. It refuses to take **Edit Users** away from the only group whose members can manage users.

### Rename a group

Change its **Name** on the same page and click **Update**. Two groups can't have the same name.

## Add a group

1. Go to **Manage → Users → Groups**.
2. Click **New Group** above the list.
3. Type a **Name**.
4. Tick its permissions.
5. Click **Add Group**.

Then move people into it: edit each user under **Manage → Users** and choose the group as their **Group**.

## Delete a group

1. Go to **Manage → Users → Groups**.
2. Click **delete** next to the group.
3. If the group has members, choose a group under **Move members to**.
4. If it is the default group, choose a **New default group**; if it is the guest group, a **New "guest" group**.
5. Click **DESTROY!**

No user is deleted with a group; they move to the group you chose. Moving members needs **Edit Users**, and replacing the default or guest group needs **Change Settings**. If you are a member yourself, Chyrp asks you to confirm first, because afterwards you can only do what the new group may do.

## Permissions

A new site has 27 permissions. Modules add their own when you enable them.

### Site

| Permission | What it allows |
| --- | --- |
| **View Site** | Seeing the site at all. Without it, a group sees "Access Denied" everywhere but the pages to log in, register, activate an account and get a new password. |
| **Change Settings** | Everything under **Settings**, the **Themes** and **Theme Editor** pages, and **Import** and **Export** under **Manage**. Also the notice of a new Chyrp version. **Themes** and **Theme Editor** appear under **Extend**, so the group needs **Toggle Extensions** too to find them. |
| **Toggle Extensions** | **Extend → Modules** and **Extend → Feathers**: enabling and disabling them. |

### Posts and drafts

| Permission | What it allows |
| --- | --- |
| **View Private Posts** | Reading posts whose status is Private. |
| **View Scheduled Posts** | Reading scheduled posts before their time. |
| **Add Posts** | Writing and publishing posts. |
| **Edit Posts** | Editing anyone's posts. |
| **Edit Own Posts** | Editing the posts they wrote, drafts included. |
| **Delete Posts** | Deleting anyone's posts. |
| **Delete Own Posts** | Deleting the posts they wrote, drafts included. |
| **View Drafts** | Reading everyone's drafts. |
| **View Own Drafts** | Reading the drafts they wrote, under **Your Drafts**. |
| **Add Drafts** | Saving posts as drafts. A group with this but not **Add Posts** can write drafts that someone else publishes. |
| **Edit Drafts**, **Edit Own Drafts** | Editing anyone's drafts, or their own. |
| **Delete Drafts**, **Delete Own Drafts** | Deleting anyone's drafts, or their own. |

Posts for one group, chosen as a post's status, are seen by that group's members and their author whatever the group's permissions. See [Drafts, scheduled and private posts](../writing/drafts-and-private-posts.md).

### Pages

| Permission | What it allows |
| --- | --- |
| **View Pages** | Reading pages that don't have **Allow everyone to view?** ticked. The others are seen by everyone with **View Site**. |
| **Add Pages**, **Edit Pages**, **Delete Pages** | Writing, editing and deleting pages, anyone's. |

### Users and groups

| Permission | What it allows |
| --- | --- |
| **Add Users**, **Edit Users**, **Delete Users** | Adding, editing and deleting user accounts, including their group and password. |
| **Add Groups**, **Edit Groups**, **Delete Groups** | Adding, editing and deleting groups and their permissions. |

> [!WARNING]
> **Edit Users** and **Edit Groups** are as good as everything else: someone who has them can move themselves into the Admin group, or give their group any permission. Give them only to people you would make administrators.

### Permissions that modules add

| Permission | Module | What it allows |
| --- | --- | --- |
| **Add Comments** | Comment System | Commenting on posts whose **Comment Status** is Open, or Registered Only when logged in. |
| **Add Comments to Private Posts** | Comment System | Also commenting on posts whose **Comment Status** is Private. |
| **Edit Comments**, **Edit Own Comments** | Comment System | Editing anyone's comments, or their own. **Edit Comments** also approves, denies and marks them as spam. |
| **Delete Comments**, **Delete Own Comments** | Comment System | Deleting anyone's comments, or their own. |
| **Can Use HTML In Comments** | Comment System | Any HTML in their comments. Other comments keep only the tags in **Allowed HTML Tags** in the comment settings. |
| **Like Posts**, **Unlike Posts** | Likes | Liking a post, and taking the like back. |
| **Manage Categories** | Categorize | **Manage → Categories**. |
| **Manage Attachments** | Attachments | **Manage → Attachments**. |
| **Submit Articles** | Submission | Sending you a text post through the form at `/submit/`; it arrives as a draft. |
| **Add Aggregate**, **Edit Aggregate**, **Delete Aggregate** | Aggregator | The feeds Aggregator turns into posts, under **Manage → Aggregates**. |

[Permissions](../reference/permissions.md) lists every permission with the name themes and modules use for it.

### When you enable a module

A module's new permissions go only to groups that have both **Toggle Extensions** and **Edit Groups**: in a new site, Admin. Attachments also gives its permission to every group with **Change Settings**. That is why Chyrp says "Please remember to update the permission settings for each group." when you enable Comments, Likes, Categorize or Submission.

So after enabling Comments, readers can't comment yet. Tick **Add Comments** for the Guest group, for Member, and for any other group that should comment.

Disabling a module takes its permissions away from every group; Likes keeps them only if you keep its data. When you enable a module again, tick its permissions again for the groups other than Admin.

## What goes wrong

**Nobody can comment after you enabled Comments.** Only Admin got **Add Comments**. Tick it for Guest and Member.

**A user sees "Access Denied" on a page of the admin.** Their group lacks the permission for that page. The message says which kind, such as "You do not have sufficient privileges to change settings."

**You locked yourself out by changing your own group.** Someone else with **Edit Groups** can tick the boxes again. If nobody can, see [Locked out of the admin](../troubleshooting/locked-out.md).

Next: [Let someone write for your site](add-a-writer.md)
