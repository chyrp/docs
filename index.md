---
title: Chyrp documentation
description: Install, write, manage and extend a Chyrp 2.x site.
---

# Chyrp documentation

Documentation for Chyrp 2.x.

These pages come from the old Chyrp wiki and are being rewritten. A page with a notice at the top hasn't been checked against current Chyrp 2.x yet.

* [Terminology](start/terminology.md)
* [Web servers](hosting/nginx.md)
* [Using an alternate URL](hosting/subfolder.md)
* [How to Upgrade Chyrp](upkeep/upgrade.md)

## Extending Chyrp

* [Triggers](develop/triggers.md)
    * [Trigger List](reference/trigger-list.md)
    * [Filter List](reference/filter-list.md)
* [Making an Extension Translatable](develop/translating.md)
* [Anatomy of info.yaml Files](develop/info-yaml.md)
* [Routes](develop/routes.md)

### Twig

Twig is the Chyrp templating engine, and [Themes](themes/make-a-theme.md) are written in Twig.

* [Twig Reference](themes/twig-in-chyrp.md)
* [Common theme elements](themes/common-elements.md)
* [Building default.twig](themes/layouts-and-templates.md)

### Themes

Themes control the way a Chyrp installation looks and behaves.

* [Themes](themes/make-a-theme.md)
    * [Anatomy of a Theme](themes/theme-anatomy.md)
    * [Triggers](develop/triggers.md)

### Feathers

Feathers define the creation and display logic for specific types of content (for example, you might have specialized feathers for text posts, image posts, video posts, quotes, and so on).

* [Feathers](develop/feathers.md)
    * [Anatomy of a Feather](develop/feather-anatomy.md)

### Modules

Modules add new functionality to Chyrp.

* [Modules](develop/modules.md)
    * [Module Guidelines](develop/module-guidelines.md)
    * [Anatomy of a Module](develop/module-anatomy.md)
