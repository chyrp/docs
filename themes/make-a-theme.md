---
title: Make a theme
description: 'How a theme is built: its folders, its Twig templates and what it can call.'
---

# Make a theme

> **From the old wiki, last edited in 2012.** This page hasn't been checked against current Chyrp 2.x yet.

Themes change the visual appearance of your Chyrp installation. They use the very powerful Twig templating engine, custom-built for Chyrp.

Themes can not act like Modules or Feathers by responding to Triggers, and can not execute any PHP code. They can, however, call functions from within the Twig engine.

## Theme structure

The common structure of a theme is:

* _stardust_ [the main theme folder]
    * content [folder]
        * _comment.twig_ [template for comments]
        * _post.twig_ [template for post loop]
        * _sidebar.twig_ [template for the sidebar]
    * feathers [folder]
        * _text.twig_ [template for all posts written as text, when you install new feathers their twigs will show up here]
    * forms [folder]
        * comment [folder]
            * _new.twig_ [template for writing a new comment]
        * post [folder]
            * _edit.twig_ [template for editing a post ]
        * user [folder]
            * _controls.twig_ [template for the 'profile'-page, where users can edit there info ]
            * _login.twig_ [template for the login page ]
            * _lost_password.twig_  [template for the lost password page ]
            * _register.twig_  [template for the register page ]
    * images [folder]
    * javascripts [folder]
        * _theme.js.php_
    * layouts [folder]
        * _default.twig_  [template for the index page ]
    * locale [folder]
        * _en_US.po_ [language files (English in this case) ]
    * pages [folder]
        * _404.twig_ [template for 404 page ]
        * _archive.twig_ [template for archive page ]
        * _drafts.twig_ [template for drafts page ]
        * _feather.twig_
        * _index.twig_
        * _page.twig_ [template for a page ]
        * _search.twig_ [template for search page ]
        * __view.twig_
    * stylesheets [folder]
        * _print.css_ [stylesheet used for printing ]
        * _screen.css_ [stylesheet used for screen display ]
    * _info.yaml_  [some info about the theme for use on backend > extend > themes ]
    * _screenshot.png_ [a screenshot for use on backend > extend > themes ]

## See Also

[Twig Reference](twig-in-chyrp.md)
