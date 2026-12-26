---
title: Permissions
description: Every permission in Chyrp and its modules, what it allows, which groups have it on a new site, and how to add your own.
checked: 2.19.0
---

# Permissions

A permission is something a group may do. Every user is in one group, and visitors who aren't logged in are in the guest group. To change what a group may do, go to **Manage → Users → Groups**, click **edit** next to the group and tick or untick its permissions. [Groups and permissions](../people/groups.md) walks through it.

The page for editing a group sorts the permissions under the headings below, with columns for viewing, adding, editing and deleting. This page lists them in the same order, with the key that modules and themes check with `can()`.

![The permissions of the Member group, sorted under Site, Posts, Drafts, Pages, Comments, Users, Groups and Other.](../images/reference/permissions/edit-group-permissions.webp)

## The groups on a new site

The installer makes five groups:

| Group | What it's for | Permissions |
| --- | --- | --- |
| Admin | The person who installed Chyrp. | All of Chyrp's own permissions. |
| Member | New users who register on the site. | View Site |
| Friend | People who may also see private and scheduled posts. | View Site, View Private Posts, View Scheduled Posts |
| Banned | Users you've shut out. | None |
| Guest | Visitors who aren't logged in. | View Site |

Which group new users join, and which one guests are in, is set under **Settings → Users**: **Default User Group** is Member and **“Guest” Group** is Guest on a new site.

Permissions with "Own" in their name, such as Edit Own Posts, cover what a user wrote while logged in. They do nothing for the guest group, because Chyrp can't tell one guest from another.

## Chyrp's own permissions

### Site

| Permission | Key | What it allows | On a new site |
| --- | --- | --- | --- |
| View Site | `view_site` | See the site and open the admin area at all. Without it, a visitor sees "Access Denied" on every page except those to log in, log out, register, activate an account and reset a password. | Admin, Member, Friend, Guest |
| Change Settings | `change_settings` | Every page under **Settings**, the settings pages of modules, **Import** and **Export** under Manage, and the **Themes** page, where the theme is chosen. Also the notice of a new Chyrp version. | Admin |
| Toggle Extensions | `toggle_extensions` | The **Extend** tab: enabling and disabling modules and feathers. | Admin |

The links to **Themes** and to the Theme Editor are under Extend, so a group needs both Toggle Extensions and Change Settings to reach and use them.

### Posts

| Permission | Key | What it allows | On a new site |
| --- | --- | --- | --- |
| View Private Posts | `view_private` | See posts whose status is Private. Together with Edit Posts or Delete Posts, it also shows posts limited to other groups in the admin. | Admin, Friend |
| View Scheduled Posts | `view_scheduled` | See scheduled posts before their time comes. | Admin, Friend |
| Add Posts | `add_post` | Publish posts. A group with Add Drafts but not Add Posts can only save drafts. | Admin |
| Edit Posts | `edit_post` | Edit every post. | Admin |
| Edit Own Posts | `edit_own_post` | Edit posts they wrote, drafts included. | Admin |
| Delete Posts | `delete_post` | Delete every post. | Admin |
| Delete Own Posts | `delete_own_post` | Delete posts they wrote, drafts included. | Admin |

### Drafts

| Permission | Key | What it allows | On a new site |
| --- | --- | --- | --- |
| View Drafts | `view_draft` | See everyone's drafts. | Admin |
| View Own Drafts | `view_own_draft` | See their own drafts. | Admin |
| Add Drafts | `add_draft` | Write posts and save them as drafts. | Admin |
| Edit Drafts | `edit_draft` | Edit everyone's drafts. | Admin |
| Edit Own Drafts | `edit_own_draft` | Edit their own drafts. | Admin |
| Delete Drafts | `delete_draft` | Delete everyone's drafts. | Admin |
| Delete Own Drafts | `delete_own_draft` | Delete their own drafts. | Admin |

### Pages

