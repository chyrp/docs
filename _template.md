---
title: Add a page to the menu
description: One sentence of 50 to 160 characters that says what the reader gets from the page, in the words people search for.
# since: 2.15
checked: 2.17.0
---

# Add a page to the menu

<!--
Copy this file to the path toc.yaml gives the page, then:

- title: the same as in toc.yaml, and the same as the heading above.
- description: one sentence, what the reader can do after reading.
- since: only for a feature added in Chyrp 2.6 or later. Remove the "#" to use it.
- checked: the Chyrp release you checked every step and picture against.

Delete this comment and every example below that the page doesn't need.
-->

One or two sentences: what the reader does here and what they get.

## A task, said as what the reader does

1. Go to **Settings → Content**.
2. One action per step.
3. Click **Update**.

![What the picture shows, in one sentence.](../images/section/page/shot-id.webp)

Name only the light picture. Its dark twin, `shot-id.dark.webp`, sits next to it.

> [!NOTE]
> Something the reader needs to know to get the step right.

> [!TIP]
> A faster way to do the same thing.

> [!WARNING]
> Something that loses data or locks the reader out.

## A part added in a later release {since 2.15}

Keys look like this: <kbd>Ctrl</kbd> + <kbd>C</kbd>.

## The same thing on each web server

<!-- tabs -->

#### Apache

```apache
# The Apache configuration.
```

#### nginx

```nginx
# The nginx configuration.
```

#### Caddy

```caddy
# The Caddy configuration.
```

<!-- /tabs -->

Next: [The next page](next-page.md)
