# Chyrp documentation

Documentation for [Chyrp](https://github.com/chyrp/chyrp) 2.x, written in Markdown. Start at [index.md](index.md).

## Status

Many pages come from Chyrp's GitHub wiki, which was last edited in 2012. They are being checked and rewritten for current Chyrp 2.x. Until a page is done, it has a notice at the top. For installing, upgrading and server settings, use the [Chyrp README](https://github.com/chyrp/chyrp#readme) for now.

The wiki's history is kept in this repository, so everyone who wrote these pages is still credited. `git log --follow` shows a page's history from before it moved.

## Contributing

Corrections and new pages are welcome. Fork the repository, change or add a `.md` file and open a pull request against `main`.

Something in Chyrp itself that doesn't work belongs in [Chyrp's issues](https://github.com/chyrp/chyrp/issues). Please report security problems [privately](https://github.com/chyrp/chyrp/blob/main/SECURITY.md), not in an issue or a page here.

### Where things are

- Each folder is a section of the docs, such as `writing/` or `hosting/`, and each `.md` file in it a page. `index.md` at the top is the docs' home; an `index.md` in a folder is that section's overview.
- [`toc.yaml`](toc.yaml) lists the sections and their pages in order. Every page is in it. Moving a page or changing the order is a change there.
    - `release` is `R1` for the first release of the docs and `later` for the pages after it.
    - `publish: true` marks the pages that go on chyrp.net.
    - `was` is a page's old path, for links to it that were shared before it moved.
- [`chyrp-version`](chyrp-version) names the Chyrp release the pages and pictures match.
- Pictures are in `images/<section>/<page>/`: `<id>.webp` and its dark twin `<id>.dark.webp`, and `<id>.phone.webp` with `<id>.phone.dark.webp` where a phone's width needs its own.
- Files whose names start with `_`, such as [`_template.md`](_template.md), are never published.

### A new page

1. Find the page in `toc.yaml`, or add it there.
2. Copy [`_template.md`](_template.md) to the page's path.
3. Fill in the front matter and write the page.

Every page starts with front matter, then a `#` heading with the same title:

```yaml
---
title: Write a post
description: Write, preview and publish a post, or keep it as a draft.
checked: 2.17.0
---
```

- `title`: the same as in `toc.yaml`.
- `description`: one sentence, what the reader can do after reading the page.
- `since`: only for a feature added in Chyrp 2.6 or later.
- `checked`: the Chyrp release you checked every step and picture against. Old wiki pages that haven't been rewritten yet have none.

### Writing

- The Markdown is [Markdown Extra](https://michelf.ca/projects/php-markdown/extra/), plus notes and warnings as `> [!NOTE]`, `> [!TIP]` and `> [!WARNING]`, keys as `<kbd>Ctrl</kbd>`, tabs between `<!-- tabs -->` and `<!-- /tabs -->` with a `#### Name` heading for each, and `{since 2.15}` after a heading for a part added later. `_template.md` shows each of them.
- Write to the reader, in the present tense: "Click **Publish**." Headings say what the reader does, and steps are numbered, one action each.
- Names on screen are written as Chyrp shows them, in bold: **Settings → Content**. Chyrp's spelling is American: color, license.
- A picture goes where a screen is involved, a crop where the reader needs one place on it. Name only the light picture; the dark one is found next to it. A picture taken only at a phone's width has no desktop file: name its `.phone` file. Every picture has alt text.
- Link to other pages with relative links to the `.md` file, with an anchor where it helps: `[Triggers](develop/triggers.md#responding-to-a-filter)`.
- Fenced code blocks name their language: `php`, `twig`, `yaml`, `nginx`, `apache`, `caddy`, `sh`, `sql`.
- [`tools/check/words.txt`](tools/check/words.txt) lists the words the pages never use.

### Checks

Every pull request runs the checks. To run them yourself, with [Node.js](https://nodejs.org/) 22 or newer:

```sh
npm ci
npm run check
```

They check `toc.yaml` and each page's front matter against it; that relative links and their anchors lead somewhere; that every picture exists, has alt text and a dark twin, and is used; that no word from the list appears on a checked page; and the Markdown itself. A link to a page that `toc.yaml` lists but nobody has written yet is a note, not an error.

`npm run check:release` also fails while a page marked for publishing is missing or wasn't checked against the release in `chyrp-version`.

A picture that [`shots.yaml`](shots.yaml) takes but no page uses yet is a note; `npm run check:release` fails on it.

### Screenshots

The pictures in `images/` are taken by a tool, not by hand. [`shots.yaml`](shots.yaml) lists them: the page each belongs to, where in Chyrp it is taken, what to click or fill in first, what to crop to and its alt text. The top of the file explains each field.

To take them, you need [Node.js](https://nodejs.org/) 22 or newer, PHP 8.3 or newer with the `pdo_sqlite`, `gd` and `mbstring` extensions, and git:

```sh
npm ci
npx playwright install chromium
npm run shots -- --version v2.17.0 --only writing/write-a-post
```

The tool builds a throwaway Chyrp site of that release on SQLite in a temporary folder, installs it, fills it with Chyrp's sample content as if today were 1 December 2026, and takes each picture light and dark, at a desktop's width and, where asked, a phone's. It writes only the pictures whose pixels changed, prints what it did, and removes the site when it's done. Leave out `--only` to take them all; `--only` takes a page, a section or a picture's id, and can be given more than once. `npm run shots -- --help` lists the other options, among them `--serve`, which keeps the site running while you work out a new entry.

After each Chyrp release a workflow takes the pictures again and opens a pull request with those that changed.

## License

The same as Chyrp, see [LICENSE](LICENSE).
