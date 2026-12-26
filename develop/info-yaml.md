---
title: Anatomy of info.yaml
description: Every key of the info.yaml file for Chyrp modules, feathers and themes, from name and version to depends and conflicts.
checked: 2.19.0
---

# Anatomy of info.yaml

Every module, feather and theme has an `info.yaml` in its folder. Chyrp shows it on the Extend pages and uses some of it when the extension is enabled.

```yaml
name: Reading List
url: https://example.com/reading-list/
version: 1.0.0
description: Keeps a list of books and shows it at <code>/books/</code>.
author:
  name: Your Name
  url: https://example.com/
help: reading_list
depends:
  - tags
conflicts:
  - other_list
uploader: true
notifications:
  - Choose which groups can manage books under Manage, Groups.
confirm: Do you want to delete all the books?
```

## Keys for all extensions

| Key | What it's for |
| --- | --- |
| `name` | The extension's name. |
| `url` | The extension's website. Its name links there. |
| `version` | The version. |
| `author` | Who made it, with a `name` and a `url`. |
| `description` | What it does, in a sentence or two. HTML works. For modules and feathers, tags inside `<code>` and `<pre>` are shown as text. Not shown for themes. |
| `notifications` | A list of messages to show when the extension is enabled, or when the theme is chosen. Always write it as a list, even with one message. |

## Keys for modules and feathers

| Key | What it's for |
| --- | --- |
| `confirm` | A question about deleting the extension's data, asked when someone disables it. The answer is passed to `__uninstall()`. Without it, disabling never offers to delete data. See [Enabling and disabling](module-anatomy.md#enabling-and-disabling). |
| `help` | Adds a help icon on the Extend page. The value is an ID: `help: reading_list` runs the trigger `help_reading_list`, which returns the title and text to show. Triggers only reach enabled extensions, so the help is empty until then. See [Help](feather-anatomy.md#help). |
| `uploader` | `true` if the extension stores uploads. When it's enabled, Chyrp checks that the uploads folder exists and can be written to, and shows a message if not. |

## Keys for modules

| Key | What it's for |
| --- | --- |
| `conflicts` | A list of modules that this one doesn't work with, by folder name. The Modules page joins them with a red line. It doesn't stop anyone from enabling both. |
| `depends` | A list of modules that this one needs, by folder name. The Modules page lists the missing ones and doesn't let people enable the module until they are enabled. |

`depends` is only checked on that page. Someone can disable the other module later, so also check in your code before you use it:

```php
if (module_enabled('tags'))
    $tags = $post->tags;
```

## Keys for feathers

| Key | What it's for |
| --- | --- |
| `disable_ajax_edit` | `true` makes the edit links of the feather's posts open the Edit page instead of a form on the site. Use it if your feather needs something that the form on the site doesn't support. |

## Keys for themes

| Key | What it's for |
| --- | --- |
| `type` | The content type of the theme's pages. `text/html` if you leave it out. |

Themes can have keys of their own. Their templates read them from `theme`: `color: green` becomes `$theme.color`. The one exception is `url`: in templates, `$theme.url` is the address of the theme's folder.

A theme's picture isn't in `info.yaml`. It's the file `screenshot.png` in the theme's folder. Themes for the admin area, in `admin/themes/`, use the same keys, apart from `type`.

## Keys in your code

In a module or feather, every key is a property of the object, including keys you make up: `$this->version`, `$this->author['name']`. They're there in `__init()` and in triggers, but not in `__construct()`. Text is already translated.

## Writing YAML

- Indent with spaces, not tabs.
- Put a value in quotes if it contains a colon followed by a space: `description: 'Two lists: books and films.'`. Inside single quotes, write an apostrophe twice. Without the quotes, YAML doesn't read the value as text, and the Extend pages leave out a `name`, `version`, `url`, `description` or `help` that isn't text. A module or feather without a name is listed under its folder's name.
- Put versions with two numbers in quotes. Without them, `version: 2.0` is read as a number and shown as 2. `2.0.1` is fine as it is.
- `true`, `false`, `yes` and `no` without quotes are read as true and false.

[yaml.org](https://yaml.org/) describes the whole format. Chyrp uses an older version of it, so keep to simple keys, lists and text.

The text in `name`, `description`, `notifications` and `confirm` can be [translated](translating.md).
