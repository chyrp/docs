---
title: Format your text
description: Format Chyrp posts with the visual editor, HTML, Markdown or Textile, add curly quotes and emoji, and split long posts.
checked: 2.19.0
---

# Format your text

Chyrp gives you three ways to format a post: the visual editor that a new site starts with, HTML, and a markup language such as Markdown. Choose one way per site and stay with it, so older posts keep looking the same.

## The visual editor

On a new site, **Body** and the other long fields have a toolbar. What you see while typing is what readers see.

![The visual editor's toolbar above the Body field.](../images/writing/format-your-text/editor-toolbar.webp)

| Button | What it does |
| --- | --- |
| **HTML** | Switches between the visual view and the HTML code of the text. |
| **Paragraph** | Turns the current block into a paragraph, **Heading 1** to **Heading 4**, or a **Code block**. |
| **B**, **I**, **S** | Bold, italic, strikethrough. |
| **• List**, **1. List** | A bulleted or a numbered list. |
| **“ ”** | A quotation set off from the text. |
| **Link** | Links the selected words. Type the address after **Link to**, then click **Apply**. **Remove** takes the link off. |
| **Image** | Puts a picture into the text. See [Add pictures and files](pictures-and-files.md#a-picture-inside-a-post). |
| **―** | A horizontal line. |
| **↶**, **↷** | Undo and redo. |

The other long fields of a post, such as a photo's **Caption**, a link's **Description** and a chat's **Dialogue**, have a smaller toolbar: without **Image**, **“ ”**, **―**, undo and redo.

The editor keeps the HTML it understands: paragraphs, headings, lists, quotations, code, links and pictures. When a post has something else, such as a table or an HTML comment, the field opens in the HTML view with a notice like this one:

> Editing as HTML: this content uses &lt;table&gt;, which the visual editor would remove.

Edit it there. The visual view won't open for that text, so nothing in it is lost.

### Turn the visual editor off

1. Go to **Settings → Content**.
2. Untick **Enable WYSIWYG Text Editor**.
3. Click **Update**.

Every long field is then a plain text box. Turn the editor off if you write in Markdown or Textile.

## HTML

Click **HTML** on the toolbar, or turn the editor off, and type HTML into the field. Chyrp keeps it as you wrote it. Text without any tags is shown as one block: separate paragraphs with `<p>` tags, or use Markdown.

## Markdown

Markdown turns plain text into formatted text with a few signs:

```text
## Low tide

The water went out **further** than anyone remembered.

- a bucket
- a [tide table](https://example.com/tides)
```

To write in Markdown:

1. Go to **Extend → Modules** and click **Enable** next to **Markdown**.
2. Go to **Settings → Content**, untick **Enable WYSIWYG Text Editor**, and click **Update**.

Markdown then formats posts, pages and comments. It's [Markdown Extra](https://michelf.ca/projects/php-markdown/extra/), so tables, footnotes and definition lists work too. See [Markdown](../modules/markdown.md).

> [!NOTE]
> With the visual editor still on, Markdown typed into the visual view stays as plain text inside HTML paragraphs, and Markdown doesn't format it. Either turn the editor off, or click **HTML** and type the Markdown there. A post with plain text and no tags opens in the HTML view with the notice "Editing as plain text."

## Textile

Textile is another markup language. Enable **Textilize** under **Extend → Modules** to use it. It can't be on at the same time as Markdown or SmartyPants.

## Curly quotes and dashes

The **SmartyPants** module turns straight quotes into curly ones, `--` and `---` into dashes, and `...` into an ellipsis, in titles and text. Enable it under **Extend → Modules**. It works with Markdown, not with Textilize.

## Emoji

With **Enable Unicode Emoticons** ticked in **Settings → Content**, which it is on a new site, typed emoticons become emoji on your site: `:)` becomes 😀, `;)` 😉, `:(` 😟, `:D` 😃.

> [!NOTE]
> Chrome, and browsers built on it such as Edge, are sent the typed characters instead. Visitors using Firefox or Safari see the emoji. You can always type the emoji itself, which every browser shows.

## Split a long post

Two modules split a post with a marker on a line of its own:

| Marker | Module | What it does |
| --- | --- | --- |
| `<!--more-->` | **Read More** | Lists such as the home page show the post up to the marker, followed by a "Read More »" link to the whole post. `<!--more(Keep reading)-->` sets the link's words. |
| `<!--page-->` | **Paging** | Splits the post into pages, with links to the next and previous page. |

Type `<!--more-->` in either view of the editor. Type `<!--more(Keep reading)-->` and `<!--page-->` in the HTML view, or with the editor off.

## What goes wrong

**Markdown signs show on the site, such as `**bold**`.** The Markdown module is off, or the text was typed in the visual view. Enable Markdown and retype the text in the HTML view, or format it with the toolbar.

**The formatting changed after enabling or disabling a module.** Markdown, Textile and SmartyPants format posts each time they're shown, so they change old posts too. Disable the module again to go back.

**"Can't switch to the visual editor: this content uses …"** The text has HTML that the visual editor would remove. Keep editing in the HTML view.

Next: [Drafts, scheduled and private posts](drafts-and-private-posts.md)
