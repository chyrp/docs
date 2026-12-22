---
title: Triggers
description: How Chyrp modules and feathers respond to triggers and filters, in which order they run, and how to add triggers of your own.
checked: 2.19.0
---

# Triggers

Triggers are how modules and feathers add to Chyrp without changing its files. At many points Chyrp runs a trigger with a name, such as `add_post`, and every enabled module that has a method of that name gets to run.

There are two kinds:

- A **call** says that something happened, or that this is the place to print something. See the [trigger list](../reference/trigger-list.md).
- A **filter** hands you a value that you can change. See the [filter list](../reference/filter-list.md).

## Responding to a call

Give your module a public method with the trigger's name:

```php
<?php
    class PostLog extends Modules {
        public function add_post($post, $options) {
            error_log('New post: '.$post->id);
        }
    }
```

The trigger list says which arguments each trigger passes. You can leave out the ones at the end that you don't need.

Many calls are made from templates, such as `head` and `sidebar`. Print your output with `echo`. If you return it instead, it's lost as soon as another module responds to the same trigger, because only the last module's return value is kept. Templates don't escape anything for you, so use `fix($text, true)` on text that isn't meant to be HTML.

## Responding to a filter

The first argument is the value. Return the changed value:

```php
<?php
    class Stylish extends Modules {
        public function stylesheets($urls) {
            $urls[] = Config::current()->chyrp_url.'/modules/stylish/stylish.css';

            return $urls;
        }
    }
```

When several modules respond to a filter, each one gets what the one before it returned.

If you return nothing, an empty array, or a string that's empty or only spaces, Chyrp keeps the value it had. To make a value empty, take it by reference and change it:

```php
<?php
    class NoExcerpts extends Modules {
        public function excerpt(&$excerpt, $post) {
            $excerpt = '';
        }
    }
```

Some filters pass an object, such as `post`, which passes the `Post`. You can set its properties directly and don't need to return it.

## Order

Modules run in the order they were enabled in. To choose where your module comes, call `setPriority()` in `__construct()` or `__init()`:

```php
<?php
    class EarlyBird extends Modules {
        public function __init() {
            $this->setPriority('markup_text', 5);
        }

        public function markup_text($text) {
            return str_replace('(c)', '&copy;', $text);
        }
    }
```

Lower numbers run first. Methods without a priority run after all the methods that have one, whatever the number. Chyrp has one of its own: when **Enable Unicode Emoticons** is on in **Settings → Content**, its `emote` function responds to `markup_text` with priority 10.

To respond with a method of another name, or with more than one method, use `addAlias()`. Its third argument is the priority, 10 if you leave it out:

```php
<?php
    class Shortcuts extends Modules {
        public function __init() {
            $this->addAlias('markup_post_text', 'expand', 8);
            $this->addAlias('markup_page_text', 'expand', 8);
        }

        public function expand($text) {
            return str_replace('(tm)', '&trade;', $text);
        }
    }
```

The method you name has to be public.

## Taking out another module's response

`Trigger::current()->remove()` stops a method from responding to a trigger, for the rest of the request. Pass the trigger and the method as an array of the object and the method's name. For a module's method named after the trigger, that's the module and the trigger:

```php
<?php
    class QuietSidebar extends Modules {
        public function __init() {
            if (module_enabled('announcement'))
                Trigger::current()->remove('sidebar', array(Modules::$instances['announcement'], 'sidebar'));
        }
    }
```

Call it in `__init()`, when all modules and feathers are loaded. For a method added with `addAlias()`, `setPriority()` or `respondTo()`, pass the object and the method that was named there. That only works once it has been added: feathers run `__init()` before modules, and modules in the order they were enabled. Feathers are in `Feathers::$instances`.

## Method names to watch out for

Any public method of a module is called if a trigger has its name, whether you meant it or not. Make helper methods `private`, or give them names that aren't in the lists.

Some names are put together while Chyrp runs, such as `admin_` followed by the page's action. The lists show those parts in braces: `admin_{action}`.

## Triggers in feathers

A feather's methods aren't called by name. A feather has to say which triggers it responds to, in `__init()`:

```php
$this->respondTo('delete_post', 'delete_file');
```

The second argument is the method to run. Leave it out if the method has the trigger's name. A third argument sets the priority.

These triggers run for every post, not only for the feather's own, so check `$post->feather` first. See [Anatomy of a feather](feather-anatomy.md).

## Adding triggers of your own

If other extensions could build on your module, run triggers in it. Extensions respond to them in the same way.

```php
$trigger = Trigger::current();

$trigger->call('add_book', $book);
$trigger->filter($title, 'book_title', $book);
```

`filter()` changes the variable you pass and also returns the new value. Both methods take an array of names, which are run in order. `$trigger->exists('add_book')` tells you whether anything responds to a trigger.

In a Twig template:

```twig
${ trigger.call("after_book", book) }
```

A filter can also be used in a template like one of Twig's own filters. If Twig has no filter of that name, it runs the trigger:

```twig
${ book.title | book_title(book) }
```

Start the names with your module's name or with what they're about, so that they don't clash with another module's.

The code is in [includes/class/Trigger.php](https://github.com/chyrp/chyrp/blob/v2.19.0/includes/class/Trigger.php).
