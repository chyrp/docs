---
title: Anatomy of a feather
description: 'Build a Chyrp feather for reviews step by step: its info.yaml, class, fields, template, filters, triggers and help.'
checked: 2.17.0
---

# Anatomy of a feather

This page builds a feather for reviews: the name of a thing, a rating and a text. It needs three files:

```text
feathers/review/info.yaml
feathers/review/review.php
themes/your_theme/feathers/review.twig
```

The folder and the PHP file have the same name. Use only letters, digits, `_` and `-` in it.

## info.yaml

This describes the feather on the Extend page:

```yaml
name: Review
url: https://example.com/review/
version: 1.0.0
description: Post reviews with a rating.
author:
  name: Your Name
  url: https://example.com/
```

See [Anatomy of info.yaml](info-yaml.md) for everything you can put in it.

## The class

`feathers/review/review.php`:

```php
<?php
    /**
     * Class: Review
     * Posts with the name of a thing, a rating and a text.
     */
    class Review extends Feathers implements Feather {
        public function __init() {
            $this->setField(array('attr' => 'item',
                                  'type' => 'text',
                                  'label' => __('What are you reviewing?', 'review'),
                                  'bookmarklet' => 'page_title'));
            $this->setField(array('attr' => 'rating',
                                  'type' => 'select',
                                  'label' => __('Rating', 'review'),
                                  'options' => self::ratings()));
            $this->setField(array('attr' => 'body',
                                  'type' => 'text_block',
                                  'label' => __('Review', 'review'),
                                  'preview' => true,
                                  'bookmarklet' => 'selection'));

            $this->setFilter('item', array('markup_title', 'markup_post_title'));
            $this->setFilter('body', array('markup_text', 'markup_post_text'));
        }

        public function submit() {
            $values = self::values();

            fallback($_POST['slug'], sanitize($values['item']));

            return Post::add($values,
                             $_POST['slug'],
                             Post::check_url($_POST['slug']));
        }

        public function update($post) {
            $post->update(self::values());
        }

        public function title($post) {
            return $post->item;
        }

        public function excerpt($post) {
            return $post->body;
        }

        public function feed_content($post) {
            return '<p>'.fix($post->rating).' / 5</p>'.$post->body;
        }

        /**
         * Function: ratings
         * Returns the ratings to choose from, each value with its name.
         */
        private static function ratings() {
            return array('1' => '1', '2' => '2', '3' => '3', '4' => '4', '5' => '5');
        }

        /**
         * Function: values
         * Checks the submitted form and returns the values to save.
         */
        private static function values() {
            if (empty($_POST['item']) or !is_string($_POST['item']))
                error(__('Error'), __('Say what you are reviewing.', 'review'));

            if (empty($_POST['body']) or !is_string($_POST['body']))
                error(__('Error'), __("Review can't be blank.", 'review'));

            if (!isset($_POST['rating']) or !in_array($_POST['rating'], array_keys(self::ratings())))
                error(__('Error'), __('Choose a rating.', 'review'));

            return array('item' => $_POST['item'],
                         'rating' => $_POST['rating'],
                         'body' => $_POST['body']);
        }
    }
```

