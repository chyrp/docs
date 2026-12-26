---
title: Troubleshooting
description: Find the fix when a Chyrp site shows a blank page or Not Found, locks you out, sends no e-mail or turns uploads away.
checked: 2.19.0
---

# Troubleshooting

Find what you see in the list below and follow the link. Each page starts with the messages Chyrp and the web server show, then gives the fix.

## The site doesn't load

- The page is white, or the browser says "500" or "HTTP ERROR 500": [A blank page or "500"](blank-page.md).
- Chyrp shows **Chyrp can't read its settings.**: [A blank page or "500"](blank-page.md#the-settings-file-is-damaged).
- Chyrp shows **Database Error**: [A blank page or "500"](blank-page.md#chyrp-cant-reach-its-database).
- Chyrp shows **Template Missing** or an **Error** that names a `.twig` file: [A theme or module broke the site](broken-extension.md#a-theme-is-broken-or-missing).
- The site broke right after you enabled a module or feather, or edited a theme: [A theme or module broke the site](broken-extension.md).

## Pages are missing

- The front page works, but posts, pages, tags and the login form give the web server's **Not Found** page: ["Not found" with clean URLs](not-found.md).
- Your theme's **Not Found** page ("Sorry, but you are looking for something that isn't here.") shows for a post that exists: ["Not found" with clean URLs](not-found.md#your-themes-not-found-page).

## You can't get in

- You forgot your password: [Locked out of the admin](locked-out.md#reset-your-password-with-lost-password).
- The Lost Password e-mail never comes: [Locked out of the admin](locked-out.md#set-a-new-password-in-the-database).
- You log in and still look logged out, or the admin says **You do not have sufficient privileges to view this area.**: [Locked out of the admin](locked-out.md#you-log-in-and-are-still-logged-out).
- **Your account isn't active yet.**: [Locked out of the admin](locked-out.md#your-account-isnt-active-yet).

## Mail and files

- Lost Password, activation or comment e-mails don't arrive: [E-mail isn't sent](email.md).
- **Couldn't upload file.**, **A file is larger than 2M, the most this server accepts.**, **Invalid security key.** after an upload, or **413 Request Entity Too Large**: [Uploads fail or are too large](uploads.md).
- A message tells you to **CHMOD** a folder, or says a file **is not writable**: [Chyrp can't write its files](cant-write-files.md).

## Still stuck

Ask on the forum or open an issue, as [Get help](../start/get-help.md) describes. Say which Chyrp and PHP versions you run, which web server and database, and copy the exact message from the page and from the error log.
