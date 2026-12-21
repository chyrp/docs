---
title: Text feather
description: Write a text post in Chyrp, such as an article, a note or a list, with or without a title, and see how it looks on your site.
checked: 2.17.0
---

# Text feather

The Text feather posts writing: an article, a note, a list, a recipe. It is the only feather a new site has turned on. A text post needs nothing but its body.

## Write a text post

1. Click **Write**, then the **Text** tab.
2. Type a **Title**, or leave it empty for a short note.
3. Write the post in **Body**.
4. Click **Publish**.

![The Write page with the Text feather: Title, Body, and the Publish and Save buttons.](../images/feathers/text/feather-text-form.webp)

To keep the post to yourself for now, click **Save** instead: it becomes a draft. [Write a post](../writing/write-a-post.md) explains the buttons and **More Options** below them, which every feather shares.

## The fields

| Field | What it does |
| --- | --- |
| **Title** (optional) | Shown as the post's heading. Chyrp also makes the post's address from it: "Low tide at the quay" becomes `low-tide-at-the-quay`. |
| **Body** | The post itself. Required: a post without one isn't saved. |

A post without a title gets its name from the first line of its body, cut at 75 characters. That name is used in the browser's title bar, in the feed and under **Manage → Posts**. Its address becomes `text.` and the post's number, such as `text.41`, unless you type a **Slug** under **More Options**.

## Formatting the body

With **Enable WYSIWYG Text Editor** on in **Settings → Content**, as it is on a new site, **Body** has a toolbar for bold, italics, headings, lists, links, pictures and more. Without it, **Body** is a plain text box: write HTML, or turn on the [Markdown](../modules/markdown.md) module and write Markdown. [Format your text](../writing/format-your-text.md) compares the ways.

To show only the start of a long post on the home page, turn on the Read More module and put `<!--more-->` where the cut should be. Readers see a link to the rest.

## How it looks

In Stardust+, a text post with a title shows the title as a heading, linked to the post's own page, and the body under it. A post without a title shows the body alone. Below each post are its time, category, comments and tags, when the modules for them are on.

In the feed, the entry's title is the post's title, or its first line, and its content is the whole body.

## If something goes wrong

- **"Body can't be blank."** You clicked **Publish** or **Save** with an empty body. Go back and write something in it.
- **The address isn't the title.** Chyrp keeps addresses unique. If another post already uses `low-tide-at-the-quay`, the new one becomes `low-tide-at-the-quay-2`. Type your own **Slug** under **More Options** to choose it.

Next: [Photo](photo.md)
