---
title: How feathers work
description: What a Chyrp feather is, how Chyrp loads, enables and disables one, and which of the feathers that come with Chyrp to learn from.
checked: 2.19.0
---

# How feathers work

A feather is a type of post. Each one decides which fields the Write page shows, how a post is saved, and what its title, excerpt and feed entry are. The theme decides how the post looks.

To turn a feather on or off on your site, see [Add features with modules and feathers](../appearance/modules-and-feathers.md). This page is for people who write feathers.

## What a feather is

A feather is a folder in `feathers/` with at least two files, and a template in each theme that shows its posts:

```text
feathers/review/info.yaml
feathers/review/review.php
themes/your_theme/feathers/review.twig
```

The PHP file has the same name as the folder and holds a class named after it in camel case, `Review`, that extends `Feathers` and implements the `Feather` interface. [`info.yaml`](info-yaml.md) gives its name, version and author for the Extend pages.

On every request, Chyrp loads the enabled feathers, makes one object of each class and calls `__init()` on each, before it calls `__init()` on the modules. A feather sets up its fields and filters there, and says which [triggers](triggers.md#triggers-in-feathers) it responds to.

Each enabled feather is a tab on the Write page, in the order of the `enabled_feathers` setting. People who can write posts change the order by dragging the tabs.

## Feathers that come with Chyrp

Chyrp 2.19.0 comes with eight feathers. Only Text is enabled on a new site. Their code is in [feathers/](https://github.com/chyrp/chyrp/tree/v2.19.0/feathers), and Stardust+, the theme that comes with Chyrp, has a template for each.

| Feather | Folder | What it posts | Worth reading for |
| --- | --- | --- | --- |
| Text | `text` | An article with an optional title. | The shortest complete feather |
| Photo | `photo` | An uploaded picture with a caption. | Uploads, deleting files with the post, an option under More Options |
| Quote | `quote` | A quote and its source. | Two text fields, each with its own filters |
| Link | `link` | A link to another site with a description. | Checking an address, changing where its feed entry links with `feed_url` |
| Chat | `chat` | A conversation, such as a chat log. | A custom filter, help for a field |
| Audio | `audio` | An uploaded audio file, with a player and a description. | Uploads, an enclosure in the feed with `feed_item`, a script of its own |
| Video | `video` | An embedded video with a caption. | Help for a field, a preview of its own with `preview_video` |
| File | `file` | An uploaded file to download. | Taking a file from an upload or from an address with `upload_from_url()` |

## Enabling a feather

When someone enables a feather, Chyrp:

1. Loads the feather's PHP file and checks that its class extends `Feathers`.
2. Runs `__install()`, if the class has one.
3. Adds the folder name to the `enabled_feathers` setting, so the feather gets a tab on the Write page.
4. Shows the messages in `notifications` from `info.yaml`. If `uploader` is `true` and the uploads folder is missing or can't be written to, it adds a message about that.

The theme needs a template for the feather: `themes/your_theme/feathers/review.twig`, where `review` is the folder name. Without it, every page that should show one of the feather's posts shows "Template not found" instead. Ship a template for Stardust+ with your feather, and tell people to copy it into the theme they use.

## Disabling a feather

When someone disables a feather, Chyrp runs `__uninstall($confirm)`, if the class has one, and takes the folder name out of `enabled_feathers`. `$confirm` works as for a module: see [Enabling and disabling](module-anatomy.md#enabling-and-disabling).

The feather's posts stay in the database. They aren't shown on the site, in feeds or on Manage Posts until the feather is enabled again.

## Writing a feather

[Anatomy of a feather](feather-anatomy.md) builds a complete feather. Of the ones that come with Chyrp, [Quote](https://github.com/chyrp/chyrp/blob/v2.19.0/feathers/quote/quote.php) is one of the shortest, and [Photo](https://github.com/chyrp/chyrp/blob/v2.19.0/feathers/photo/photo.php) shows uploads.
