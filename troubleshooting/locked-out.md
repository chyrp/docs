---
title: Locked out of the admin
description: 'Get back into the Chyrp admin: reset a lost password, set one in the database, and fix logins that don''t stick or accounts that aren''t active.'
checked: 2.19.0
---

# Locked out of the admin

You log in with your username or your e-mail address, on your site's **Log In** page. When that fails, find the message you see below.

## Reset your password with Lost Password

The message is **Incorrect username and/or password, please try again.** and you don't remember the password.

1. Open your site and click **Lost Password?** under the login form or in the sidebar. Without clean URLs, the address is `/?action=lost_password`.
2. Under **Username or e-mail address**, type either one.
3. Click **Submit**. Chyrp says **An e-mail has been sent to your e-mail address with a link that sends you a new password.**
4. Open the link in the e-mail. It works once, for a day.
5. Chyrp e-mails you a second time, with a new password, and shows the login form.
6. Log in with the new password.
7. Change it to one of your own on the **User Controls** page, `/?action=controls`: type it in both **New Password** fields and click **Update**. Admins can also edit their account in **Manage → Users**.

![The Lost Password form.](../images/troubleshooting/locked-out/lost-password-form.webp)

If Chyrp says **E-Mail could not be sent. Your password hasn't changed.**, or no e-mail comes, the server can't send mail: see [E-mail isn't sent](email.md), and set a new password in the database meanwhile.

If someone else on the site may edit users, such as a second admin, ask them to type a new password for you in **Manage → Users**.

## Set a new password in the database

When no e-mail arrives and nobody else can edit users, write a new password into the database yourself. You need your database tool: phpMyAdmin or Adminer from your hosting panel, `psql`, or `sqlite3`.

1. Open the database Chyrp uses. Its name and, for SQLite, its path are under `sql:` in `includes/config.yaml.php`.
2. Run the statement for your database, with your own login in place of `admin` and a new password in place of `a-new-password`:

<!-- tabs -->

#### MySQL

```sql
UPDATE users SET password = MD5('a-new-password') WHERE login = 'admin';
```

#### PostgreSQL

```sql
UPDATE users SET password = MD5('a-new-password') WHERE login = 'admin';
```

#### SQLite

SQLite has no `MD5()`, so make the hash with PHP first:

```sh
php -r 'echo password_hash("a-new-password", PASSWORD_BCRYPT), "\n";'
```

Then put the line it prints between the quotes:

```sql
UPDATE users SET password = '$2y$12$...' WHERE login = 'admin';
```

<!-- /tabs -->

Then log in with the new password.

When you log in with a password stored as MD5, Chyrp replaces it at once with a safe hash, so it doesn't stay in the database as MD5. If your tables have a prefix, the `prefix` under `sql:` in the settings file, add it to the table name, for example `chyrp_users`.

## You log in and are still logged out

You log in without an error, but the next page shows you as a guest, the login form comes back, or the admin says **You do not have sufficient privileges to view this area.**

### You're at another address than the site's

Chyrp keeps your login in a cookie for the address you logged in at, then sends you on to the address in its settings. When the two differ, for example `www.example.com` and `blog.example.com`, an old domain after a move, or `https://` and `http://`, you arrive logged out. On HTTPS, the cookie is only sent back over HTTPS.

1. Look at the address bar after you log in.
2. Log in at exactly that address, by opening its `/?action=login`.
3. Go to **Settings → General** and check **Chyrp URL**, and **Alternate URL** if it's filled in: Chyrp sends you there after you log in. It must be the address you want your site at, starting with `https://` if your site has HTTPS.
4. Click **Update**.

`www.example.com` and `example.com` count as the same site, so this only happens with other differences.

If you can't reach the admin at all, change the address in `includes/config.yaml.php`: set `chyrp_url` and `url` to your site's address and save the file. See [Move to a new host or address](../upkeep/move.md).

### Your browser blocks the cookie

Chyrp needs one cookie, named `ChyrpSession`, to keep you logged in. Allow cookies for your site in the browser's settings, or try a private window to see whether an extension blocks it.

### The login form leads to "Not Found"

With clean URLs on and a server that doesn't send clean addresses to Chyrp, the login form posts to `/login/` and the server says **Not Found**. Turn clean URLs off in `includes/config.yaml.php`, as ["Not found" with clean URLs](not-found.md#turn-clean-urls-off) shows, and log in again.

### "This request came from another site."

Chyrp refuses a form sent from a page at an address that isn't the site's own. This happens behind a proxy or CDN that passes requests on to your server under another host name, while the address in your browser isn't in **Chyrp URL** either. Set `chyrp_url` and `url` in `includes/config.yaml.php` to the address in your browser, save the file and log in again.

## Your account isn't active yet

The message is **Your account isn't active yet.** The account was created with **Activate by email** on, and the activation link was never opened.

- Open the link from the activation e-mail.
- Or ask an admin to edit the account in **Manage → Users**, tick **Approved?** and click **Update**. The account goes into the default group for new users, unless the admin chooses another **Group**.
- If it's your only admin account, set it active in the database:

```sql
UPDATE users SET approved = TRUE WHERE login = 'admin';
```

## Your group may not use the admin

You log in, but the admin says **You do not have sufficient privileges to view this area.**, or the site says **You are not allowed to view this site.** Your account is in a group without those permissions, for example after someone changed your group, or after a change to the Admin group's permissions.

If another admin can log in, ask them to put your account back into the **Admin** group in **Manage → Users**. Otherwise, move your account into the Admin group in the database:

```sql
UPDATE users SET group_id = (SELECT id FROM groups WHERE name = 'Admin') WHERE login = 'admin';
```

On MySQL and MariaDB, write the table name as `` `groups` ``, in backticks.

If the Admin group itself lost its permissions, give them back in **Manage → Users → Groups** once you're in. See [Groups and permissions](../people/groups.md).
