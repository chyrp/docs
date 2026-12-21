---
title: Registration and logging in
description: Log in with a username or e-mail address, get a new password, and let visitors register, with or without an activation e-mail.
checked: 2.17.0
---

# Registration and logging in

Everything on this page happens on your site, not in the admin, so it looks the way your theme draws it. The pictures show Stardust+, the theme that comes with Chyrp.

## Log in

1. Click **Log In** in your site's sidebar.
2. Type your username or your e-mail address into **Username or e-mail address**.
3. Type your **Password**.
4. Click **Log In**.

![The Log In form of Stardust+, with the Lost Password? and Register links under it.](../images/people/registration-and-login/log-in.webp)

Chyrp says "Logged in." and takes you back to the page you came from. You stay logged in on that browser for 30 days, until you log out.

The admin is at `/admin/` on your site. Opened without logging in, it says "Access Denied" with a **Log In →** link.

### Log out

Click **Log Out** in the sidebar, or **Log Out ›** in the admin.

## Get a new password

If you forgot your password, Chyrp e-mails you a link that gets you a new one.

1. Click **Lost Password?** in the sidebar or under the login form.
2. Type your username or e-mail address.
3. Click **Submit**.
4. Open the e-mail "Lost Password Request" and follow its link. The link works once, for a day.
5. Chyrp e-mails you a second time, with a new password.
6. Log in with it, then choose your own password under **User Controls**, at **New Password** and once more below.

Your old password keeps working until step 4. If you didn't ask for the e-mail, ignore it.

If the page says "E-Mail could not be sent. Your password hasn't changed.", your server can't send e-mail. Someone with **Edit Users** can set a new password for you under **Manage → Users**; see [Users](users.md#edit-a-user). For your own admin account, see [Locked out of the admin](../troubleshooting/locked-out.md).

## Let visitors register

By default, only you add accounts. To let visitors make their own:

1. Go to **Settings → Users**.
2. Tick **Allow people to register**.
3. Decide whether they confirm their address first: tick **Should users activate by email?** for that.
4. Click **Update**.

Your sidebar now has a **Register** link. New accounts join the **Default User Group**, Member unless you chose another. Before you open registration, check what that group may do under **Manage → Groups**.

[User settings](../settings/users.md) explains each choice, including reCAPTCHA against bots.

### What a visitor does to register

1. Click **Register**.
2. Fill in **Username**, **E-Mail**, **Password** and the password once more.
3. Click **Register**.

![The Register form of Stardust+.](../images/people/registration-and-login/register.webp)

Without activation, the visitor is logged in at once: "Registration successful."

With activation, Chyrp says "The email address you provided has been sent details to confirm registration." The e-mail, "… Registration Pending", holds a link. Following it says "Your account is now active. Welcome aboard!", and the visitor can log in.

## Approve an account by hand

When an activation e-mail never arrives, you can activate the account yourself.

1. Go to **Manage → Users**.
2. Click **edit** next to the user.
3. Tick **Approved?**.
4. Choose their **Group**, such as **Member**.
5. Click **Update**.

> [!WARNING]
> Always choose the group in step 4. An account that hasn't been activated is still in the "Guest" group, which the list leaves out, so the list shows its first group instead: **Admin**. Clicking **Update** without changing it makes the new user an administrator.

## What goes wrong

**"Incorrect username and/or password, please try again."** Check the spelling; passwords are case-sensitive, usernames and e-mail addresses are not. Use **Lost Password?** if that doesn't help.

**"Your account isn't active yet."** The account hasn't been activated, or someone unticked **Approved?**. Follow the link in the activation e-mail, or ask the site's owner.

**"Registration Disabled".** The site doesn't let visitors register. The owner can turn it on under **Settings → Users**.

**"That username is already in use."** or **"That e-mail address is already in use."** Another account has it. Log in with that account, or use **Lost Password?** if it is yours.

**The activation or password e-mail never arrives.** Look in the spam folder first. If it isn't there, the server isn't sending e-mail; see [E-mail isn't sent](../troubleshooting/email.md).

Next: [Change the theme](../appearance/change-the-theme.md)
