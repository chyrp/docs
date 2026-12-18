# Filter List

These are the filters that Chyrp 2.11.1 runs. [Triggers](triggers.md#responding-to-a-filter) explains how to respond to them. Triggers that don't change a value are in the [trigger list](trigger-list.md).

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

For posts, it's the feather that decides which of these a field goes through, with [`setFilter()`](feather-anatomy.md#filters). The ones that come with Chyrp use the names above, and other feathers may use others.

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

[Extra options](feather-anatomy.md#extra-options) shows what an option looks like.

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

These work for every [model](module-anatomy.md#the-model): posts, pages, users, groups and those of modules. They're in `includes/class/Model.php`.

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
| `stylesheets($urls)` | The addresses of stylesheets to add. | `includes/class/Theme.php` |
| `scripts($urls)` | The addresses of scripts to load. | `includes/class/Theme.php` |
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

### Contact

With these, another module can add forms and fields to the Contact module, which comes with Chyrp 2.14.0 and later.

| Filter | What it changes | File in `modules/contact/` |
| --- | --- | --- |
| `contact_forms($forms)` | The forms, by name. Each is an array with a `title` and an `intro`, and from the next version of Chyrp a `page` and a `thanks` (see below). | `ContactForm.php` |
| `contact_fields($fields, $form)` | The fields of the form with the name `$form`, by name. | `ContactForm.php` |
| `contact_errors($errors, $values, $form)` | What's wrong with a message, as texts by field name. An error with any other key is shown above the form. The message is only sent if there are none. | `ContactForm.php` |
| `contact_recipients($addresses, $form, $choices)` | The e-mail addresses that a message goes to. `$choices` has the values of the `select` and `checkbox` fields. | `ContactForm.php` |
| `contact_mail($mail, $message)` | The `subject` and `body` of the e-mail, which is plain text. | `ContactForm.php` |

From the next version of Chyrp, a form can have two more keys:

| Key | What it is |
| --- | --- |
| `page` | The address (the `url`, as in the page's slug) of one of the site's pages. The form is shown at the end of that page, and its links and the notice after sending lead there. That's how the built-in form is shown on a page with the address `contact`. |
| `thanks` | Plain text shown after sending, in the window and as the notice on the page, instead of "Thank you. Your message has been sent." It's escaped like the title. |

A page that doesn't exist, or that the visitor may not view, is ignored: the form then has a page of its own at `/?action=contact&form=…`, with nothing about the other page. A page shows only one form; if two forms name the same page, the first one in `contact_forms` gets it. A page with a form is never cached.

Names of forms and fields start with a small letter and have only small letters, digits and underscores, at most 50. A field is an array with any of these:

| Key | What it is |
| --- | --- |
| `label` | The text next to the field. |
| `type` | `text` (the default), `email`, `textarea`, `select`, `checkbox` or, from the next version of Chyrp, `date` or `file`. |
| `required` | `true` if it can't be left empty. |
| `max` | The most characters it can have. |
| `options` | For `select`: the texts to choose from, by value. |
| `future` | For `date`: `true` to refuse days before today. |
| `extensions` | For `file`: the file types it takes, as an array or a text such as `"pdf, jpg, png"`. Without it, the field isn't shown. |
| `size` | For `file`: the largest file in megabytes, such as `2` or `0.5`. It can't be more than PHP accepts (`upload_max_filesize` and `post_max_size`), and is that when left out. |
| `autocomplete` | The HTML attribute that lets browsers fill it in. |

A `date` field is the browser's own date field. Contact checks every answer itself, because a browser without a date field, or a request made by hand, can send anything: it has to be a real day, written as `2027-03-31`. With `future`, days before today in the site's time zone are refused too. The saved `value` is the date as `2027-03-31`, and its `text`, which the message page and the e-mail show, has the month's name in the site's language, such as "31 March 2027". For other rules, such as days when you're closed, use `contact_errors`.

A `file` field takes one file. Below it, the form says which types it takes and how large a file can be. Contact refuses a file whose upload failed, that is too large, whose type isn't in `extensions`, or with a part of its name that web servers could run as code, such as `x.php.jpg`; the visitor reads why under the field. A request larger than `post_max_size` arrives without any fields; Contact says that the file was too large. The web server can have a limit of its own, such as nginx's `client_max_body_size`. When the form comes back with another problem, the field asks for the file again, because browsers can't keep it. Only forms with a file field are sent as `multipart/form-data`.

Contact keeps no file. The saved answer, which the message page and the e-mail show, is the file's name, without folders or control characters and at most 100 characters long. The module that added the field decides whether to keep the file: `contact_sent` gets the form as its second argument, and `$form->files` has the checked files by field name, each an array with the `name`, the `tmp_name` and the `size`. Move a file during `contact_sent`, because PHP deletes it when the request ends. `$form->files` is only filled once every check has passed: the fields, the security key, the hidden field, the time, the hourly limit and the captcha. Contact checks names and types, not what's inside a file.

This module adds a second form with a day, a choice and a file, sends one of the options to someone else, and keeps the file:

```php
class Booking extends Modules {
    static function contact_forms($forms) {
        $forms['booking'] = array('title' => __('Book a Table', 'booking'),
                                  'page' => 'book-a-table',
                                  'thanks' => __('We\'ll confirm your table by e-mail within a day.', 'booking'));
        return $forms;
    }

    static function contact_fields($fields, $form) {
        if ($form == 'booking') {
            $fields['day'] = array('label' => __('Day', 'booking'),
                                   'type' => 'date',
                                   'required' => true,
                                   'future' => true);
            $fields['place'] = array('label' => __('Where', 'booking'),
                                     'type' => 'select',
                                     'required' => true,
                                     'options' => array('inside' => __('Inside', 'booking'),
                                                        'garden' => __('In the garden', 'booking')));
            $fields['plan'] = array('label' => __('Seating plan or menu wishes', 'booking'),
                                    'type' => 'file',
                                    'extensions' => 'pdf, jpg, png',
                                    'size' => 2);
        }

        return $fields;
    }

    static function contact_recipients($addresses, $form, $choices) {
        return ($form == 'booking' and $choices['place'] == 'garden') ? array('garden@example.com') : $addresses;
    }

    static function contact_sent($message, $form) {
        if ($form->name == 'booking' and isset($form->files['plan']))
            upload($form->files['plan'], array('pdf', 'jpg', 'png'), 'bookings');
    }
}
```

Write a page with the address `book-a-table`, with what guests should know: opening hours, how to find you, photos. The form is shown below its text. Until that page exists, the form is at `/?action=contact&form=booking`. To link to it in a template, use `${ trigger.call("contact_link", "booking") }`: the link leads to whichever of the two the visitor can see.

`upload()` gives the file a safe name of its own in the folder `bookings` of the uploads folder, where anyone who knows its address can open it. To keep such files private, move them with `move_uploaded_file()` to a folder outside the site instead. Don't allow types that browsers run as pages or scripts, such as `html` or `svg`, for files that end up in the uploads folder. The cleaned name in `$form->files` is fine to show and to put in an e-mail, but not to use as a path as it is: let `upload()` or your own code make a name for the stored file.

Never use an address that a visitor typed as a recipient: anyone could then make your site send mail to others. That's why `contact_recipients` only gets the values of fields with fixed options.

A theme can change how the form looks with its own `forms/contact/new.twig`, and the page it's on with `pages/contact.twig`. Start from `modules/contact/forms/new.twig`, and keep the hidden fields. From the next version of Chyrp, show the text after sending with `${ form.thanks | escape }`. For a `date` field with `future`, `field.min` is today's date; put it in the field's `min` attribute so that browsers refuse earlier days too. A form with a `file` field needs `enctype="multipart/form-data"` (the template gets `uploads`), and the field `field.accept`, `field.hint` and `field.again`, as in the module's own template.

## Filters in templates

When a template uses a filter that Twig doesn't have, Chyrp runs the trigger with that name. The theme decides which. Stardust uses `read_more`, which the Read More module responds to, and `markup_post_text` and `markup_text` for the source of a quote.
