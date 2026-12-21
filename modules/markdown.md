---
title: Markdown module
description: Write Chyrp posts, pages and comments in Markdown, with the Markdown Extra additions such as tables and footnotes.
checked: 2.17.0
---

# Markdown module

The Markdown module turns Markdown into HTML when your site shows a post, a page or a comment. You write `**bold**` and `[a link](https://example.com)`; readers see **bold** and [a link](https://example.com). It uses [PHP Markdown Extra](https://michelf.ca/projects/php-markdown/extra/), which adds tables, footnotes and more to plain Markdown.

## Turn it on

Go to **Extend → Modules** and click **Enable** next to **Markdown**. It has no settings.

Markdown conflicts with **Textilize**, which does the same job with another syntax. Keep only one of them on.

## Where it works

- Every text field of a post: a text post's **Body**, a photo's **Caption**, a quote and its **Source**, a link's **Description**, and the same in the other feathers.
- The body of every page.
- Comments, when the [Comment System](comments.md) is on.
- **Preview** on the Write page.

Titles stay as you type them.

Markdown changes nothing in your database. Turn the module off and your posts show the Markdown as you typed it, asterisks and all; turn it on again and they are formatted as before.

## Markdown at a glance

| You type | Readers see |
| --- | --- |
| `*italics*` or `_italics_` | *italics* |
| `**bold**` | **bold** |
| `[the tide tables](https://example.com/tides)` | a link, "the tide tables" |
| `![The quay at dawn](/uploads/quay.jpg)` | a picture |
| `## A heading` | a heading |
| `- item` on each line | a list with bullets |
| `1. item` on each line | a numbered list |
| `> words` | a quotation |
| `` `code` `` | `code` |
| A blank line | a new paragraph |

Markdown Extra adds, among others:

```text
| Day     | Hours         |
| ------- | ------------- |
| Monday  | 10:00 to 17:00 |

A sentence with a footnote.[^1]

[^1]: The footnote, shown at the end of the post.

Port Ellery
:   A harbour town, and the definition of a term.
```

HTML still works in Markdown: a `<table>` or an `<iframe>` you paste stays as it is.

## With the rich text editor

When **Enable WYSIWYG Text Editor** is on in **Settings → Content**, as it is on a new site, the editor saves HTML, and Markdown leaves HTML alone. To write in Markdown, turn the editor off there: the text fields become plain boxes. [Format your text](../writing/format-your-text.md) compares the two ways.

## Typographic quotes

Turn on the SmartyPants module as well to make `"straight quotes"` curly and `--` a dash. It works together with Markdown.

Next: [Attachments](attachments.md)
