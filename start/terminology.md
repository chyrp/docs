---
title: Words used in Chyrp
description: What feathers, modules, themes, pages and posts are in Chyrp.
---

# Words used in Chyrp

> **From the old wiki, last edited in 2012.** This page hasn't been checked against current Chyrp 2.x yet.

* Extension: An umbrella term referring to [Feathers](../develop/feathers.md), [Modules](../develop/modules.md), [Themes](../themes/make-a-theme.md), and translations.
* [Modules](../develop/modules.md): Packages that extend the functionality of your Chyrp install.
* [Feathers](../develop/feathers.md): Extensions that allow you to add unique types of content to your website, allowing you to add it easier and have its posts themed uniquely.
* [Themes](../themes/make-a-theme.md): An extension that changes how your Chyrp installation presents itself. Themes can also add static pages, and are powered by Twig. See [Twig Reference](../themes/twig-in-chyrp.md).
* Twig: Chyrp's theming engine, developed by Armin Ronacher. See [Twig Reference](../themes/twig-in-chyrp.md).
* Post: An entry into your blog. All posts are of some Feather.
* Page: A static page added to your site. Similar to a post with the Text feather, but they are kept separate from posts. They can have special appearances by adding a special theme file for them at the theme's "pages/(page url).twig". Pages can have infinite parents and children.
* Admin bar: An administration controls area usually along the top of the site, but it depends on the theme and is completely optional. Contains links to common functions such as adding a post, adding a page, viewing your drafts, and a link to the admin area.
* Group: A "category" for users to be grouped into, with specialized permissions.
* Permissions: Things a group can do, such as `add_post`, `edit_own_posts`, etc.
* [Routes](../develop/routes.md): The logic that takes you from the URL to where it thinks you want to go. Interlinked with the Controller.
* Controller: Handler for the URL. The two "default" controllers are Main (`/`) and Admin (`/admin`)
* XML-RPC: The interface Chyrp uses for interacting with the outside world to perform functions like managing posts.