| Permission | Key | What it allows | On a new site |
| --- | --- | --- | --- |
| View Pages | `view_page` | See pages that don't have **Allow everyone to view?** ticked. | Admin |
| Add Pages | `add_page` | Write pages. | Admin |
| Edit Pages | `edit_page` | Edit every page, and change their order and parents on Manage Pages. | Admin |
| Delete Pages | `delete_page` | Delete pages. | Admin |

### Users

| Permission | Key | What it allows | On a new site |
| --- | --- | --- | --- |
| Add Users | `add_user` | Add users under **Manage → Users**. | Admin |
| Edit Users | `edit_user` | Edit any user, including their group and password. | Admin |
| Delete Users | `delete_user` | Delete users. | Admin |

### Groups

| Permission | Key | What it allows | On a new site |
| --- | --- | --- | --- |
| Add Groups | `add_group` | Add groups. | Admin |
| Edit Groups | `edit_group` | Rename groups and change their permissions. | Admin |
| Delete Groups | `delete_group` | Delete groups. Deleting a group that has users also needs Edit Users, because they move to another group; deleting the default or the guest group also needs Change Settings. | Admin |

## Permissions that modules add

A module adds its permissions when it's enabled and removes them when it's disabled. When it adds one, every group that has both Toggle Extensions and Edit Groups gets it, so on a new site only Admin has them. Tick them for other groups yourself.

| Permission | Key | Module | Under | What it allows |
| --- | --- | --- | --- | --- |
| Add Comments | `add_comment` | Comment System | Comments | Write comments on posts whose **Comment Status** is Open, or Registered Only for logged-in users. |
| Add Comments to Private Posts | `add_comment_private` | Comment System | Comments | Also comment on posts whose Comment Status is Private. |
| Edit Comments | `edit_comment` | Comment System | Comments | Edit every comment, approve it, deny it or mark it as spam. |
| Edit Own Comments | `edit_own_comment` | Comment System | Comments | Edit comments they wrote. |
| Delete Comments | `delete_comment` | Comment System | Comments | Delete every comment. |
| Delete Own Comments | `delete_own_comment` | Comment System | Comments | Delete comments they wrote. |
| Can Use HTML In Comments | `code_in_comments` | Comment System | Comments | Keep all HTML in their comments. Other comments keep only the tags listed in **Allowed HTML Tags** in the comment settings. |
| Like Posts | `like_post` | Likes | Posts | Like posts. |
| Unlike Posts | `unlike_post` | Likes | Posts | Take back a like. |
| Add Aggregate | `add_aggregate` | Aggregator | Other | Add feeds to import, under **Manage → Aggregates**. |
| Edit Aggregate | `edit_aggregate` | Aggregator | Other | Change aggregates. |
| Delete Aggregate | `delete_aggregate` | Aggregator | Other | Delete aggregates. |
| Manage Attachments | `manage_attachments` | Attachments | Other | The **Manage → Attachments** page. Attachments also gives it to every group with Change Settings. |
| Manage Categories | `manage_categorize` | Categorize | Other | Add, edit and delete categories under **Manage → Categories**. |
| Submit Articles | `submit_article` | Submission | Other | Send a post through the form at `/submit/`, or `/?action=submit` without clean URLs. It's saved as a draft. |

Likes is the exception when it's disabled: it removes its permissions only if you choose to delete its data.

Other modules use Chyrp's own permissions:

| Module | Needs |
| --- | --- |
| Tagginator | **Manage → Tags** appears for people who may edit at least one post. Renaming and deleting tags needs Edit Posts. |
| Theme Editor | Change Settings, and Toggle Extensions for the link under Extend. |
| Sitemap | Serves `/sitemap.xml` only if the guest group has View Site. |
| Settings pages of modules, such as Comments, Attachments, Aggregation and reCAPTCHA | Change Settings |

## Add a permission of your own

A module adds a permission with `Group::add_permission()` in `__install()` and checks it with `can()`. [The permission](../develop/module-anatomy.md#the-permission) in Anatomy of a module shows how.