The class is named after the folder, in camel case: `review` becomes `Review`, and `book_review` becomes `BookReview`. Write it exactly like that, capitals included, or the feather's filters won't run. It extends [`Feathers`](https://github.com/chyrp/chyrp/blob/v2.17.0/includes/class/Feathers.php) and implements the [`Feather`](https://github.com/chyrp/chyrp/blob/v2.17.0/includes/class/Feather.php) interface, which requires `submit()`, `update()`, `title()`, `excerpt()` and `feed_content()`.

### `submit()`

Creates the post. Check the values, then return what `Post::add()` returns. Chyrp sends the writer to the new post.

Each key in the array you pass to `Post::add()` is saved with the post, and you read it back as `$post->item`, `$post->rating` and so on. These names are taken by the post itself, so don't use them for fields: `id`, `feather`, `clean`, `url`, `pinned`, `status`, `user_id`, `created_at`, `updated_at`.

Chyrp has already checked that the visitor may write posts and that the form came with the right security key. Whether the values make sense is up to the feather, and nothing in the form can be trusted to match the fields you set. The example checks the rating against its own list for that reason.

`error()` shows a message and stops.

### `update($post)`

Saves a change to a post. Chyrp has checked the permission and the security key here too. If some values can be missing from the form, use the old ones from `$post`: `update()` sets every value you pass and leaves the others alone.

### `title($post)`

Returns the post's title. If your feather has no title field, or an optional one, use the start of the excerpt:

```php
return oneof($post->title, $post->title_from_excerpt());
```

### `excerpt($post)`

Returns the text that excerpts are made from. Don't shorten it yourself.

### `feed_content($post)`

Returns the HTML for feed readers.

## The template

`themes/your_theme/feathers/review.twig`:

```twig
{% extends "content/post.twig" %}

{% block content %}
                        <h2><a href="$post.url">$post.item</a></h2>
                        <p class="rating">${ post.rating | escape } / 5</p>
                        ${ post.body | read_more }
{% endblock %}
```

Without this file, Chyrp shows an error on every page that should show a review. Include a template for Stardust+, the theme that comes with Chyrp, with your feather, and tell people where to put it.

Twig in Chyrp doesn't escape values. People who can write posts may use HTML in them, so `item` and `body` are printed as they are, like the title and body of a Text post. The rating is never meant to be HTML, so it's escaped with `| escape`. Do the same with any value that should be plain text, and use `fix($text, true)` when you print one from PHP.

`| read_more` cuts the text at `<!--more-->` if the Read More module is enabled, and does nothing if it isn't.

## Fields

`setField()` adds a field to the form for writing posts. Call it in `__init()`, in the order the fields should appear.

| Key | What it does |
| --- | --- |
| `attr` | The field's name in the form and, if you save it under the same name, in the post. Required. |
| `type` | `text`, `text_block`, `select`, `checkbox` or `file`. Required. |
| `label` | The label. Required. |
| `optional` | `true` shows "(optional)" next to the label. It doesn't check anything. |
| `note` | A short note next to the label. |
| `help` | Adds a help icon. See [Help](#help). |
| `preview` | `true` lets writers preview the field. |
| `rows` | The height of a `text_block`, 12 if you leave it out. |
| `options` | The choices of a `select`, as `value => name`. |
| `checked` | `true` ticks a `checkbox`. |
| `multiple` | The string `'true'` lets people choose several files in a `file` field. PHP then gets them as a list. |
| `value` | A value to fill in, instead of the one saved with the post. Pass text through `fix($value, true, true)` first, as the feathers that come with Chyrp do, so that an entity such as `&lt;` stays as it was written. |
| `no_value` | `true` leaves the field empty, also when editing. |
| `class`, `classes` | Extra CSS classes: one as a string, or several as an array. |
| `extra` | HTML to print after the field. |
| `bookmarklet` | What the bookmarklet fills in: `url` or `page_url`, `title` or `page_title`, `page_link` (“via” and a link to the page, in brackets) or `selection` (the selected text). |

Labels, notes and `extra` are printed as HTML.

Your fields are shown in three places: the Write and Edit pages, the bookmarklet, and the form for editing a post that opens on the site itself. They don't all support everything. The bookmarklet leaves out `checkbox` fields, `help`, `note` and `extra`, and the form on the site, which belongs to the theme, leaves out `help`, `note` and `extra` in Stardust+. To send people to the Edit page instead of using the form on the site, set `disable_ajax_edit: true` in `info.yaml`.

A `checkbox` that isn't ticked isn't sent at all, so test for it with `!empty($_POST['name'])`. The form for editing a post doesn't tick it from the saved value, so use a `select` with two choices for a choice that has to be kept.

## Filters

`setFilter()` passes a field through [filters](../reference/filter-list.md) when a post is shown. This is what makes Markdown, Textile and other text modules work in your feather:

```php
$this->setFilter('body', array('markup_text', 'markup_post_text'));
```

Use `markup_title` and `markup_post_title` for titles, and `markup_text` and `markup_post_text` for longer texts. The value as it was written is still available, as `$post->body_unfiltered`.

To change a field yourself, use `customFilter()` with the name of a public method in your feather. It gets the value and the post and returns the new value. Custom filters run before the ones from `setFilter()`.

```php
public function __init() {
    $this->customFilter('rating', 'stars');
}

public function stars($rating, $post) {
    return str_repeat('&#9733;', (int) $rating);
}
```

The stars are HTML now, so print them without `| escape` in the template and without `fix()` in `feed_content()`.

## Responding to triggers

Unlike a module, a feather has to say which [triggers](triggers.md) it responds to. Call `respondTo()` in `__init()` with the trigger and your method. The method has to be public.

Triggers run for posts of every feather, so check that it's one of yours.

### Extra options

`post_options` adds fields under "More Options" on the Write and Edit pages:

```php
public function __init() {
    $this->respondTo('post_options', 'add_options');
}

public function add_options($options, $post = null) {
    $enabled = Config::current()->enabled_feathers;
    $feather = isset($post) ? $post->feather : oneof(@$_GET['feather'], reset($enabled));

    if ($feather != 'review')
        return;

    $options[] = array('attr' => 'option[isbn]',
                       'label' => __('ISBN', 'review'),
                       'type' => 'text',
                       'value' => isset($post->isbn) ? fix($post->isbn, true, true) : '');

    return $options;
}
```

The keys are the same as for `setField()`, except that the `options` of a `select` are a list of arrays with `value`, `name` and `selected`. With a name like `option[isbn]`, Chyrp saves the value with the post, so `submit()` and `update()` don't have to. The part in brackets starts with a letter or `_` and has only letters, digits, `_`, `.` and `-`; Chyrp drops options with other names, and those named after the post's own columns.

### Help

A field with `'help' => 'review_rating'` gets a help icon that runs the trigger `help_review_rating`. Return the title and the text:

```php
public function __init() {
    $this->respondTo('help_review_rating', 'help');
}

public function help() {
    $title = __('Ratings', 'review');
    $body = '<p>'.__('One is the worst, five is the best.', 'review').'</p>';

    return array($title, $body);
}
```

### Uploads

For a `file` field, `upload()` moves the file to the uploads folder and returns its name there. Always pass the extensions you accept:

```php
if (!isset($_FILES['cover']) or $_FILES['cover']['error'] != 0)
    error(__('Error'), __("Couldn't upload the cover.", 'review'));

$filename = upload($_FILES['cover'], array('jpg', 'jpeg', 'png', 'gif'));
```

Save `$filename` with the post. `uploaded($post->cover)` returns the file's address.

When a post is deleted, delete its file:

```php
public function __init() {
    $this->respondTo('delete_post', 'delete_file');
}

public function delete_file($post) {
    if ($post->feather != 'review' or !is_upload_name($post->cover))
        return;

    unlink(MAIN_DIR.Config::current()->uploads_path.$post->cover);
}
```

`is_upload_name()` makes sure that the saved name can't point to a file outside the uploads folder.

Also set `uploader: true` in `info.yaml`, so that Chyrp checks the uploads folder when the feather is enabled.

## Enabling, disabling and upgrading

These are all optional and work the same as in a module:

- `__init()` runs on every request, once all modules and feathers are loaded.
- `static function __install()` runs when the feather is enabled.
- `static function __uninstall($confirm)` runs when it's disabled.
- `upgrades.php` in the feather's folder runs with Chyrp's upgrader.

See [Anatomy of a module](module-anatomy.md#enabling-and-disabling) for how to use them.
