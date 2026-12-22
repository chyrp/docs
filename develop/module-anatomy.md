---
title: Anatomy of a module
description: 'Build two Chyrp modules step by step: settings, the sidebar, a database table, a permission, and pages on the site and in the admin.'
checked: 2.19.0
---

# Anatomy of a module

This page goes through two modules. The first one shows a message in the sidebar and has a settings page. The second one has a database table, a permission, a page on the site and a page in the admin area.

A module is a folder in `modules/` with at least these two files:

```text
modules/announcement/info.yaml
modules/announcement/announcement.php
```

The folder and the PHP file have the same name. Use only letters, digits, `_` and `-` in it.

## A first module

### info.yaml

This describes the module on the Extend page:

```yaml
name: Announcement
url: https://example.com/announcement/
version: 1.0.0
description: Shows a short message in the sidebar.
author:
  name: Your Name
  url: https://example.com/
confirm: Do you want to delete the announcement text?
```

See [Anatomy of info.yaml](info-yaml.md) for everything you can put in it.

### The class

`modules/announcement/announcement.php`:

```php
<?php
    /**
     * Class: Announcement
     * Shows a short message in the sidebar.
     */
    class Announcement extends Modules {
        static function __install() {
            $config = Config::current();

            if (!isset($config->announcement))
                $config->set('announcement', '');
        }

        static function __uninstall($confirm) {
            if ($confirm)
                Config::current()->remove('announcement');
        }

        public function settings_nav($navs) {
            $navs['announcement_settings'] = array('title' => __('Announcement', 'announcement'),
                                                   'show' => Visitor::current()->group->can('change_settings'));

            return $navs;
        }

        public function admin_announcement_settings($admin) {
            if (!Visitor::current()->group->can('change_settings'))
                show_403(__('Access Denied'), __('You do not have sufficient privileges to change settings.'));

            if (empty($_POST))
                return $admin->display('announcement_settings');

            if (!valid_key($_POST))
                show_403(__('Access Denied'), __('Invalid security key.'));

            if (!isset($_POST['announcement']) or !is_string($_POST['announcement']))
                error(__('Error'), __('The announcement must be text.', 'announcement'));

            if (Config::current()->set('announcement', trim($_POST['announcement'])))
                Flash::notice(__('Settings updated.'), '/admin/?action=announcement_settings');

            redirect('/admin/?action=announcement_settings');
        }

        public function sidebar() {
            $text = Config::current()->announcement;

            if ($text != '')
                echo '<p class="announcement">'.fix($text, true).'</p>';
        }
    }
```

