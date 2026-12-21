---
title: Feathers
description: What a feather is, the eight that come with Chyrp, and where to start making one.
checked: 2.11.1
---

# Feathers

A feather is a type of post. Each one decides which fields the Write page shows, how a post is saved and what its title, excerpt and feed entry are. The theme decides how the post looks.

## Feathers that come with Chyrp

Chyrp 2.11.1 comes with eight feathers. Only Text is enabled on a new site.

| Feather | Folder | What it posts |
| --- | --- | --- |
| Text | `text` | An article with an optional title. |
| Photo | `photo` | An uploaded picture with a caption. |
| Quote | `quote` | A quote and its source. |
| Link | `link` | A link to another site with a description. |
| Chat | `chat` | A conversation, such as a chat log. |
| Audio | `audio` | An uploaded audio file, with a player and a description. |
| Video | `video` | An embedded video with a caption. |
| File | `file` | An uploaded file to download. |

## Installing a feather

1. Upload the feather's folder to `feathers/`.
2. Make sure your theme has a template for it: `themes/your_theme/feathers/name.twig`, where `name` is the feather's folder name. The Stardust theme that comes with Chyrp has templates for the eight feathers above. For any other feather, use the template its author provides.
3. Go to Extend, then Feathers, and drag it from Disabled to Enabled. On a phone, open its description and press Enable.

The feather now has its own tab on the Write page.

Don't skip the template. Without it, every page that should show one of the feather's posts shows an error instead.

Feathers that take uploads need an uploads folder that the web server can write to. Chyrp tells you if it isn't there or isn't writable when you enable the feather.

## Disabling a feather

Drag it back to Disabled. Its posts stay in the database but aren't shown on the site until you enable it again.

## Writing a feather

[Anatomy of a Feather](feather-anatomy.md) goes through a complete feather. The ones that come with Chyrp are also good examples; [Quote](https://github.com/chyrp/chyrp/blob/main/feathers/quote/quote.php) is one of the shortest, and [Photo](https://github.com/chyrp/chyrp/blob/main/feathers/photo/photo.php) shows uploads.
