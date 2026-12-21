---
title: Making an extension translatable
description: 'Make a Chyrp module, feather or theme translatable with gettext: mark the text, build the .pot file and make a .mo translation.'
checked: 2.17.0
---

# Making an extension translatable

Chyrp uses [gettext](https://www.gnu.org/software/gettext/) for translations. You write the text in English and wrap it in a function. Translators get a list of those texts, the `.pot` file, and make a `.mo` file for their language.

## Marking text

Every module and feather has its own list of translations, called a domain. Its name is the folder name. Pass it as the last argument, or Chyrp looks the text up in its own translations.

In PHP, for a module in `modules/reading_list/`:

```php
echo __('Books', 'reading_list');
echo _f('Added by %s', array($name), 'reading_list');
echo sprintf(_p('%d book', '%d books', $count, 'reading_list'), $count);
```

- `__()` translates a text.
- `_f()` translates it and fills in the values from the array, like `sprintf()`.
- `_p()` picks the singular or the plural for the number. It doesn't fill in the number, so pass the result to `sprintf()`.

In Twig:

```twig
${ "Books" | translate("reading_list") }
${ "Added by %s" | translate("reading_list") | format(name) }
${ "%d book" | translate_plural("%d books", count, "reading_list") | format(count) }
```

For text that Chyrp itself already has, such as "Update" or "Access Denied", leave the domain out in PHP and in admin templates, and Chyrp's own translation is used.

`name`, `description`, `notifications` and `confirm` in `info.yaml` are translated without a function.

The names of permissions, as in `Group::add_permission('manage_books', 'Manage Books')`, are collected into the `.pot` file as well. The pages for adding and editing groups look them up in Chyrp's own translations, though, not in your module's.

Translations don't escape anything. Escape the values you fill in, as everywhere else: `_f('Added by %s', array(fix($name, true)), 'reading_list')`.

### Themes

In a theme's templates, leave the domain out: `${ "Archives" | translate }`. In its PHP files, use the domain `theme`: `__('Archives', 'theme')`.

## Making the .pot file

Chyrp has a tool that collects the texts, `tools/gettext.php`. It isn't in the release download, only in [Chyrp's GitHub repository](https://github.com/chyrp/chyrp). Clone that, put your extension in its folder there, and run this in Chyrp's main folder:

```sh
mkdir -p modules/reading_list/locale
php tools/gettext.php ./modules/reading_list/ --domain=reading_list --project="Reading List 1.0.0" --maintainer="Your Name <you@example.com>" > modules/reading_list/locale/en_US.pot
```

Run it again whenever the texts change.

| Option | What it does |
| --- | --- |
| `--domain=NAME` | The domain to collect: the folder name of a module or feather, or `theme`. |
| `--project=NAME` | The project's name for the top of the file. Chyrp and its version if you leave it out. |
| `--maintainer=TEXT` | Who looks after the file, as `Name <email>`. |
| `--exclude=a,b` | Files and folders to skip, directly inside the folder. |
| `--keys=a,b` | The keys to collect from `info.yaml`. |
| `--msgstr=TEXT` | Fills in every translation with this text. A `.mo` file made from that shows you which texts you forgot to mark. |

`composer run gettext` updates the `.pot` files of Chyrp and of every extension in the folder that has a `locale/` folder.

The tool reads one line at a time and doesn't run any code, so:

- Keep each call on one line, up to and including the domain.
- Write the text and the domain as plain strings. It can't see what's in a variable.

## Making a translation

A translator opens the `.pot` file in an editor such as [Poedit](https://poedit.net/) and saves the translation as a `.po` and a `.mo` file. Chyrp reads the `.mo` file.

Name it after the language code, such as `de_DE.mo`, and put it in the extension's `locale/` folder:

```text
modules/reading_list/locale/de_DE.mo
feathers/review/locale/de_DE.mo
themes/your_theme/locale/de_DE.mo
```

The name has to be exactly the same as that of Chyrp's own translation in `includes/locale/`. **Language** under **Settings → General** lists the files there, so an extension's translation is only used if Chyrp has one for the same language. The download comes without any translations; texts without one are shown in English.