The class is named after the folder, in camel case: `announcement` becomes `Announcement`, and `reading_list` becomes `ReadingList`. It extends [`Modules`](https://github.com/chyrp/chyrp/blob/v2.19.0/includes/class/Modules.php).

`settings_nav`, `admin_announcement_settings` and `sidebar` are [triggers](triggers.md). Chyrp runs them at certain points, and every public method with a trigger's name gets called. The [trigger list](../reference/trigger-list.md) and the [filter list](../reference/filter-list.md) show which ones there are.

`sidebar` comes from the theme. Stardust+, the theme that comes with Chyrp, runs it, but another theme may not.

### The settings page

`modules/announcement/pages/admin/announcement_settings.twig`:

```twig
{% extends "layout.twig" %}

{% block title %}${ "Announcement" | translate("announcement") }{% endblock %}

{% block content %}
            <h1>${ "Announcement" | translate("announcement") }</h1>
            <form id="announcement_settings" class="split" action="{% admin "announcement_settings" %}" method="post">
                <fieldset>
                    <p>
                        <label for="announcement">${ "Text" | translate("announcement") }</label>
                        <input class="text" type="text" name="announcement" value="${ site.announcement | escape }" id="announcement" />
                    </p>

                    <p class="buttons">
                        <button type="submit" class="yay"><span class="icon icon-success" aria-hidden="true"></span>${ "Update" | translate }</button>
                    </p>

                    <input type="hidden" name="hash" value="$site.secure_hashkey" id="hash" />
                </fieldset>
            </form>
{% endblock %}
```

The page's address is `/admin/?action=announcement_settings`. Chyrp runs the trigger `admin_announcement_settings` for it, and `$admin->display('announcement_settings')` finds the template in the module's `pages/admin/` folder. The method handles both showing the form and saving it.

### Checks every admin page needs

The method above does four things that yours should do too:

1. **Check the permission**, before anything else. Hiding the link in the menu isn't enough, because anyone can type the address. Give every template in `pages/admin/` a method like this one.
2. **Check the security key** before changing anything. It proves that the request came from one of your pages and not from a link or form on another site. Put it in forms as the hidden field `hash`, and check it with `valid_key($_POST)`.
3. **Check the values.** A form field can arrive missing, empty or as an array.
4. **Escape what you print.** Twig in Chyrp doesn't do it for you. Use `${ value | escape }` in templates and `fix($value, true)` in PHP, for everything that isn't meant to be HTML.

`show_403()` and `error()` show a message and stop. `Flash::notice()` with an address saves the message, goes to that address and stops.

## Enabling and disabling

All of these are optional.

| Method | When it runs |
| --- | --- |
| `static function __install()` | When the module is enabled, before it's added to the list of enabled modules. Create tables, settings and permissions here. |
| `static function __uninstall($confirm)` | When the module is disabled. Remove what `__install()` made. |
| `public function __init()` | On every request, after all modules and feathers are loaded. |
| `public function __construct()` | On every request, while modules are still being loaded. Other modules may not be there yet, and neither are the values from `info.yaml`. Use `__init()` unless you have a reason not to. |

`__install()` and `__uninstall()` have to be `static`.

If `info.yaml` has a `confirm` question, people answer it when they disable the module, and `$confirm` tells you the answer:

- **Disable** on the Modules page opens a page with the question and three buttons. **Disable and Delete Data** makes `$confirm` `true`. **Disable and Keep Data** makes it `false`. **Cancel** leaves the module enabled.
- Dragging the module to Disabled asks the question in a box from the browser. **OK** makes `$confirm` `true`, and **Cancel** makes it `false`. The module is disabled either way.

Without a `confirm` question, `$confirm` is always `false`. So delete what people wrote only if `$confirm` is `true`, and make sure that `__install()` works when the old data is still there.

In `__init()` and in every trigger, the values from `info.yaml` are properties of the module: `$this->name`, `$this->version` and so on. `$this->safename` is the folder name. Don't use those names for properties of your own.

### Telling people what to do next

Messages in `notifications` in `info.yaml` are shown once, right after the module is enabled. For something that stays true until someone acts, such as a missing key, add a notice to the admin pages with the `admin_notices` [filter](../reference/filter-list.md#notices). It's shown at the top of every admin page for as long as you add it:

```php
public function admin_notices($notices) {
    if (Visitor::current()->group->can('change_settings') and empty(Config::current()->announcement))
        $notices[] = __('The announcement is empty. <a href="?action=announcement_settings">Write it</a>.', 'announcement');

    return $notices;
}
```

## Settings

`Config::current()` holds Chyrp's settings and yours:

```php
$config = Config::current();

$config->set('announcement', 'Hello');
$text = $config->announcement;
$config->remove('announcement');
```

Settings are saved in `includes/config.yaml.php`. Values can be strings, numbers, `true` and `false`, and arrays. An empty string comes back as `null` on the next request, and `'0'` as the number 0, so test with `empty()` or `==` rather than `===`. Start the names with your module's name. In templates, settings are in `site`: `$site.announcement`.

## A module with its own data

The second module keeps a list of books:

```text
modules/reading_list/info.yaml
modules/reading_list/reading_list.php
modules/reading_list/model.Book.php
modules/reading_list/pages/books.twig
modules/reading_list/pages/admin/manage_books.twig
```

Its `info.yaml` looks like the first one's, with the question `confirm: Do you want to delete all the books?`.

### The class

`modules/reading_list/reading_list.php`:

```php
<?php
    require_once 'model.Book.php';

    /**
     * Class: ReadingList
     * Keeps a list of books and shows it at /books/.
     */
    class ReadingList extends Modules {
        static function __install() {
            SQL::current()->query('CREATE TABLE IF NOT EXISTS __books (
                                       id INTEGER PRIMARY KEY AUTO_INCREMENT,
                                       title VARCHAR(255) NOT NULL,
                                       created_at DATETIME DEFAULT NULL
                                   ) DEFAULT CHARSET=utf8');

            Group::add_permission('manage_books', 'Manage Books');
        }

        static function __uninstall($confirm) {
            if ($confirm)
                SQL::current()->query('DROP TABLE __books');

            Group::remove_permission('manage_books');
        }

        public function main_books($main) {
            $main->display(array('pages/books', MODULES_DIR.'/reading_list/pages/books'),
                           array('books' => Book::find()),
                           __('Books', 'reading_list'));
        }

        public function manage_nav($navs) {
            $navs['manage_books'] = array('title' => __('Books', 'reading_list'),
                                          'show' => Visitor::current()->group->can('manage_books'));

            return $navs;
        }

        public function admin_manage_books($admin) {
            self::check_permission();

            $admin->display('manage_books',
                            array('books' => Book::find()),
                            __('Books', 'reading_list'));
        }

        public function admin_add_book() {
            self::check_permission();

            if (!valid_key($_POST))
                show_403(__('Access Denied'), __('Invalid security key.'));

            if (empty($_POST['title']) or !is_string($_POST['title']))
                error(__('Error'), __("The title can't be blank.", 'reading_list'));

            Book::add($_POST['title']);

            Flash::notice(__('Book added.', 'reading_list'), '/admin/?action=manage_books');
        }

        public function admin_delete_book() {
            self::check_permission();

            if (!valid_key($_GET))
                show_403(__('Access Denied'), __('Invalid security key.'));

            if (empty($_GET['id']) or !is_numeric($_GET['id']))
                error(__('No ID Specified'), __('An ID is required to delete a book.', 'reading_list'));

            Book::delete($_GET['id']);

            Flash::notice(__('Book deleted.', 'reading_list'), '/admin/?action=manage_books');
        }

        private static function check_permission() {
            if (!Visitor::current()->group->can('manage_books'))
                show_403(__('Access Denied'), __('You do not have sufficient privileges to manage books.', 'reading_list'));
        }
    }
```

### The table

Write the `CREATE TABLE` for MySQL. Chyrp changes `AUTO_INCREMENT`, `DATETIME`, `LONGTEXT`, `TINYINT` and `DEFAULT CHARSET` where SQLite and PostgreSQL need something else. Two underscores in front of a table's name stand for the site's table prefix.

`SQL::current()` has `select()`, `insert()`, `update()`, `delete()` and `count()`. Give them conditions and data as arrays, and Chyrp passes the values to the database safely:

```php
$sql = SQL::current();

$count = $sql->count('books', array('title' => $_POST['title']));
$sql->update('books', array('id' => $book->id), array('title' => $_POST['title']));
```

If you write a condition yourself, put a placeholder in it and pass the value separately. Never put a value into the SQL:

```php
$books = $sql->select('books',
                      '*',
                      'created_at > :since',
                      'title ASC',
                      array(':since' => datetime('-1 month')))->fetchAll();
```

Where SQL needs a bare number, such as a `LIMIT`, pass a PHP integer, not a string: `(int) $_GET['count']`. On MySQL and MariaDB, Chyrp sends every string as text, also one that looks like a number.

### The permission

`Group::add_permission()` adds a permission to the list on the page for editing a group. It goes under **Other**, unless its name ends like one of Chyrp's own, such as `_post` or `_comment`. [Permissions](../reference/permissions.md) lists the ones that are there already. Groups that have both **Toggle Extensions** and **Edit Groups** get it right away; for the others, someone has to tick it. `Group::remove_permission()` takes it away from every group. Check it with `Visitor::current()->group->can('manage_books')`, or `$visitor.group.can("manage_books")` in a template. `can()` takes several permissions and is `true` if the group has one of them.

### The model

`modules/reading_list/model.Book.php`:

```php
<?php
    /**
     * Class: Book
     * The model for the books table.
     *
     * See Also:
     *     <Model>
     */
    class Book extends Model {
        public $no_results = false;

        /**
         * Function: __construct
         * See Also:
         *     <Model::grab>
         */
        public function __construct($book_id, $options = array()) {
            parent::grab($this, $book_id, $options);
        }

        /**
         * Function: find
         * See Also:
         *     <Model::search>
         */
        static function find($options = array(), $options_for_object = array()) {
            return parent::search(self::class, $options, $options_for_object);
        }

        /**
         * Function: add
         * Adds a book to the list.
         *
         * Calls the @add_book@ trigger with the new <Book>.
         *
         * Parameters:
         *     $title - The book's title.
         */
        static function add($title) {
            $sql = SQL::current();
            $sql->insert('books', array('title' => $title,
                                        'created_at' => datetime()));

            $book = new self($sql->latest('books'));

            Trigger::current()->call('add_book', $book);

            return $book;
        }

        /**
         * Function: delete
         * Deletes a book.
         *
         * See Also:
         *     <Model::destroy>
         */
        static function delete($book_id) {
            parent::destroy(self::class, $book_id);
        }
    }
```

A [`Model`](https://github.com/chyrp/chyrp/blob/v2.19.0/includes/class/Model.php) is one row of a table. The table's name is the plural of the class: `Book` uses `books`. `new Book(3)` loads the book with ID 3, and `$book->no_results` is `true` if there isn't one. `Book::find()` returns an array of books, newest first. It takes options such as `where`, `order` and `limit`:

```php
$books = Book::find(array('where' => array('title like' => 'The %'),
                          'order' => 'title ASC',
                          'limit' => 10));
```

`Model` also runs triggers for your class: `book_grab`, `books_get`, `delete_book` and one for attributes it doesn't have, such as `book_author_attr`.

### The page on the site

`main_books` runs for `/books/`, or `/?action=books` on a site without clean URLs. The part after `main_` is the action, and links to it are made with `url('books')` in PHP or `{% url "books" %}` in a template.

`$main->display()` takes the template, the variables for it and the page's title. With a list of templates, it uses the first one that exists. A name without a path is looked up in the theme, so here a theme can have its own `pages/books.twig`, and the module's template is used if it doesn't:

```twig
{% extends "layouts/default.twig" %}

{% block content %}
        <h1>${ "Books" | translate("reading_list") }</h1>
        <ul>
            {% for book in books %}
            <li>${ book.title | escape }</li>
            {% endfor %}
        </ul>
{% endblock %}
```

`layouts/default.twig` is also looked up in the theme. Themes don't all have the same layouts; that one is in Stardust+.

To use more than one part of the address, such as `/book/3/`, add a route in `__install()`:

```php
Route::current()->add('book/(id)/', 'book');
```

`main_book` then finds the number in `$_GET['id']`. Routes are saved in the setting `routes`, so remove yours in `__uninstall()` with `Route::current()->remove('book/(id)/')`.

A route only works with clean URLs. On a site without them, the address is `/?action=book&id=3`, and `url('book/3/')` makes it only if you tell Chyrp how with the `parse_urls` filter:

```php
public function parse_urls($urls) {
    $urls['|/book/([0-9]+)/|'] = '/?action=book&id=$1';

    return $urls;
}
```

### The page in the admin area

`modules/reading_list/pages/admin/manage_books.twig`:

```twig
{% extends "layout.twig" %}

{% block title %}${ "Books" | translate("reading_list") }{% endblock %}

{% block content %}
            <h1>${ "Books" | translate("reading_list") }</h1>
            <form id="add_book" class="split" action="{% admin "add_book" %}" method="post">
                <fieldset>
                    <p>
                        <label for="title">${ "Title" | translate("reading_list") }</label>
                        <input class="text" type="text" name="title" value="" id="title" />
                    </p>

                    <p class="buttons">
                        <button type="submit" class="yay"><span class="icon icon-success" aria-hidden="true"></span>${ "Add Book" | translate("reading_list") }</button>
                    </p>

                    <input type="hidden" name="hash" value="$site.secure_hashkey" id="hash" />
                </fieldset>
            </form>
            <ul>
                {% for book in books %}
                <li>${ book.title | escape } <a href="{% admin "delete_book&id="~book.id~"&hash="~site.secure_hashkey %}">${ "delete" | translate }</a></li>
                {% endfor %}
            </ul>
{% endblock %}
```

`manage_nav` adds the link under Manage. `show` says who sees it, and the Manage tab appears for everybody who sees one of its links. For people who may manage books and nothing else, the tab opens Books, because it's the first page there that they may use. The [`admin_determine_action`](../reference/filter-list.md#admin-area) filter chooses another page.

Adding and deleting are separate actions, `admin_add_book` and `admin_delete_book`. Each checks the permission and the key itself. A link that changes something carries the key in its address, and the action checks it with `valid_key($_GET)`.

A method that handles a page shouldn't return `false`. That tells Chyrp to keep looking for something else to show.

## Adding to a post

To add a field to every post, add an option to the form with `post_options`, as [described for feathers](feather-anatomy.md#extra-options). Modules respond to it with a method of that name. Chyrp saves the value as an attribute of the post, and you read it as `$post->name`.

To work out a value only when a template asks for it, use `post_{attribute}_attr`. With this method, themes can use `$post.word_count`:

```php
public function post_word_count_attr($attr, $post) {
    return str_word_count(strip_tags($post->excerpt()));
}
```

## Upgrading

If a new version of your module has to change its table or settings, put an `upgrades.php` in its folder. Chyrp's upgrader, `upgrade.php`, runs it each time if the module is enabled, so check whether there's anything to do:

```php
<?php
    Config::fallback('announcement', '');
```

In the upgrader, `Config` isn't the class from the settings section. It has `Config::check()`, `Config::get()`, `Config::set()`, `Config::fallback()`, which sets a value only if there isn't one, and `Config::remove()`. Modules aren't loaded either, so you can't use your module's class unless you `require` its file. [Comments](https://github.com/chyrp/chyrp/blob/v2.19.0/modules/comments/upgrades.php) has a longer example.

## Other files

| File | What it's for |
| --- | --- |
| `pages/{action}.php` | A page on the site, for an action that has no `main_` method. |
| `locale/{language}.mo` | Translations. See [Making an extension translatable](translating.md). |
| `javascript.php`, `*.css`, `images/` | Your own files. Add scripts and styles to the theme with the `scripts` and `stylesheets` filters. If you print a `<link>` or `<script>` tag yourself, pass the address through `asset_url()`, so browsers load the file again when it changes. |
