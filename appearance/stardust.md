---
title: The Stardust+ theme
description: 'The parts of Stardust+, Chyrp''s default theme: the top band, admin bar, posts, sidebar and footer, on phones and in dark mode.'
checked: 2.17.0
---

# The Stardust+ theme

Stardust+ is the theme every new Chyrp site starts with. It keeps the look of the original Stardust theme: a black band at the top with the site's name in italics, Palatino headings, dotted grey backgrounds and a black label under each post. It has a dark mode and fits phones.

Its folder is `themes/stardust`, and **Extend → Themes** lists it as **Stardust+**. Sites that used the older Stardust have Stardust+ after upgrading.

![The front page of a site in Stardust+: the top band, posts on the left, the sidebar on the right.](../images/appearance/stardust/stardust-front.webp)

## The parts of a page

### The top band

Your **Site Name** in large italics, and your **Description** under it, both from **Settings → General**. Clicking the name leads to the front page.

On the right is the button for light and dark; see [Light and dark](#light-and-dark).

### The admin bar

People who can write or run the site see a thin bar above the top band, once they are logged in. It holds what their group may do:

- **Write**, or **Write Draft** for groups that may only save drafts
- **Add Page**
- **Your Drafts**
- **Admin**, for groups with **Change Settings** or **Toggle Extensions**
- **Close**, which hides the bar

**Toggle Admin Bar** in the sidebar brings it back. Readers and guests never see the bar.

### Posts

Each post shows its contents the way its feather draws it, then a black label with:

- the time it was posted, which links to the post's own page
- its category, with the Categorize module
- the number of comments, with the Comment System module
- its tags, with the Tagginator module

Next to the label, people who may change the post see **Edit** and **Delete**. Under it, the Likes module shows its heart.

A dotted band with the date comes before the first post of each day. A pinned post has a red **!** and stays above all others.

At the end of the list, **Next →** and **← Previous** lead to older and newer posts, and "Page 1 of 8" next to them. **Settings → Content → Next Page** can load the next posts in place instead.

### The sidebar

From top to bottom:

- **Search**, a box that searches your posts.
- **Pages**: your pages that are shown in the list, with sub-pages under their parent. See [Write a page](../writing/write-a-page.md).
- **Welcome, …!**: **Log In**, **Register** (if registration is on) and **Lost Password?** for guests; **User Controls**, **Toggle Admin Bar** and **Log Out** for people who are logged in.
- Whatever your modules add.
- **Tags**, with the number of posts for each, and **All →** for the full list. On a tag's page, **(+)** next to another tag shows the posts that have both.
- **Archives**: each month with posts, with their number, and **All →**.

A part with nothing in it, such as **Tags** on a site without tags, isn't shown.

### The footer

"Stardust+ theme © 2026 Chyrp", and an **atom** button that links to your site's feed.

### On a phone

On a narrow screen, the sidebar moves below the posts, and everything fits the width without scrolling sideways.

## Light and dark

Stardust+ follows the reader's system: a phone or computer set to dark mode gets the dark colors, one in light mode the light ones.

The round button in the top band (1) switches between them: a moon in light mode, a sun in dark mode. The choice is remembered in that browser, for your site, until the reader switches back. Switching back to what the system uses makes the site follow the system again.

![The top band of Stardust+, with the button for light and dark marked (1).](../images/appearance/stardust/theme-toggle.webp)

Each reader chooses for themselves; there is no setting for a site that is always dark. The admin has a switch of its own, next to **Log Out ›**, that works the same way.

Without JavaScript, the button isn't shown, and the site follows the system.

To change the colors themselves, see [Change the theme's colors](theme-colors.md).

## Where things come from

| What you see | Where you change it |
| --- | --- |
| The name and the line under it | **Settings → General** |
| How many posts a page shows | **Settings → Content** |
| The Pages list | Each page's **Show in pages list?** when you write it |
| Tags, categories, comments, likes | The modules under **Extend → Modules** |
| The colors | The theme's stylesheet; see [Change the theme's colors](theme-colors.md) |

Next: [Change the theme's colors](theme-colors.md)
