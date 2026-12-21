---
title: User settings
description: Decide whether visitors can register, whether they confirm their e-mail address first, how avatars look, and which groups new users and guests belong to.
checked: 2.17.0
---

# User settings

**Settings → Users** decides who can join your site and what they can do when they do. It needs the **Change Settings** permission.

![The User settings page with Registration, Activate by email, Enable Recaptcha, Gravatar and the two group choices.](../images/settings/users/user-settings.webp)

Change what you need and click **Update**.

| Field | Default |
| --- | --- |
| **Registration** | off |
| **Activate by email** | off |
| **Enable Recaptcha** | off |
| **Gravatar** | on |
| **Default Gravatar** | Mystery person |
| **Default User Group** | Member |
| **"Guest" Group** | Guest |

## Who can join

### Registration

Tick **Allow people to register** to let visitors make an account themselves. Your theme then shows a **Register** link next to **Log In**, and the registration form asks for a username, an e-mail address and a password twice.

Off by default: only people with **Add Users** can make accounts, under **Manage → Users**. Keep it off unless visitors gain something from an account, such as commenting under their own name or reading posts for registered users only.

### Activate by email

Tick **Should users activate by email?** to make each new account wait until its owner follows a link that Chyrp e-mails to them. Until then, the account can't log in, and it is in the "Guest" group. Following the link moves it to the **Default User Group**.

This stops people from registering with addresses that aren't theirs. Your server has to be able to send e-mail; test it by registering once yourself. See [E-mail isn't sent](../troubleshooting/email.md).

### Enable Recaptcha

Tick **Use recaptcha to prevent bots from registering.** to check each registration with Google reCAPTCHA. It needs the reCAPTCHA module, enabled under **Extend → Modules**, and its keys under **Settings → reCAPTCHA**. Without the module, ticking this does nothing.

reCAPTCHA protects only the registration form. See [reCAPTCHA](../modules/recaptcha.md).

[Registration and logging in](../people/registration-and-login.md) shows each of these from the visitor's side.

## Avatars

### Gravatar

On by default: **Show a user's Gravatar where they have no avatar of their own.** A Gravatar is the picture someone has chosen for their e-mail address at gravatar.com. Stardust+ shows it next to comments by registered users.

Turn it off if you don't want your visitors' browsers to load pictures from Gravatar's servers. Users who uploaded an avatar of their own under **User Controls** still have it.

### Default Gravatar

What Gravatar shows for an e-mail address that has no picture there: **Gravatar logo**, **Mystery person** (the default, a grey silhouette), **Identicon**, **Monster**, **Wavatar**, **Retro**, **Robot** or **Blank**. **Identicon**, **Monster**, **Wavatar**, **Retro** and **Robot** are patterns made from the address, so each person gets their own.

## Groups

### Default User Group

The group new accounts join, whether visitors register or you add them. New sites choose **Member**, which may view the site. When you enable a module such as Comments, tick its new permissions, such as **Add Comments**, for Member too.

To let everyone who registers write posts, choose a group that may do that. It is safer to keep **Member** and move the people you trust by hand. See [Let someone write for your site](../people/add-a-writer.md).

### "Guest" Group

What visitors who aren't logged in may do. New sites choose **Guest**, which may view the site.

To make your whole site private, take **View Site** away from the Guest group under **Manage → Groups**. Visitors then see "Access Denied" everywhere except the pages to log in, register and get a new password. See [Groups and permissions](../people/groups.md).

On such a site, the links in activation e-mails lead to "Access Denied" too. Turn **Activate by email** off and approve new accounts yourself.

> [!WARNING]
> Don't choose a group with more permissions, such as Admin, as the "Guest" group: every visitor could then do what that group may do.

## What goes wrong

**New users can't log in: "Your account isn't active yet."** They haven't followed the activation link, or its e-mail never arrived. Open the user under **Manage → Users**, tick **Approved?** and choose their **Group**, because unactivated accounts are still in the "Guest" group.

**Registration says "Incorrect captcha code."** The reCAPTCHA keys are wrong or for another domain. Check them under **Settings → reCAPTCHA**, or untick **Enable Recaptcha** until they are right.

**The Register link doesn't show.** **Registration** is off, or your theme doesn't have the link. Stardust+ shows it in the sidebar and under the login form.

Next: [Clean URLs and post addresses](clean-urls.md)
