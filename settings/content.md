---
title: Content settings
description: Choose how many posts a page shows, how readers reach older posts, what your feed holds, where uploads go and how posts are written and published.
checked: 2.17.0
---

# Content settings

**Settings → Content** decides how your posts are listed, fed and written. Like the other settings pages, it needs the **Change Settings** permission.

![The Content settings page, from Posts Per Page to Default Post Status.](../images/settings/content/content-settings.webp)

Change what you need and click **Update**. The table shows what a new site starts with.

| Field | Default |
| --- | --- |
| **Posts Per Page** | 5 |
| **Next Page** | Separate pages |
| **Feed Posts Limit** | 20 |
| **Feed URL** | empty |
| **Uploads Path** | `/uploads/` |
| **Enable Trackbacking** | on |
| **Send Pingbacks** | off |
| **Enable XML-RPC Support** | off |
| **Enable Inline Post Management** | on |
| **Enable WYSIWYG Text Editor** | on |
| **Enable Unicode Emoticons** | on |
| **Default Post Status** | Public |

## Lists of posts

### Posts Per Page

How many posts each page of a list shows: the front page, the archive of a month or day, search results, a tag, a category and an author's posts. Older posts follow on the next page.

Fewer posts make each page load faster; photo and video posts in particular add up. The admin's own lists always show 25 at a time.

### Next Page

What happens when a reader reaches the end of a list:

- **Separate pages:** the list ends with links to the next and previous page, and "Page 1 of 8". Each page has its own address, such as `/page/2/` with clean URLs.
- **Load on click:** following the next-page link adds the next posts below the ones already shown, without leaving the page.
- **Load on scroll:** the next posts are added on their own when the reader nears the bottom.

Posts load in place on the front page, in the archive, in search results, on a tag and in a category. Other lists, such as an author's posts, keep separate pages. Without JavaScript, and for search engines, the next-page link stays a plain link to the next page.

## Your feed

### Feed Posts Limit

How many of the newest posts your feed holds, and the feeds of a tag, a category or a search. Feed readers check the feed now and then and pick up what is new, so 20 is plenty for most sites.

### Feed URL

Empty by default, so your feed is Chyrp's own: `/feed/` with clean URLs, `/?feed` without. Enter another address if your readers should subscribe somewhere else, such as a feed service that counts subscribers.

The feed links your theme puts in each page then point to that address. Chyrp's own feed stays where it was, so the other service can read it.

## Uploads

### Uploads Path

The folder for uploaded pictures and files, relative to the folder Chyrp is in: `/uploads/` is the `uploads` folder next to `index.php`. Use `/../` to go one folder up, for a folder outside Chyrp's.

The web server must be able to write to it. Chyrp warns when you enable a feather or module that uploads files and the folder is missing or isn't writable. See [Folders Chyrp writes to](../hosting/writable-folders.md).

> [!WARNING]
> Changing **Uploads Path** doesn't move any files. Pictures and files uploaded before the change disappear from your posts until you move them into the new folder yourself.

## Pings and remote posting

### Enable Trackbacking

Lets other sites send your posts a trackback: a short note that they wrote about or linked to the post. With the Comments module on, trackbacks appear with the post's comments and wait in **Manage → Comments**, depending on the module's settings. See [Moderate comments](../managing/comments.md).

Turn it off if you only get spam this way.

### Send Pingbacks

When you publish a post, Chyrp tells each site it links to that the post links there, so those sites can show it. Publishing then takes a little longer, the more links the post has. Off by default.

This setting is only about the pings your site sends. Pingbacks from other sites to yours arrive whatever you choose here.

### Enable XML-RPC Support

Lets apps on your computer or phone, such as MarsEdit, write and edit posts on your site. Off by default.

The app needs your site's address and a user's name or e-mail address and password. That user's group needs the permission for what the app does, such as **Add Posts**. Turn it on only if you use such an app.

## Writing

### Enable Inline Post Management

On by default. A post's **Edit** link on your site opens the post's form right there, in place of the post, instead of taking you to the admin. **Delete** asks and then removes the post from the page.

Turn it off to always edit in the admin.

### Enable WYSIWYG Text Editor

On by default. The body of a post or page gets a toolbar for headings, bold, italics, lists, quotes, links and pictures, and shows the text formatted as you write. **HTML** on the toolbar switches to the HTML underneath.

Turn it off for a plain text box. That suits you better if you write in Markdown with the Markdown module, or paste in HTML you wrote elsewhere. See [Format your text](../writing/format-your-text.md).

### Enable Unicode Emoticons

On by default. Typed emoticons in posts and pages are shown as emoji: `:)` becomes 😀, `<3` becomes 😍 and `:D` becomes 😃. The text you saved doesn't change; only what readers see.

Readers whose browser is Chrome, or built on it such as Edge, see the emoticons as you typed them.

### Default Post Status

The status that the Write page chooses for a new post. Everyone writing can still pick another one for each post.

- **Public:** everyone who may view the site sees the post.
- **Private:** only groups with **View Private Posts** see it.
- **Scheduled:** hidden until the date and time you give the post; then it is published. Groups with **View Scheduled Posts** see it before then.
- **Registered Only:** only people who are logged in see it.
- A group, such as **Friend**: only that group's members, and the post's author, see it.

Most sites keep **Public**. A site where an editor reads everything first can choose a group of editors. [Drafts, scheduled and private posts](../writing/drafts-and-private-posts.md) explains each status in full.

## What goes wrong

**Pictures in older posts are missing.** **Uploads Path** changed. Move the files from the old folder into the new one, or set the path back.

**Uploads fail with a message about the folder.** The folder in **Uploads Path** doesn't exist or the web server can't write to it. See [Uploads fail or are too large](../troubleshooting/uploads.md).

Next: [User settings](users.md)
