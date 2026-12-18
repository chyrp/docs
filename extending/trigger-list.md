# Trigger List

These are the [triggers](triggers.md) that Chyrp 2.11.1 calls, with the arguments they pass. Triggers that change a value are in the [filter list](filter-list.md).

Parts in braces are filled in while Chyrp runs: `admin_{action}` is `admin_manage_posts` on the Manage Posts page. The files are in [Chyrp's repository](https://github.com/chyrp/chyrp).

Unless the list says otherwise, the return value isn't used. To print something, use `echo`.

## Every request

These are in the order they run. Chyrp refuses forms sent from other sites only after `parse_url`, so don't act on form data in the first two.

| Trigger | When it runs | File |
| --- | --- | --- |
| `runtime()` | After modules and feathers are loaded and the visitor is known. Also runs for AJAX requests, feeds, scripts and XML-RPC. | `includes/common.php` |
| `parse_url($route)` | While Chyrp works out the action from the address. Set `$route->action` to choose it yourself. | `includes/class/Route.php` |
| `can_not_view_site()` | When the visitor's group may not view the site. If anything responds, it replaces the "Access Denied" page. | `index.php`, `admin/index.php`, `includes/ajax.php` |
| `route_init($route)` | Before the action runs. | `includes/class/Route.php` |
| `main_{action}($main)` | For an action on the site. | `includes/class/Route.php` |
| `admin_{action}($admin)` | For an action in the admin area. | `includes/class/Route.php` |
| `route_{action}($controller)` | For an action in either, after the one above. | `includes/class/Route.php` |
| `route_done($route)` | After the action. | `includes/class/Route.php` |
| `end($route)` | At the very end, before the page is sent. | `index.php`, `admin/index.php` |
| `not_found()` | When a page or post can't be found. | `includes/helpers/errors.php`, `includes/ajax.php` |

The return value of `main_{action}`, `admin_{action}` and `route_{action}` matters. `false` means that you didn't handle the action, and Chyrp goes on looking. `true` means that you did. With anything else, or nothing, the action counts as handled too, but if Chyrp has a page of its own for that action, that still runs.

Nothing checks permissions for you in these. See [Checks every admin page needs](module-anatomy.md#checks-every-admin-page-needs).

## AJAX requests

| Trigger | When it runs | File |
| --- | --- | --- |
| `ajax()` | On requests to `includes/ajax.php`, unless one of Chyrp's own actions already answered. | `includes/ajax.php` |
| `ajax_{action}()` | After `ajax()`, with the `action` from the form. | `includes/ajax.php` |

Check the permission and the security key here as well.

## Posts

| Trigger | When it runs | File |
| --- | --- | --- |
| `add_post($post, $options)` | After a post is added. `$options` are the values from the form's `option[...]` fields. | `includes/model/Post.php` |
| `update_post($post, $old, $options)` | After a post is changed. `$old` is the post as it was. | `includes/model/Post.php` |
| `delete_post($post)` | Before a post is deleted. | `includes/class/Model.php` |

## Pages, users and groups

| Trigger | When it runs | File |
| --- | --- | --- |
| `add_page($page)` | After a page is added. | `includes/model/Page.php` |
| `update_page($page, $old)` | After a page is changed. | `includes/model/Page.php` |
| `delete_page($page)` | Before a page is deleted. | `includes/class/Model.php` |
| `add_user($user)` | After a user is added. | `includes/model/User.php` |
| `update_user($user, $old)` | After a user is changed. | `includes/model/User.php` |
| `delete_user($user)` | Before a user is deleted. | `includes/class/Model.php` |
| `user_registered($user)` | After someone registers on the site, if the site doesn't ask them to confirm their e-mail address. | `includes/controller/Main.php` |
| `authenticate()` | When the login form is sent, instead of Chyrp's own login. The value you return is returned to the route. | `includes/controller/Main.php` |
| `add_group($group)` | After a group is added. | `includes/model/Group.php` |
| `update_group($group, $old)` | After a group is changed. | `includes/model/Group.php` |
| `delete_group($group)` | Before a group is deleted. | `includes/class/Model.php` |

The `delete_` triggers work for every [model](module-anatomy.md#the-model), also a module's own: `delete_{model}($object)`.

## Settings

| Trigger | When it runs | File |
| --- | --- | --- |
| `change_setting($setting, $value, $overwrite)` | When a setting is set, just before it's saved. | `includes/class/Config.php` |

## Templates of the Stardust theme

Other themes may not have all of these.

| Trigger | Where it is | File in `themes/stardust/` |
| --- | --- | --- |
| `head()` | At the end of `<head>`. | `layouts/default.twig` |
| `sidebar()` | In the sidebar. | `content/sidebar.twig` |
| `contact_link()` | Where the link to the contact form goes. The Contact module prints it, since Chyrp 2.14.0; pass a form's name to link to another of its [forms](filter-list.md#contact). | `layouts/default.twig` |
| `end_content()` | At the end of the page, before `</body>`. | `layouts/default.twig` |
| `user_register()` | In the registration form. | `forms/user/register.twig` |
| `user_controls()` | In the form where people change their own account. | `forms/user/controls.twig` |
| `before_ajax_edit_post_fields($feather)` | At the top of the form for editing a post on the site. | `forms/post/edit.twig` |

## Scripts

| Trigger | Where it is | File |
| --- | --- | --- |
| `javascript()` | In the script on every page of the site. | `includes/javascript.php` |
| `ajax_post_edit_form_javascript()` | In the same script, after the form for editing a post has opened. | `includes/javascript.php` |
| `admin_javascript()` | In the script on every admin page. | `includes/admin.js.php` |

Print JavaScript without `<script>` tags.

## Feeds

| Trigger | When it runs | File |
| --- | --- | --- |
| `{action}_feed($context)` | Instead of Chyrp's own feed, when a feed of that page is requested. `$context` has the variables for the page's template. | `includes/controller/Main.php` |
| `feed_item($post)` | At the end of each entry in the posts feed. Print Atom elements. | `includes/pages/feed.php` |

## Admin templates

These are all in `admin/themes/default/`.

| Trigger | Where it is | File |
| --- | --- | --- |
| `admin_head()` | In `<head>` on every admin page. | `layout.twig` |
| `before_post_fields($feather)` | Above the feather's fields on the Write and Edit pages. | `partials/post_fields.twig` |
| `after_post_fields($feather)` | Below them, also in the bookmarklet. | `partials/post_fields.twig`, `pages/bookmarklet.twig` |
| `before_bookmarklet_fields($feather)` | Above the feather's fields in the bookmarklet. | `pages/bookmarklet.twig` |
| `bookmarklet_fields()` | At the end of the fields in the bookmarklet. | `pages/bookmarklet.twig` |
| `before_page_fields()` | Above the fields for a page. | `partials/page_fields.twig` |
| `after_page_fields()` | Below them. | `partials/page_fields.twig` |
| `new_page_options()` | In the options of a new page. | `partials/page_fields.twig` |
| `edit_page_options($page)` | In the options of an existing page. | `partials/page_fields.twig` |
| `new_user_fields()` | In the form for a new user. | `pages/new_user.twig` |
| `edit_user_fields($user)` | In the form for an existing user. | `pages/edit_user.twig` |
| `delete_user_form($user)` | In the form that confirms deleting a user. Chyrp passes the user since 2.14.0. | `pages/delete_user.twig` |
| `manage_posts_column_header()` | In the table's header on Manage Posts. Print a `<th>`. | `pages/manage_posts.twig` |
| `manage_posts_column($post)` | In each row on Manage Posts. Print a `<td>`. | `pages/manage_posts.twig` |
| `manage_pages_column_header()` | The same for pages. | `pages/manage_pages.twig` |
| `manage_pages_column($page)` | The same for pages. | `pages/manage_pages.twig` |
| `manage_users_column_header()` | The same for users. | `pages/manage_users.twig` |
| `manage_users_column($user)` | The same for users. | `pages/manage_users.twig` |
| `post_view_url_settings()` | In the list of parts for post addresses on the Routes settings page. Print an `<li>`. | `pages/route_settings.twig` |
| `import_choose()` | On the Import page, in the form for a Chyrp export and again at the end of the page. | `pages/import.twig` |
| `import_wordpress_enhancement()` | In the WordPress form on the Import page. | `pages/import.twig` |
| `export_choose()` | In the form on the Export page. | `pages/export.twig` |

To add options to the form for posts, use the `post_options` [filter](filter-list.md#writing-and-editing-posts).

## Help

| Trigger | When it runs | File |
| --- | --- | --- |
| `help_{id}()` | When someone opens the help for that ID. Return `array($title, $body)`. | `includes/controller/Admin.php` |

`filtering_results`, `slugs`, `trackbacks` and `alternate_urls` are Chyrp's own IDs.

## Importing

These are all in `includes/controller/Admin.php` and run after each thing is imported. `$mysqli` is the connection to the database that's being imported from.

| Trigger | When it runs |
| --- | --- |
| `import_chyrp_group($group)` | For each new group in a Chyrp export. |
| `import_chyrp_user($user)` | For each user in a Chyrp export. If the login already existed, `$user` is the array from the file instead of a `User`. |
| `import_chyrp_post($entry, $post)` | For each post in a Chyrp export. `$entry` is the entry from the file. |
| `import_chyrp_page($entry, $page)` | For each page in a Chyrp export. |
| `import_wordpress_post($item, $post)` | For each post from WordPress. `$item` is the item from the file. |
| `import_wordpress_page($item, $page)` | For each page from WordPress. |
| `import_tumble($post, $new_post)` | For each post from Tumblr. `$post` is the original. |
| `import_textpattern_post($post, $new_post, $mysqli)` | For each post from Textpattern. `$post` is the original. |
| `import_movabletype_post($post, $new_post, $mysqli)` | For each post from Movable Type. `$post` is the original. |
| `import_movabletype_page($post, $new_page, $mysqli)` | For each page from Movable Type. `$post` is the original. |

## Trackbacks, pingbacks and XML-RPC

| Trigger | When it runs | File |
| --- | --- | --- |
| `trackback_receive($url, $title, $excerpt, $blog_name)` | When a trackback arrives. The post's ID is in `$_GET['id']`. | `includes/trackback.php` |
| `pingback($post, $to, $from, $title, $excerpt)` | When a pingback arrives. `$to` and `$from` are addresses. Return an `IXR_Error` to refuse it. | `includes/xmlrpc.php` |
| `metaWeblog_newPost_preQuery($struct)` | Before a blogging program's new post is added. `$struct` is what it sent. | `includes/xmlrpc.php` |
| `metaWeblog_newPost($struct, $post)` | After it's added. | `includes/xmlrpc.php` |
| `metaWeblog_editPost_preQuery($struct, $post)` | Before a blogging program's change is saved. | `includes/xmlrpc.php` |
| `metaWeblog_editPost($struct, $post)` | After it's saved. | `includes/xmlrpc.php` |
| `mt_setPostCategories($categories, $post)` | When a blogging program sets a post's categories. | `includes/xmlrpc.php` |

## Modules that come with Chyrp

These only run if the module is enabled.

### Comments

| Trigger | When it runs | File in `modules/comments/` |
| --- | --- | --- |
| `add_comment($comment)` | After a comment is added. | `model.Comment.php` |
| `update_comment($comment, $body, $author, $url, $email, $status, $notify, $timestamp, $update_timestamp)` | After a comment is changed. `$comment` still has the old values; the others are the new ones. | `model.Comment.php` |
| `delete_comment($comment)` | Before a comment is deleted. | `model.Comment.php` |
| `show_comment($comment)` | Before a single comment is sent to the page that asked for it. | `comments.php` |
| `comments_javascript()` | In the module's script. | `javascript.php` |
| `feed_comment($comment)` | Before each entry in the comments feed. | `pages/comments_feed.php` |
| `comments_feed_item($comment_id)` | At the end of each entry. Passes only the ID. | `pages/comments_feed.php` |
| `edit_comment_options($comment)` | In the options of the form for editing a comment. | `pages/admin/edit_comment.twig` |
| `manage_comments_column_header()` | In the table's header on Manage Comments and Manage Spam. Print a `<th>`. | `pages/admin/manage_comments.twig`, `pages/admin/manage_spam.twig` |
| `manage_comments_column($comment)` | In each row on those pages. Print a `<td>`. | `pages/admin/manage_comments.twig`, `pages/admin/manage_spam.twig` |

Categorize also calls `manage_comments_column_header()` on its own page, in `modules/categorize/pages/admin/manage_category.twig`, but has no matching trigger for the rows. Check `Route::current()->action` if your column shouldn't be there.

### Contact

The Contact module comes with Chyrp 2.14.0 and later.

| Trigger | When it runs | File in `modules/contact/` |
| --- | --- | --- |
| `add_contact_message($message)` | After a message is saved, before it's e-mailed. | `model.ContactMessage.php` |
| `contact_sent($message, $form)` | After a message is saved and e-mailed. `$message->emailed` is 0 if the e-mail failed. From the next version of Chyrp, `$form` is the `ContactForm`, whose `files` has the checked files of its `file` fields (see the filter list). | `ContactForm.php` |
| `delete_contact_message($message)` | Before a message is deleted, also when that's because of its age. | `model.ContactMessage.php` |
| `manage_messages_column_header()` | From the next version of Chyrp: in the table's header under Manage → Messages, before Controls. Print a `<th>`. | `pages/admin/manage_messages.twig` |
| `manage_messages_column($message)` | From the next version of Chyrp: in each row of that table, before Controls. Print a `<td>`. | `pages/admin/manage_messages.twig` |
| `view_message_end($message)` | From the next version of Chyrp: on the page of one message in the admin, after the message's text and before the buttons. | `pages/admin/view_message.twig` |

`$message` is a `ContactMessage` with the columns `form`, `name`, `email`, `message`, `page` and `user_id`. `$message->answers()` returns the answers to other fields, each with a `label`, a `value` and the `text` to show. All of it is what the visitor typed, so escape it when you print it.

Contact calls `manage_messages_column_header()` once more before the list is shown, to count the columns, so print the same each time. A `<th>` with `colspan` counts as that many columns. Check `$message->form` if your column or text is only about your own form, and leave the cell empty for other messages, so that every row has the same columns.

### Others

| Trigger | When it runs | File in `modules/` |
| --- | --- | --- |
| `add_attachment($attachment)` | After a file is attached. | `attachments/model.Attachment.php` |
| `update_attachment($attachment, $old)` | After an attachment is changed. | `attachments/model.Attachment.php` |
| `delete_attachment($attachment)` | Before an attachment's row is deleted. Its file may be gone already. | `includes/class/Model.php` |
| `likes_javascript()` | In the script of the Likes module. | `likes/javascript.php` |
| `manage_aggregates_column_header()` | In the table's header on Manage Aggregates. Print a `<th>`. | `aggregator/pages/admin/manage_aggregates.twig` |
| `manage_aggregates_column($aggregate)` | In each row on that page. Print a `<td>`. | `aggregator/pages/admin/manage_aggregates.twig` |
| `delete_aggregate_form()` | In the form that confirms deleting an aggregate. | `aggregator/pages/admin/delete_aggregate.twig` |

## Making this list yourself

Chyrp has a tool that lists the triggers in the source, `tools/triggers.php`. It isn't in the release download, only in [Chyrp's GitHub repository](https://github.com/chyrp/chyrp). In a clone of that, run:

```text
php tools/triggers.php
```

`composer run triggers` writes the result to the file `triggers_list`. The tool covers Chyrp itself, but not modules, feathers or themes, and it misses calls that are spread over several lines, calls that pass a list of names, and names that are put together while Chyrp runs.
