# Chyrp documentation

Documentation for Chyrp 2.x.

These pages come from the old Chyrp wiki and are being rewritten. A page with a notice at the top hasn't been checked against current Chyrp 2.x yet.

* [Terminology](terminology.md)
* [Web servers](server-software.md)
* [Using an alternate URL](alternate-url.md)
* [How to Upgrade Chyrp](upgrading.md)

## Extending Chyrp

* [Triggers](extending/triggers.md)
    * [Trigger List](extending/trigger-list.md)
    * [Filter List](extending/filter-list.md)
* [Making Your Extension Translateable](extending/translating.md)
* [Anatomy of info.yaml Files](extending/info-yaml.md)
* [Routes](routes.md)

### Twig

Twig is the Chyrp templating engine, and [Themes](themes/themes.md) are written in Twig.

* [Twig Reference](themes/twig-reference.md)
* [Common theme elements](themes/common-elements.md)
* [Building default.twig](themes/default-twig.md)

### Themes

Themes control the way a Chyrp installation looks and behaves.

* [Themes](themes/themes.md)
    * [Anatomy of a Theme](themes/theme-anatomy.md)
    * [Triggers](extending/triggers.md)

### Feathers

Feathers define the creation and display logic for specific types of content (for example, you might have specialized feathers for text posts, image posts, video posts, quotes, and so on).

* [Feathers](extending/feathers.md)
    * [Anatomy of a Feather](extending/feather-anatomy.md)

### Modules

Modules add new functionality to Chyrp.

* [Modules](extending/modules.md)
    * [Module Guidelines](extending/module-guidelines.md)
    * [Anatomy of a Module](extending/module-anatomy.md)
