---
title: Video feather
description: Post a YouTube or Vimeo video in Chyrp, or another site's player by its embed code, with a caption under it.
checked: 2.19.0
---

# Video feather

The Video feather shows a video from another site on your own. Paste a YouTube or Vimeo address and Chyrp puts the player in the post. For any other site, paste the embed code it gives you. The video stays on that site; nothing is uploaded to yours.

## Turn it on

Go to **Extend → Feathers** and click **Enable** next to **Video**. See [Feathers](index.md#turn-a-feather-on).

## Post a YouTube or Vimeo video

1. Open the video on YouTube or Vimeo and copy its address from the browser's address bar or the **Share** button.
2. In Chyrp, click **Write**, then the **Video** tab.
3. Type a **Title**, or leave it empty.
4. Paste the address in **Video**, with its `https://`.
5. Write a **Caption**, or leave it empty.
6. Click **Publish**.

![The Write page with the Video feather: a YouTube address in Video, and the help icon next to it ringed.](../images/feathers/video/feather-video-form.webp)

The help icon next to **Video** opens a short reminder of what the field takes.

Chyrp recognizes these addresses:

| Site | Addresses | Example |
| --- | --- | --- |
| YouTube | `youtube.com/watch?v=…`, `youtu.be/…`, `youtube.com/shorts/…`, `youtube.com/embed/…`, also with `www.` or `m.` | `https://www.youtube.com/watch?v=eRsGyueVLvQ` |
| Vimeo | `vimeo.com/` and the video's number, with the private link's code after it if there is one | `https://vimeo.com/76979871` |

YouTube videos play from `youtube-nocookie.com`, YouTube's privacy-enhanced address.

## Post a video from another site

1. On the other site, find the video's **Share** or **Embed** button and copy the embed code. It starts with `<iframe`.
2. Paste the whole code in **Video**.
3. Click **Publish**.

Chyrp changes only the player's size: when the code has a `width` and a `height`, Chyrp makes the player as wide as the theme asks, 440 pixels in Stardust+, and keeps its proportions.

> [!WARNING]
> Chyrp puts embed code on your site as it is, scripts included. Paste only code from a site you trust.

## The fields

| Field | What it does |
| --- | --- |
| **Title** (optional) | Makes the post's address and names the post in the browser's title bar, the feed and **Manage → Posts**. Stardust+ doesn't show it on the post. |
| **Video** | A YouTube or Vimeo address, or another site's embed code. Required. |
| **Caption** (optional) | Text under the video. It has the same formatting as a text post's body. |

Without a title, the post takes its name from the first line of the caption, and its address is `video.` and the post's number, such as `video.41`, unless you type a **Slug** under **More Options ↓**.

## How it looks

Stardust+ shows the player across the width of the post, with the caption below. The title isn't shown, so put anything readers should see into the caption.

In the feed, the entry holds the player, then the caption. Its title is the post's title, or the first line of the caption.

## If something goes wrong

- **"Video can't be blank."** You clicked **Publish** or **Save** with nothing in **Video**.
- **The post shows the address as a link instead of a player.** The address isn't one Chyrp recognizes, such as a YouTube playlist or a Vimeo channel page. Open the video itself and copy its own address, or paste the site's embed code instead.
- **The post shows the address as plain text.** The address has no `https://` in front. Edit the post and paste the whole address.
- **The player is empty or says the video is unavailable.** The owner of the video doesn't allow it on other sites, or has made it private. Link to it with the [Link feather](link.md) instead.

Next: [Audio feather](audio.md)
