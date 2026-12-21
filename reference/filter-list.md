---
title: Filter list
description: Every filter Chyrp runs, the value it changes and the file that runs it, for building modules and feathers.
checked: 2.17.0
---

# Filter list

These are the filters that Chyrp 2.17.0 runs. [Triggers](../develop/triggers.md#responding-to-a-filter) explains how to respond to them. Triggers that don't change a value are in the [trigger list](trigger-list.md).

The first argument is the value to change. Parts in braces are filled in while Chyrp runs: `{model}_grab` is `post_grab` for posts. The files are in [Chyrp's repository](https://github.com/chyrp/chyrp).

## Text

Filters with two names run one after the other, the general one first. Respond to `markup_text` to change posts, pages and comments, or to one of the others to change only those.

| Filter | What it changes | File |
| --- | --- | --- |
| `markup_text($text, $object)` | The text of posts, pages and comments. `$object` is the `Post` or `Page`. For comments there is no second argument, so make yours optional. | `includes/model/Post.php`, `includes/model/Page.php`, `modules/comments/model.Comment.php` |
| `markup_post_text($text, $post)` | The text of posts. | `includes/model/Post.php` |
| `markup_page_text($text, $page)` | The text of pages. | `includes/model/Page.php` |
| `markup_comment_text($text)` | The text of comments. | `modules/comments/model.Comment.php` |
| `markup_title($title, $object)` | The titles of posts and pages. | `includes/model/Post.php`, `includes/model/Page.php` |
| `markup_post_title($title, $post)` | The titles of posts. | `includes/model/Post.php` |
| `markup_page_title($title, $page)` | The titles of pages. | `includes/model/Page.php` |
| `preview_{feather}($content, $field, $feather)` | The text of a field in the preview on the Write page, for one feather. | `includes/ajax.php` |
| `preview($content, $field, $feather)` | The same for all of them, after the one above. | `includes/ajax.php` |

Comments are marked up on the site only. Since 2.17, `markup_text` and `markup_comment_text` don't run for comments in the admin area, or for the comment that `add_comment`, `update_comment` and `delete_comment` get. To mark up a comment anywhere, load it with `new Comment($id, array('markup' => true))`.

A module with a markup library of its own can use `Markup::once()`, as the Markdown module does. It marks up a text from outside, such as a comment, only once and keeps the result in `includes/caches/`. If it returns `null`, show the text with `Markup::plain()` instead.

For posts, it's the feather that decides which of these a field goes through, with [`setFilter()`](../develop/feather-anatomy.md#filters). The ones that come with Chyrp use the names above, and other feathers may use others.

## Posts

| Filter | What it changes | File |
| --- | --- | --- |
| `post($post)` | Each post that's loaded, before its text is filtered. | `includes/model/Post.php` |
| `filter_post($post)` | Each post whose text is about to be filtered, after `post`. | `includes/model/Post.php` |
| `before_add_post($values)` | The columns of a new post. | `includes/model/Post.php` |
| `before_update_post($values)` | The columns of a post that's being changed. | `includes/model/Post.php` |
| `title($title, $post)` | The title that the feather returns. | `includes/model/Post.php` |
| `excerpt($excerpt, $post)` | The excerpt that the feather returns. | `includes/model/Post.php` |
| `title_from_excerpt($excerpt)` | The excerpt that a title is made from. | `includes/model/Post.php` |
| `feed_content($content, $post)` | The content for the feed. | `includes/model/Post.php` |
| `feed_url($url, $post)` | The address that a feed entry links to. | `includes/pages/feed.php` |
| `bookmarklet_submit_values($values)` | The feather's values for a new post from the bookmarklet. | `includes/model/Post.php` |
| `bookmarklet_submit_options($options)` | The option values for a new post from the bookmarklet. | `includes/model/Post.php` |

## Writing and editing posts

| Filter | What it changes | File |
| --- | --- | --- |
| `write_post_options($options)` | The options in the form for a new post. | `includes/controller/Admin.php` |
| `edit_post_options($options, $post)` | The options in the form for an existing post. | `includes/controller/Admin.php`, `includes/ajax.php` |
| `post_options($options, $post)` | The options in both. For a new post there is no second argument. | `includes/controller/Admin.php`, `includes/ajax.php` |

[Extra options](../develop/feather-anatomy.md#extra-options) shows what an option looks like.

## Pages, users and groups

| Filter | What it changes | File |
| --- | --- | --- |
| `page($page)` | Each page that's loaded, before its text is filtered. | `includes/model/Page.php` |
| `filter_page($page)` | Each page, after its text is filtered. | `includes/model/Page.php` |
| `before_add_page($values)` | The columns of a new page. | `includes/model/Page.php` |
| `before_update_page($values)` | The columns of a page that's being changed. | `includes/model/Page.php` |
| `user($user)` | Each user that's loaded. | `includes/model/User.php` |
| `before_add_user($values)` | The columns of a new user. | `includes/model/User.php` |
| `before_update_user($values)` | The columns of a user that's being changed. | `includes/model/User.php` |
| `visitor($visitor)` | The current visitor, at the start of each request. | `includes/common.php` |
| `group($group)` | Each group that's loaded. | `includes/model/Group.php` |
| `before_group_add_name($name)` | The name of a new group. | `includes/model/Group.php` |
| `before_group_add_permissions($permissions)` | The permission IDs of a new group. | `includes/model/Group.php` |
| `before_group_update_name($name)` | The name of a group that's being changed. | `includes/model/Group.php` |
| `before_group_update_permissions($permissions)` | The permission IDs of a group that's being changed. | `includes/model/Group.php` |

## Models

These work for every [model](../develop/module-anatomy.md#the-model): posts, pages, users, groups and those of modules. They're in `includes/class/Model.php`.

| Filter | What it changes |
| --- | --- |
| `{model}_grab($options)` | The options for loading one, such as `post_grab`. |
| `{models}_get($options)` | The options for finding several, such as `posts_get`. |
| `{model}_{attribute}_attr($value, $object)` | The value of an attribute that the object doesn't have itself. With `post_mood_attr`, `$post->mood` works. Return `false` if there's no value. |

The options have the keys `select`, `from`, `left_join`, `where`, `params`, `group` and `order`, and for `{models}_get` also `limit`.

For the last one, Chyrp writes the class name with a capital: `Post_mood_attr`. That doesn't matter for a module's method, but write it that way in `addAlias()`, `setPriority()` and `respondTo()`.

## Addresses and search

| Filter | What it changes | File |
| --- | --- | --- |
| `parse_urls($urls)` | How clean addresses are turned into ones with `?action=`, on sites without clean URLs. Each key is a regular expression and each value the replacement. | `includes/class/Route.php` |
| `url_code($codes)` | The parts that a post's address can be made of, such as `(year)`, with a regular expression for each. | `includes/controller/Main.php` |
| `url_vals($values, $post)` | The values for those parts, in the same order, when a post's address is made. | `includes/model/Post.php` |
| `post_url_token($tokens)` | How a part that Chyrp doesn't know finds its post. `$tokens` is a list of the conditions, their parameters and the part's name. Set the name to `null` once you've added a condition for it. | `includes/model/Post.php` |
| `keyword_search($keywords, $query, $plain)` | What a search looks for. `$keywords` is a list of the conditions and their parameters. | `includes/helpers/content.php` |
| `link_regexp($regexp)` | The regular expression that finds links in a text. | `includes/helpers/http.php` |

## Pages of the site

| Filter | What it changes | File |
| --- | --- | --- |
| `main_context($context)` | The variables for every template of the site. | `includes/controller/Main.php` |
| `main_context_{template}($context)` | The variables for one template, after `main_context`. Slashes become underscores: `main_context_pages_index`. | `includes/controller/Main.php` |
| `stylesheets($urls)` | The addresses of stylesheets to add. Chyrp adds a version to each with `asset_url()` afterwards, so browsers load a file again when it changes. | `includes/class/Theme.php` |
| `scripts($urls)` | The addresses of scripts to load, also with a version added afterwards. | `includes/class/Theme.php` |
| `links($links)` | The `<link>` tags for feeds. Each is an array with `href` and optionally `rel`, `title` and `type`. | `includes/class/Theme.php` |

## Admin area

These are in `includes/controller/Admin.php`. `{section}` is `write`, `manage`, `settings` or `extend`, the four tabs.

| Filter | What it changes |
| --- | --- |
| `admin_context($context)` | The variables for every admin template. |
| `admin_context_{action}($context)` | The variables for one admin page, after `admin_context`. |
| `write_nav($navs)` | The links under Write. |
| `admin_write_nav($navs)` | The same, before `write_nav`. |
| `manage_nav($navs)` | The links under Manage. |
| `settings_nav($navs)` | The links under Settings. |
| `extend_nav($navs)` | The links under Extend. |
| `{section}_nav_pages($actions)` | The actions that show the links of this tab. |
| `{section}_pages($actions)` | The actions that mark this tab as the current one. |
| `{section}_nav_show($possibilities)` | Whether the tab is shown. It's a list of `true` and `false`, and one `true` is enough. |
| `admin_subnav($subnav)` | The links of all tabs together, after all the filters above for links. |
| `admin_determine_action($action)` | The action of an admin page. Since Chyrp 2.15.0 it also gets the name of a tab, such as `manage`, if none of core's pages in it is open to the visitor. Return the action of the page that the tab should open. |
| `nav_selected($selected)` | The variable `selected` for admin templates. The default admin theme doesn't use it. |

`$navs` has the action as the key and an array as the value, with `title` and, if you need them, `show` (whether the visitor sees the link) and `selected` (a list of other actions that mark it as the current one).

Chyrp already knows which tab actions such as `manage_books`, `edit_book`, `delete_book` and `book_settings` belong to. Use `{section}_nav_pages` and `{section}_pages` for other names.

### Notices {since 2.17}

| Filter | What it changes | File |
| --- | --- | --- |
| `admin_notices($notices)` | The notices at the top of the admin page being drawn, next to the notice of a new Chyrp version. | `includes/class/Theme.php` |

`$notices` is an array: add your notices as HTML and return it. They aren't kept, so add a notice again for as long as it applies. For the result of one action, use `Flash`.

The filter runs for everybody who can open an admin page, so check permissions if a notice isn't for all of them, and escape values you put in it. It isn't called for AJAX requests or for pages without the admin's layout. An admin theme with a `layout.twig` of its own prints the notices from `theme.admin_notices`.

```php
public function admin_notices($notices) {
    if (Visitor::current()->group->can('change_settings') and empty(Config::current()->my_key))
        $notices[] = __('My Module needs a key. <a href="?action=my_settings">Enter it</a>.', 'my_module');

    return $notices;
}
```

## Messages and e-mail

| Filter | What it changes | File |
| --- | --- | --- |
| `flash_message($message, $redirect_to)` | A neutral message for the next page. | `includes/class/Flash.php` |
| `flash_notice_message($message, $redirect_to)` | A message that something worked. | `includes/class/Flash.php` |
| `flash_warning_message($message, $redirect_to)` | A message that something went wrong. | `includes/class/Flash.php` |
| `send_mail($function)` | The name of the function that sends e-mail. It gets the same arguments as PHP's `mail()`. | `includes/helpers/http.php` |

## Importing and exporting

These are in `includes/controller/Admin.php`.

| Filter | What it changes |
| --- | --- |
| `export($exports)` | The files in an export, as `name => contents`. |
| `posts_export($atom, $post)` | The XML of the posts in an export, at the end of each post's entry. |
| `pages_export($atom, $page)` | The XML of the pages in an export, at the end of each page's entry. |
| `post_export_url($url, $post)` | A post's address in an export. |
| `page_export_url($url, $page)` | A page's address in an export. |
| `import_wordpress_post_{format}($data, $item)` | The values for a post from WordPress that has a post format, such as `import_wordpress_post_quote`. `$item` is the item from the file. |

Escape what you add to the XML with `fix()`.

## XML-RPC

These are in `includes/xmlrpc.php` and are used by blogging programs.

| Filter | What it changes |
| --- | --- |
| `xmlrpc_methods($methods)` | The methods that programs can call, as `name => function`. |
| `metaWeblog_getPost($struct, $post)` | What programs are told about a post. |
| `metaWeblog_getCategories($categories)` | The list of categories. |
| `mt_getCategoryList($categories)` | The list of categories, for programs that use the Movable Type methods. |
| `mt_getPostCategories($categories, $post)` | The categories of a post. |
| `metaWeblog_newMediaObject($url, $path)` | The address of a file that a program uploaded. `$path` is where the file is on the server. |

## Modules that come with Chyrp

These only run if the module is enabled.

| Filter | What it changes | File in `modules/` |
| --- | --- | --- |
| `comment($comment)` | Each comment that's loaded, before its text is filtered. | `comments/model.Comment.php` |
| `filter_comment($comment)` | Each comment, after its text is filtered. | `comments/model.Comment.php` |
| `comments_process($comments)` | The comments that a search for comments found. | `comments/model.Comment.php` |
| `cacher_regenerate_triggers($triggers)` | The names of the triggers that clear the whole cache. | `cacher/cacher.php` |
| `cacher_regenerate_posts_triggers($triggers)` | The names of the triggers that clear the cached page of one post. Their first argument needs a `post()` method that returns the post. | `cacher/cacher.php` |
| `sitemap_urls($entries)` | The addresses in the sitemap. Each is an array with `loc` and optionally `lastmod`. | `sitemap/sitemap.php` |
| `aggregator_functions($functions)` | The functions that an aggregate's Post Attributes may call, as `name => number of arguments`. A function that isn't in the list leaves its value empty. | `aggregator/aggregator.php` |

## Filters in templates

When a template uses a filter that Twig doesn't have, Chyrp runs the trigger with that name. The theme decides which. Stardust+ uses `read_more`, which the Read More module responds to, and `markup_post_text` and `markup_text` for the source of a quote.
