# Triggers (List)

> **From the old wiki, last edited in 2012.** This page hasn't been checked against current Chyrp 2.x yet.

## Trigger List

[Triggers](triggers.md) - more specifically, in our case, the `callbacks` triggers - are the bread and butter of an extension. As such, a comprehensive reference of all possible `callbacks` is a boon for any developer.

Triggers below are listed in alphabetical order, along with the different locations where they are called, as well as their parameters and possible expected return values.

When variables are used in the callbacks, this means that textual substitution is used; please refer to the callback's individual description.

Individual trigger pages should contain the expected usage of the trigger and some examples.

| Callback | Definition | Used in |
| --- | --- | --- |
| Controller Route Method | `[{$controller}¦route]_{$method}(Controller $controller)` | [includes/class/Route.php:94](http://github.com/vito/chyrp/tree/master/includes/class/Route.php#LID94) |
| Route Action Feed | `{$route->action}_feed($context)` | [includes/controllers/Main.php:661](http://github.com/vito/chyrp/tree/master/includes/controllers/Main.php#LID661) |
| Add Group | `add_group(Group $group)` | [includes/model/Group.php:113](http://github.com/vito/chyrp/tree/master/includes/model/Group.php#LID113) |
| Add Page | `add_page(Page $page)` | [includes/model/Page.php:106](http://github.com/vito/chyrp/tree/master/includes/model/Page.php#LID106) |
| Add Post | `add_post(Post $post, $options)` | [includes/model/Post.php:257](http://github.com/vito/chyrp/tree/master/includes/model/Post.php#LID257) |
| Add User | `add_user(User $user)` | [includes/model/User.php:92](http://github.com/vito/chyrp/tree/master/includes/model/User.php#LID92) |
| Admin Head | `admin_head()` | [admin/layout/layout.twig:11](http://github.com/vito/chyrp/tree/master/admin/layout/layout.twig#LID11) |
| Admin Javascript | `admin_javascript()` | [includes/admin.js.php:737](http://github.com/vito/chyrp/tree/master/includes/admin.js.php#LID737) |
| After Page Fields | `after_page_fields()` | [admin/layout/partials/page_fields.twig:10](http://github.com/vito/chyrp/tree/master/admin/layout/partials/page_fields.twig#LID10) |
| After Post Fields | `after_post_fields(feather)` | [admin/layout/partials/post_fields.twig:32](http://github.com/vito/chyrp/tree/master/admin/layout/partials/post_fields.twig#LID32), [admin/layout/pages/bookmarklet.twig:211](http://github.com/vito/chyrp/tree/master/admin/layout/pages/bookmarklet.twig#LID211) |
| Ajax | `ajax()` | [includes/ajax.php:204](http://github.com/vito/chyrp/tree/master/includes/ajax.php#LID204) |
| Ajax Post Edit Form Javascript | `ajax_post_edit_form_javascript()` | [includes/javascript.php:44](http://github.com/vito/chyrp/tree/master/includes/javascript.php#LID44) |
| Authenticate | `authenticate()` | [includes/controller/Main.php:504](http://github.com/vito/chyrp/tree/master/includes/controller/Main.php#LID504) |
| Before Bookmarklet Fields | `before_bookmarklet_fields(feather)` | [admin/layout/pages/bookmarklet.twig:184](http://github.com/vito/chyrp/tree/master/admin/layout/pages/bookmarklet.twig#LID184) |
| Before Page Fields | `before_page_fields()` | [admin/layout/partials/page_fields.twig:1](http://github.com/vito/chyrp/tree/master/admin/layout/partials/page_fields.twig#LID1) |
| Before Post Fields | `before_post_fields(feather)` | [admin/layout/partials/post_fields.twig:1](http://github.com/vito/chyrp/tree/master/admin/layout/partials/post_fields.twig#LID1) |
| Can Not View Site | `can_not_view_site()` | [index.php:17](http://github.com/vito/chyrp/tree/master/index.php#LID17), [includes/ajax.php:14](http://github.com/vito/chyrp/tree/master/includes/ajax.php#LID14), [admin/index.php:15](http://github.com/vito/chyrp/tree/master/admin/index.php#LID15) |
| Change Setting | `change_setting($setting, $value, $overwrite)` | [includes/class/Config.php:62](http://github.com/vito/chyrp/tree/master/includes/class/Config.php#LID62) |
| Delete User Form | `delete_user_form()` | [admin/layout/pages/delete_user.twig:76](http://github.com/vito/chyrp/tree/master/admin/layout/pages/delete_user.twig#LID76) |
| Edit Page Options | `edit_page_options(page)` | [admin/layout/partials/page_fields.twig:45](http://github.com/vito/chyrp/tree/master/admin/layout/partials/page_fields.twig#LID45) |
| Edit User Fields | `edit_user_fields(user)` | [admin/layout/pages/edit_user.twig:45](http://github.com/vito/chyrp/tree/master/admin/layout/pages/edit_user.twig#LID45) |
| End | `end(Route $route)` | [index.php:70](http://github.com/vito/chyrp/tree/master/index.php#LID70), [admin/index.php:25](http://github.com/vito/chyrp/tree/master/admin/index.php#LID25) |
| Export Choose | `export_choose()` | [admin/layout/pages/export.twig:54](http://github.com/vito/chyrp/tree/master/admin/layout/pages/export.twig#LID54) |
| Feed Item | `feed_item(Post $post)` | [includes/feed.php:53](http://github.com/vito/chyrp/tree/master/includes/feed.php#LID53) |
| Help Item | `array($title, $body) help_{$_GET['id']}()` | [includes/controllers/Admin.php:2040](http://github.com/vito/chyrp/tree/master/includes/controllers/Admin.php#LID2040) |
| Import Choose | `import_choose()` | [admin/layout/pages/import.twig:37](http://github.com/vito/chyrp/tree/master/admin/layout/pages/import.twig#LID37), [admin/layout/pages/import.twig:176](http://github.com/vito/chyrp/tree/master/admin/layout/pages/import.twig#LID176) |
| Import Chyrp Group | `import_chyrp_group(Group $group)` | [includes/controller/Admin.php:1086](http://github.com/vito/chyrp/tree/master/includes/controller/Admin.php#LID1086) |
| Import Chyrp Page | `import_chyrp_page($entry, $page)` | [includes/controller/Admin.php:1162](http://github.com/vito/chyrp/tree/master/includes/controller/Admin.php#LID1162) |
| Import Chyrp Post | `import_chyrp_post($entry, $post)` | [includes/controller/Admin.php:1140](http://github.com/vito/chyrp/tree/master/includes/controller/Admin.php#LID1140) |
| Import Chyrp User | `import_chyrp_user($user)` | [includes/controller/Admin.php:1110](http://github.com/vito/chyrp/tree/master/includes/controller/Admin.php#LID1110) |
| Import Movabletype Page | `import_movabletype_page($page, $new_page, $link)` | [includes/controller/Admin.php:1541](http://github.com/vito/chyrp/tree/master/includes/controller/Admin.php#LID1541) |
| Import Movabletype Post | `import_movabletype_post($post, $new_post, $link)` | [includes/controller/Admin.php:1538](http://github.com/vito/chyrp/tree/master/includes/controller/Admin.php#LID1538) |
| Import Textpattern Post | `import_textpattern_post($post, $new_post)` | [includes/controller/Admin.php:1463](http://github.com/vito/chyrp/tree/master/includes/controller/Admin.php#LID1463) |
| Import Tumble | `import_tumble($post, $new_post)` | [includes/controller/Admin.php:1394](http://github.com/vito/chyrp/tree/master/includes/controller/Admin.php#LID1394) |
| Import Wordpress Page | `import_wordpress_page($item, $page)` | [includes/controller/Admin.php:1264](http://github.com/vito/chyrp/tree/master/includes/controller/Admin.php#LID1264) |
| Import Wordpress Post | `import_wordpress_post($item, $post)` | [includes/controller/Admin.php:1252](http://github.com/vito/chyrp/tree/master/includes/controller/Admin.php#LID1252) |
| Javascript | `javascript()` | [includes/javascript.php:142](http://github.com/vito/chyrp/tree/master/includes/javascript.php#LID142) |
| Manage Pages Column | `manage_pages_column(page)` | [admin/layout/pages/manage_pages.twig:40](http://github.com/vito/chyrp/tree/master/admin/layout/pages/manage_pages.twig#LID40) |
| Manage Pages Column Header | `manage_pages_column_header()` | [admin/layout/pages/manage_pages.twig:29](http://github.com/vito/chyrp/tree/master/admin/layout/pages/manage_pages.twig#LID29) |
| Manage Posts Column | `manage_posts_column(post)` | [admin/layout/pages/manage_posts.twig:51](http://github.com/vito/chyrp/tree/master/admin/layout/pages/manage_posts.twig#LID51) |
| Manage Posts Column Header | `manage_posts_column_header()` | [admin/layout/pages/manage_posts.twig:40](http://github.com/vito/chyrp/tree/master/admin/layout/pages/manage_posts.twig#LID40) |
| Manage Users Column | `manage_users_column(user)` | [admin/layout/pages/manage_users.twig:51](http://github.com/vito/chyrp/tree/master/admin/layout/pages/manage_users.twig#LID51) |
| Manage Users Column Header | `manage_users_column_header()` | [admin/layout/pages/manage_users.twig:34](http://github.com/vito/chyrp/tree/master/admin/layout/pages/manage_users.twig#LID34) |
| New Page Options | `new_page_options()` | [admin/layout/partials/page_fields.twig:43](http://github.com/vito/chyrp/tree/master/admin/layout/partials/page_fields.twig#LID43) |
| New User Fields | `new_user_fields()` | [admin/layout/pages/new_user.twig:45](http://github.com/vito/chyrp/tree/master/admin/layout/pages/new_user.twig#LID45) |
| Not Found | `not_found()` | [includes/helpers.php:1138](http://github.com/vito/chyrp/tree/master/includes/helpers.php#LID1138), [includes/ajax.php:27](http://github.com/vito/chyrp/tree/master/includes/ajax.php#LID27), [includes/ajax.php:52](http://github.com/vito/chyrp/tree/master/includes/ajax.php#LID52), [includes/ajax.php:73](http://github.com/vito/chyrp/tree/master/includes/ajax.php#LID73) |
| Pingback | `pingback($post, $linked_to, $linked_from, $title, $excerpt)` | [includes/xmlrpc.php:118](http://github.com/vito/chyrp/tree/master/includes/xmlrpc.php#LID118) |
| Post View Url Settings | `post_view_url_settings()` | [admin/layout/pages/route_settings.twig:40](http://github.com/vito/chyrp/tree/master/admin/layout/pages/route_settings.twig#LID40) |
| Route Init | `route_init(Route $route)` | [includes/class/Route.php:76](http://github.com/vito/chyrp/tree/master/includes/class/Route.php#LID76) |
| Runtime | `runtime()` | [includes/common.php:288](http://github.com/vito/chyrp/tree/master/includes/common.php#LID288) |
| Trackback Receive | `trackback_receive($url, $title, $excerpt, $blog_name)` | [includes/trackback.php:26](http://github.com/vito/chyrp/tree/master/includes/trackback.php#LID26) |
| Update Group | `update_group(Group $updated, Group $old)` | [includes/model/Group.php:159](http://github.com/vito/chyrp/tree/master/includes/model/Group.php#LID159) |
| Update Page | `update_page(Page $updated, Page $old)` | [includes/model/Page.php:168](http://github.com/vito/chyrp/tree/master/includes/model/Page.php#LID168) |
| Update Post | `update_post(Post $updated, Post $old)` | [includes/model/Post.php:333](http://github.com/vito/chyrp/tree/master/includes/model/Post.php#LID333) |
| Update User | `update_user(User $updated, User $old)` | [includes/model/User.php:142](http://github.com/vito/chyrp/tree/master/includes/model/User.php#LID142) |
