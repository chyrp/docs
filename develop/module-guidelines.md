---
title: Module guidelines
description: 'Get a Chyrp module ready to share: security, storing data, the database, models, and working alongside other modules.'
checked: 2.19.0
---

# Module guidelines

These are the things to get right before you share a module. [Anatomy of a module](module-anatomy.md) shows how to do them.

## Security

- Check the visitor's permission at the start of every action that isn't for everyone, not only where you show the link.
- Check the security key with `valid_key()` before every change.
- Don't trust anything in `$_GET`, `$_POST`, `$_COOKIE` or `$_FILES`. Check that a value is there and of the kind you expect.
- Pass values to the database as arrays or parameters, never as part of the SQL.
- Escape what you print, with `fix($text, true)` in PHP and `| escape` in Twig.
- To print HTML that visitors wrote, first remove the tags you don't allow with `strip_tags()`, then pass it through `safe_html()`, which removes dangerous attributes and addresses. `safe_html()` alone leaves every tag in place, `<script>` too. The Comments module [does both](https://github.com/chyrp/chyrp/blob/v2.19.0/modules/comments/model.Comment.php).
- Accept uploads only with `upload()` and a list of extensions.
- Fetch addresses that people enter with `get_public_remote()`. It refuses addresses inside the server's own network.

If you find a security problem in Chyrp itself, [report it privately](https://github.com/chyrp/chyrp/blob/v2.19.0/SECURITY.md).

## Storing things

- Don't write files to your module's folder. They're lost when someone upgrades by replacing it, and the server may not be able to write there.
- Keep settings in Chyrp's configuration with `Config::current()->set()`.
- Keep uploads in the uploads folder, `MAIN_DIR.Config::current()->uploads_path`.
- Keep caches in `includes/caches/`.
- Keep everything else in the database: in a table of your own, or as attributes of posts.

## Enabling and disabling

- Remove your settings, permissions and routes in `__uninstall()`.
- Delete what people wrote only if they agreed to it: ask with `confirm` in `info.yaml`, and check `$confirm`. Without a `confirm` question, the Modules page never offers to delete data.
- Make sure the module can be enabled again after it was disabled without deleting its data.
- If enabling isn't enough to get started, say what to do next in `notifications`. If the module can't work until someone sets it up, say so on every admin page with the `admin_notices` [filter](../reference/filter-list.md#notices) until they have.
- If a new version changes the table or settings, include an `upgrades.php`.

## Working with others

- Keep `conflicts` and `depends` in `info.yaml` up to date.
- Before you use another module, check that it's there with `module_enabled()`.
- Start the names of settings, permissions, triggers and tables with your module's name, or choose names that no one else is likely to use.
- Make methods `private` if they don't respond to a trigger and nothing outside the class uses them. A public method runs if a trigger happens to have its name.
- Don't change Chyrp's own files. If there's no trigger where you need one, [suggest it](https://github.com/chyrp/chyrp/issues).

## Database

- Create tables that work on MySQL, SQLite and PostgreSQL, and try your module on at least two of them.
- Don't run a query for every post on a page. Load the data for all of them at once, or add it to the query for posts: the `posts_get` and `post_grab` [filters](../reference/filter-list.md) let you add to its `select` and `left_join`.
- `runtime` and `__init()` run on every request, so keep them quick.

## Models

- Put each model in `model.Foo.php` in your module's folder, as the modules that come with Chyrp do, and load it with `require_once` at the top of your module's file. Chyrp doesn't load models for you.
- Extend Chyrp's [`Model`](https://github.com/chyrp/chyrp/blob/v2.19.0/includes/class/Model.php) and use its `grab()`, `search()` and `destroy()`.
- If your model belongs to a post or a user, say so with `$belongs_to`, `$has_many` and `$has_one`. With `public $belongs_to = array('post');` and a `post_id` column, `$book->post` is the post.

## Code and text

- Follow Chyrp's [coding style](https://github.com/chyrp/chyrp/blob/v2.19.0/STYLE).
- Describe classes and functions in comments, in the [NaturalDocs](https://www.naturaldocs.org/) format that Chyrp uses.
- [Make the texts translatable](translating.md).
- Try the module on the latest PHP version that Chyrp supports, with errors shown.
