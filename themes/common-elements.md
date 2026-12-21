---
title: Common theme elements
description: 'The Twig most themes use: inheritance, includes, blocks, site details, posts, tags and users.'
---

# Common theme elements

> **From the old wiki, last edited in 2012.** This page hasn't been checked against current Chyrp 2.x yet.

## Inheritance

`{% extends "layouts/default.twig" %}`  
Extends and inherits stuff from parent file

## Includes

`{% include "content/sidebar.twig" %}`  
Include a Twig into your theme

```twig
{% if route.action == "index" %}
    {% include "content/home-sidebar.twig" %}
    {% else %}
    {% include "content/other-sidebar.twig" %}
{% endif %}
```

Include a Twig that only displays on the Index or Home page.

## Blocks

`{% block content %}...{% endblock %}`  
Display the content of the post or page

## Displaying Site Info

`$site.name`  
Display the name of the Site

`$site.description`  
Display the description of the Site

`$site.url`  
Display the URL of the Site

`$site.chyrp_url`  
Display the installation specific URL

`$site.email`  
Display the email of the Site

## Displaying Content

`$post.title`  
Display the title of the Text post

`$post.name`  
Display the name of a Link post

`$post.id`  
Display the unique ID of the post

`$post.url`  
Display the URL to the post

`$post.admin_url`  
Display the URL for links in admin themes, since Chyrp 2.15.0. It's the same as `$post.url`, except for posts that the visitor can only open in the admin: it leads to the page for editing or deleting those

`$post.body`  
Display the body of the Text feather

`${ post.body | read_more }`  
Display the body of the Text feather separated at the `<!--more-->` break point

`$post.description`  
Display the description of the Link or Audio feathers

`${ post.description | read_more }`  
Display the description of the Link or Audio feathers separated at the `<!--more-->` break point

`$post.caption`  
Display the description of the Video or Photo feathers

`${ post.caption | read_more }`  
Display the description of the Video or Photo feathers separated at the `<!--more-->` break point

`$post.status`  
Display the post status

`$page.clean`  
Display the title of the page in a dirified format

`$posts.prev_link`  
Display a link to the previous paginated page

`$posts.next_link`  
Display a link to the next paginated page

`$post.audio_player`  
Display the audio player for Audio feather

`$post.dialogue`  
Display the dialogue from the Chat feather

## Tags

`$tag.name`  
Display the tag name

`$tag.popularity`  
Display the number of posts with the assigned tag

`${ post.tags | join(" ") }`  
Display a list of tags separated by spaces

## Users & Registration

`{% if visitor.logged_in %}...{% endif %}`  
Display the following if the user is logged in

`$post.user.login`  
Display the post author username

`$post.user.group.name`  
Display the post author's group

## Themes

`$theme.name`  
Display the name of the current active theme

`$theme.author.name`  
Display the name of the current theme's author

`$theme.author.url`  
Display the URL of the current theme's author site

## Defining IDs & Class Names

[misterbrandt said:](http://chyrp.net/community/comments.php?DiscussionID=905&page=1#Comment_5522) In order to display certain tags as legal id's or class names you will need to sanitize them using the following format:  
`${ post.user.login | escape | replace("foo", "bar") }`

## Custom Tag Page Content

[To call custom content on a tag page:](http://chyrp.net/community/comments.php?DiscussionID=795&page=1#Item_5)

1. In the includes/config.yaml.php, under routes, add a value after the desired tag e.g. `freelance: tag;name=freelance;foo=true`
1. In theme/pages/tag.twig add `{% if GET.foo %}<p>Custom content goes here</p>{% endif %}`
