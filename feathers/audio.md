---
title: Audio feather
description: Upload a recording, song or podcast episode to Chyrp and post it with a player, a description and an enclosure in the feed.
checked: 2.19.0
---

# Audio feather

The Audio feather posts a sound file: a recording, a song, an episode of a podcast. Chyrp keeps the file in your uploads folder, and readers play it in the post with their browser's own player.

## Turn it on

Go to **Extend → Feathers** and click **Enable** next to **Audio**. See [Feathers](index.md#turn-a-feather-on).

## Post a recording

1. Click **Write**, then the **Audio** tab.
2. Type a **Title**, or leave it empty.
3. Under **Audio File**, click the button and choose the file: MP3, M4A, MP4, OGA, OGG or WebM.
4. Write a **Description**, or leave it empty.
5. Click **More Options ↓** and type a **Slug**, such as `harbour-bell`. Without one, the post's address is a number (see [The fields](#the-fields)).
6. Click **Publish**.

![The Write page with the Audio feather and More Options open, with the From URL? field ringed.](../images/feathers/audio/feather-audio-form.webp)

Choose MP3 when you can: every current browser plays it. The other types play in most browsers, but not in all of them.

## The fields

| Field | What it does |
| --- | --- |
| **Title** (optional) | Names the post in the browser's title bar, the feed and **Manage → Posts**. Stardust+ doesn't show it on the post. |
| **Audio File** | The recording: an `.mp3`, `.m4a`, `.mp4`, `.oga`, `.ogg` or `.webm` file. The note beside it shows the largest file your server accepts, such as **(Max. file size: 2M)**. |
| **Description** (optional) | Text under the player. It has the same formatting as a text post's body. |

Under **More Options ↓**, the Audio feather adds one field:

| Field | What it does |
| --- | --- |
| **From URL?** | The address of a sound file on the web, used when you choose no file under **Audio File**. Chyrp copies the file to your site. |

In 2.19.0 the Audio feather doesn't make the post's address from its title ([#754](https://github.com/chyrp/chyrp/issues/754)): a new audio post gets `audio.` and its number, such as `audio.42`, unless you type a **Slug** under **More Options ↓**. Without a title, the post takes its name from the first line of the description.

## Change the recording of a post

1. Go to **Manage → Posts** and click the post's edit icon.
2. Under **Audio File**, choose the new file. The edit page names the current one, after "Current file name".
3. Click **Save**.

Chyrp deletes the old file from the uploads folder. When you delete an audio post, its file goes with it.

## How it looks

Stardust+ shows the browser's player, up to 420 pixels wide, with the description under it. When a reader starts one recording, any other playing on the same page stops.

In the feed, the entry's content is the description, and the recording is attached to it as an enclosure, with its type and size. Feed readers and podcast apps that handle enclosures offer it for playing or downloading. The entry's title is the post's title, or the first line of the description.

## If something goes wrong

- **"Only \*.mp3, \*.m4a, \*.mp4, \*.oga, \*.ogg, and \*.webm files are accepted."** Save the recording as MP3 first; most audio apps can export it. For a WAV or FLAC file you want readers to download as it is, use the [File](file.md) feather.
- **"Couldn't upload audio file."** No file arrived. Either none was chosen, or it was larger than your server allows: see [Uploads fail or are too large](../troubleshooting/uploads.md).
- **"Couldn't copy the file. Files can only be copied from public web addresses."** The address in **From URL?** isn't a public sound file. Open it in a browser to check, or download the file and choose it instead.
- **The player shows but doesn't play.** The reader's browser can't play that type, or the file isn't in the uploads folder. Upload an MP3, and see [Folders Chyrp writes to](../hosting/writable-folders.md) if files go missing.

Next: [Chat feather](chat.md)
