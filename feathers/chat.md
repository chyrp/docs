---
title: Chat feather
description: Post a conversation or chat log in Chyrp, one message per line, with your own lines marked and the speakers' names linked.
checked: 2.17.0
---

# Chat feather

The Chat feather posts a conversation: a chat log, an interview, something overheard. You write one message per line with the speaker's name in front, and Chyrp sets it out as a dialogue.

## Turn it on

Go to **Extend → Feathers** and click **Enable** next to **Chat**. See [Feathers](index.md#turn-a-feather-on).

## Post a conversation

1. Click **Write**, then the **Chat** tab.
2. Type a **Title**, or leave it empty.
3. Click **HTML** (1) on the toolbar of **Dialogue**. The field becomes a plain text box. On a site with the visual editor turned off, there is no toolbar: skip this step.
4. Type or paste the conversation, one message per line: the name, a colon, then what they said.
5. Click **Publish**.

![The Write page with the Chat feather: the HTML button of Dialogue marked 1, and a conversation typed one message per line.](../images/feathers/chat/feather-chat-form.webp)

> [!WARNING]
> Don't write the conversation in the visual editor. It turns the lines into paragraphs, and the post then shows the whole conversation as one line with its HTML code in it.

## Write the dialogue

Each line is one message. Start it with the speaker's name and a colon, or with the name in angle brackets:

```text
Customer: Do you have that book with the blue cover?
June (me): Which one?
<Customer> It was about a woman. Or possibly a lighthouse.
```

| You write | What it does |
| --- | --- |
| `Name:` or `<Name>` at the start of a line | The speaker. A line without either is left out of the post. |
| `(me)` after your own name, such as `June (me):` | Marks your lines, so the theme can show them differently. Stardust+ shows your name in red and the others in blue. Add it to your name's first line; the later ones follow. |
| An address in brackets after a name, such as `Teo (https://example.com/):` | Links that name to the address. Add it to the name's first line; the later ones follow. You can't combine it with `(me)`. |
| A time at the start of a line, such as `[19:02]`, `19:02:33` or `(9:15 pm)` | Left out, so you can paste a chat log with its times. |

The help icon next to **Dialogue** repeats how to use `(me)` and links.

## The fields

| Field | What it does |
| --- | --- |
| **Title** (optional) | Shown as the post's heading. Chyrp also makes the post's address from it: "Overheard at the till" becomes `overheard-at-the-till`. |
| **Dialogue** | The conversation, one message per line. Required. |

A chat without a title gets its name from the first line of the dialogue, for the browser's title bar, the feed and **Manage → Posts**. Its address becomes `chat.` and the post's number, such as `chat.43`, unless you type a **Slug** under **More Options ↓**.

## Change a conversation

Open the post from **Manage → Posts**. **Dialogue** opens as plain text, with the note "Editing as plain text. Switch to the visual editor to convert it to formatted paragraphs." Make your changes there and click **Save**. Don't click **HTML** to switch to the visual editor, or the lines become paragraphs.

## How it looks

![A chat post in Stardust+, each message after the speaker's name, the writer's own name in red.](../images/feathers/chat/feather-chat-post.webp)

Stardust+ shows the title as a heading, then the conversation in a typewriter font, one message per line. Names are in color, and a long message wraps with an indent.

In the feed, the entry holds the conversation as a list, one message per item. Its title is the post's title, or the first line of the dialogue.

## If something goes wrong

- **"Dialogue can't be blank."** You clicked **Publish** or **Save** with nothing in **Dialogue**.
- **The post shows one long line with `<p>` in it.** The conversation was written in the visual editor. Edit the post, click **HTML**, put each message on its own line and remove the `<p>`, `</p>` and `<br>` tags, then click **Save**. To avoid it for good, turn off **Enable WYSIWYG Text Editor** in [Settings → Content](../settings/content.md#enable-wysiwyg-text-editor).
- **Part of a message shows as the name.** Chyrp splits each line at its last colon, so a colon inside the message moves everything before it into the name. Leave colons out of what people say: write `10.30` for a time, and use a dash where you'd use a colon.
- **A line is missing.** It had no name with a colon or angle brackets in front. Add the speaker's name.
- **A name in the title bar has a time in front.** A chat without a title is named after its first line as you typed it, time included. Give the post a **Title**.

Next: [File feather](file.md)
