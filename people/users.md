---
title: Users
description: Add, find, edit and delete the accounts on your site, and decide what happens to a deleted user's posts and pages.
checked: 2.17.0
---

# Users

Everyone who logs in to your site has a user account: you, the people who write with you and, if you allow it, readers who register. Each account belongs to one group, and the group decides what it may do. You manage accounts under **Manage → Users**.

![Manage → Users, listing each user's name, e-mail address, group and the date they joined.](../images/people/users/manage-users.webp)

You see this page if your group has **Add Users**, **Edit Users** or **Delete Users**. The Admin group has all three.

## Find a user

The list shows 25 users at a time, in the order they joined, with their name, e-mail address, group and the day they joined. A user with a full name shows it, with their username in brackets.

Type into **Search…** and click **Search →** to find users by username, full name, e-mail address or website. To list a group's members, search for `group:Member`; the **?** next to **Search…** explains these keywords.

## Add a user

1. Go to **Manage → Users**.
2. Click **New User**.
3. Fill in the form, as below.
4. Click **Add User**.

Chyrp says "User added." Give the new user their username and password; Chyrp doesn't e-mail them.

![The New User form, with its Settings and Information parts.](../images/people/users/new-user.webp)

Under **Settings**:

- **Login:** the username, which they log in with. It can't be in use already, as a username or as an e-mail address.
- **Group:** what they may do. The **Default User Group** from **Settings → Users** comes first. See [Groups and permissions](groups.md).
- **Password** and **Confirm:** the same password twice.

Under **Information**:

- **Full Name:** shown instead of the username where your theme names authors. Optional.
- **E-Mail:** required, and only one account can have each address. They can log in with it instead of their username, and their lost-password e-mails go there.
- **Website:** optional. `http://` is added if you leave it out.
- **Bio:** a few lines about them, for themes that show it. Optional.
- **Approved?:** ticked, so the account can log in at once. Untick it to make an account that can't log in yet.

## Edit a user

1. Go to **Manage → Users**.
2. Click **edit** in the user's row.
3. Change what you need.
4. Click **Update**.

The Edit form has the same fields, plus **New Password?** and **Confirm**. Leave both empty to keep the user's password; fill in both to give them a new one. They are not told; tell them yourself.

Users change their own full name, e-mail address, website, avatar and password themselves, under **User Controls** on your site. Their username, bio and group only someone with **Edit Users** can change.

### Stop someone from logging in

Untick **Approved?** and click **Update**. The account keeps its posts and comments, but logging in says "Your account isn't active yet." Tick it again to let them back in.

To keep someone off the site entirely, also move them to the **Banned** group, which may do nothing at all, not even view the site.

Chyrp won't let you untick **Approved?** for your own account. It also won't let you take the last approved account that can manage users out of a group that can: someone always keeps **Edit Users**.

## Delete a user

1. Go to **Manage → Users**.
2. Click **delete** in the user's row.
3. Chyrp lists the user's posts, drafts and pages. Choose what happens to them, as below.
4. Click **DESTROY!**

![The page that asks what happens to a deleted user's posts and pages.](../images/people/users/delete-user.webp)

For posts and drafts, choose one:

- **Attribute posts to:** and a user from the list. The posts stay where they are, under that user's name. The list starts with you.
- **Delete posts.** The posts are deleted with the user, with their comments.

Pages have the same two choices: **Attribute pages to:** or **Delete pages.** A deleted page's sub-pages stay, moved to the top level.

Comments the user wrote on other posts stay, under the name they gave.

> [!WARNING]
> Deleting can't be undone. If you only want to stop the user, untick **Approved?** instead.

You can't delete the last account that can manage users, so your site always has one.

## What goes wrong

**"That username is already in use."** Another account has that username, or uses it as its e-mail address. Choose another.

**"Invalid e-mail address."** Chyrp accepts addresses whose last part has two to four letters, such as `.com` or `.info`. An address at a longer domain ending, such as `.photography`, is refused; use another address for now.

**A user sees "Access Denied" after logging in.** Their group is **Banned**, or another group without **View Site**. Check the **Group** on their Edit form.

Next: [Groups and permissions](groups.md)
