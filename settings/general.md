---
title: General settings
description: Set your Chyrp site's name, description, URL, contact e-mail address, time zone and language, the cookie notice and the update check.
checked: 2.22.0
---

# General settings

**Settings → General** holds what your whole site is: its name, where it lives, who answers e-mail and what time it is there. You need a group with the **Change Settings** permission to open it; the Admin group has it.

![The General settings page with the site name, addresses, time zone, language, the two checkboxes and Admin Menu.](../images/settings/general/general-settings.webp)

Change any field, then click **Update** at the bottom. Chyrp says "Settings updated." and the change applies to the next page anyone opens.

## The fields

### Site Name

The name at the top of every page of your site, in the browser tab and in your feed. The installer fills it in from the **Site Name** you gave there.

Stardust+ shows it in the black band at the top. Leave it empty and Stardust+ shows "Chyrp" instead.

### Description

One or two lines about your site. Stardust+ shows it under the name in the top band, and it is your site's description for search engines (the page's `description` tag) and in the feed.

Leave it empty if you don't want a line under the name.

### Chyrp URL

The address where Chyrp's files are, without a slash at the end, such as `https://example.com` or `https://example.com/blog`. The installer sets it to the address you installed from.

Chyrp builds every link to its own files from it: the admin, the scripts and stylesheets, uploaded pictures and the links in e-mails it sends. Without an **Alternate URL**, it is also the address of your posts and pages.

Change it when your site moves to another address. See [Move to a new host or address](../upkeep/move.md).

> [!WARNING]
> A wrong **Chyrp URL** breaks the admin's styles and links at once, including this page. If that happens, correct `chyrp_url` in `includes/config.yaml.php` on the server.

### Alternate URL

Empty by default. Fill it in only if visitors should reach your site at another address than the one where Chyrp's files are, for example when Chyrp is in a `/chyrp` folder and your site should be at `/`.

Links to posts, pages, tags and the feed then use the **Alternate URL**; the admin and Chyrp's own files stay at the **Chyrp URL**. The other address also needs an `index.php` that loads Chyrp's. The **?** next to the field gives that file's contents and the steps.

To stop using it, empty the field and click **Update**. Your site's address is then the **Chyrp URL** again.

### Contact E-Mail Address

Your address, filled in from the installer. The e-mails that ask new users to activate their account come from it, and so do the Comment System module's e-mails about new comments. Lost-password e-mails are sent with the server's own sender address, which PHP's `sendmail_from` setting or your host decides.

Use an address at your own domain if you can. Many mail servers turn away messages that claim to come from a free mail service but are sent from another server. When e-mail doesn't arrive, see [E-mail isn't sent](../troubleshooting/email.md).

### What time is it?

Your site's time zone. Each choice shows the time there now, so you can pick the one where the clock is right, such as "12/21/26 16:13 — Europe/London".

Chyrp shows the dates and times of posts and comments in this zone, and publishes scheduled posts when that time comes in it. Changing it doesn't change when a post was written, only the time shown for it.

### Language

The language of the admin and of the texts your theme takes from Chyrp, such as "Log In" or "Page 1 of 2". Chyrp comes with **English (US)** only; the list shows every translation installed in `includes/locale/`.

Your posts and pages stay in whatever language you write them in.

### Notify visitors about cookies?

On by default. Each visitor sees "By browsing this website you are agreeing to our use of cookies." once, on the first page they open. Chyrp then remembers that for a year in that browser.

Chyrp uses a cookie to keep people logged in. Whether your site needs to tell visitors about it depends on the laws where you and they are. Turn it off if you don't want the notice.

### Check for Updates?

On by default. Once a day, when someone with **Change Settings** opens the admin, Chyrp asks GitHub for the latest release. If it is newer than yours, the admin shows "Chyrp v… is available, you have v…" with a **Learn More** link to the release notes and how to upgrade.

Chyrp never updates itself. Turn this off on a server that can't reach GitHub, or if you follow releases another way. See [Upgrade Chyrp](../upkeep/upgrade.md).

### Admin Menu {since 2.22}

How the admin lists the pages of each section:

- **Tab row**, the default: Manage's pages are a row of tabs above the page, sorted into Content, People, Modules and Data. Spam is a tab of **Comments** and Groups a tab of **Users**. Write, Settings and Extend keep their own row of tabs.
- **Side column**: Manage's, Settings' and Extend's pages are listed in a column beside the page, and Write's column lists the feathers and **Page**. Spam and Groups are items of their own. Drag the feathers in Write's column to change their order.

The setting is the same for everyone who uses the admin.

## What goes wrong

**The admin has no styles after you changed the Chyrp URL.** The new address is wrong or doesn't lead to your site yet. Put the old address back in `chyrp_url` in `includes/config.yaml.php`, or wait until the new address works.

**Every post link leads to a missing page after you set an Alternate URL.** The address in **Alternate URL** has no `index.php` that loads Chyrp. Empty the field until it has one.

**The times on posts are an hour or more off.** Choose the right zone under **What time is it?**; daylight saving time follows from the zone.

Next: [Content settings](content.md)
