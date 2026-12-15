h2. Filters

@Filters@ are a particularly useful form of [[Triggers]]; they're used mostly to modify - or filter - a given object (i.e.: the current post object).

Here's what I hope is a comprehensive list of filters with their locations, targets and definitions.

table{overflow:scroll;width:100%}.
|_.Filter|_.Definition|_.Used in|_.Targets|
|[[Filter:Admin Determine Action]]|@admin_determine_action()@|"Admin.php:90":http://github.com/vito/chyrp/tree/master/includes/controller/Admin.php#LID90|@$route->action@|
|[[Filter:Admin Subnav]]|@admin_subnav()@|"Admin.php:2164":http://github.com/vito/chyrp/tree/master/includes/controller/Admin.php#LID2164|@$subnav@|
|[[Filter:Bookmarklet Submit Options]]|@bookmarklet_submit_options()@|"Post.php:210":http://github.com/vito/chyrp/tree/master/includes/model/Post.php#LID210|@$options@|
|[[Filter:Bookmarklet Submit Values]]|@bookmarklet_submit_values()@|"Post.php:209":http://github.com/vito/chyrp/tree/master/includes/model/Post.php#LID209|@$values@|
|[[Filter:Excerpt]]|@excerpt(Post $post)@|"Post.php:559":http://github.com/vito/chyrp/tree/master/includes/model/Post.php#LID559|@$excerpt@|
|[[Filter:Export]]|@export()@|"Admin.php:1015":http://github.com/vito/chyrp/tree/master/includes/controller/Admin.php#LID1015|@$exports@|
|[[Filter:Extend Nav]]|@extend_nav()@|"Admin.php:2153":http://github.com/vito/chyrp/tree/master/includes/controller/Admin.php#LID2153|@$subnav["extend"]@|
|[[Filter:Feed Content]]|@feed_content(Post $post)@|"Post.php:576":http://github.com/vito/chyrp/tree/master/includes/model/Post.php#LID576|@$feed_content@|
|[[Filter:Feed Url]]|@feed_url(Post $post)@|"feed.php:33":http://github.com/vito/chyrp/tree/master/includes/feed.php#LID33|@$url@|
|[[Filter:Filter Post]]|@filter_post()@|"Post.php:636":http://github.com/vito/chyrp/tree/master/includes/model/Post.php#LID636|@Post $this@|
|[[Filter:Flash Message]]|@flash_message($redirect_to)@|"Flash.php:63":http://github.com/vito/chyrp/tree/master/includes/class/Flash.php#LID63|@$message@|
|[[Filter:Flash Notice Message]]|@flash_notice_message($redirect_to)@|"Flash.php:80":http://github.com/vito/chyrp/tree/master/includes/class/Flash.php#LID80|@$message@|
|[[Filter:Flash Warning Message]]|@flash_warning_message($redirect_to)@|"Flash.php:100":http://github.com/vito/chyrp/tree/master/includes/class/Flash.php#LID100|@$message@|
|[[Filter:Group]]|@group()@|"Group.php:30":http://github.com/vito/chyrp/tree/master/includes/model/Group.php#LID30|@Group $this@|
|[[Filter:Keyword Search]]|@keyword_search($query, $plain)@|"helpers.php:1381":http://github.com/vito/chyrp/tree/master/includes/helpers.php#LID1381|@$keywords@|
|[[Filter:Link Regexp]]|@link_regexp()@|"helpers.php:623":http://github.com/vito/chyrp/tree/master/includes/helpers.php#LID623|@$regexp@|
|[[Filter:Manage Nav]]|@manage_nav()@|"Admin.php:2116":http://github.com/vito/chyrp/tree/master/includes/controller/Admin.php#LID2116|@$subnav["manage"]@|
|[[Filter:Nav Selected]]|@nav_selected()@|"Admin.php:2266":http://github.com/vito/chyrp/tree/master/includes/controller/Admin.php#LID2266|@$this->context["selected"]@|
|[[Filter:Page]]|@page()@|"Page.php:40":http://github.com/vito/chyrp/tree/master/includes/model/Page.php#LID40|@Page $this@|
|[[Filter:Page Export Url]]|@page_export_url(Page $page)@|"Admin.php:955":http://github.com/vito/chyrp/tree/master/includes/controller/Admin.php#LID955|@$url@|
|[[Filter:Pages Export]]|@pages_export(Page $page)@|"Admin.php:970":http://github.com/vito/chyrp/tree/master/includes/controller/Admin.php#LID970|@$pages_atom@|
|[[Filter:Parse Urls]]|@parse_urls()@|"Route.php:144":http://github.com/vito/chyrp/tree/master/includes/class/Route.php#LID144|@$urls@|
|[[Filter:Post]]|@post()@|"Post.php:93":http://github.com/vito/chyrp/tree/master/includes/model/Post.php#LID93|@Post $this@|
|[[Filter:Post Export Url]]|@post_export_url(Post $post)@|"Admin.php:893":http://github.com/vito/chyrp/tree/master/includes/controller/Admin.php#LID893|@$url@|
|[[Filter:Post Url Token]]|@post_url_token()@|"Post.php:692":http://github.com/vito/chyrp/tree/master/includes/model/Post.php#LID692|@$tokens@|
|[[Filter:Posts Export]]|@posts_export(Post $post)@|"Admin.php:912":http://github.com/vito/chyrp/tree/master/includes/controller/Admin.php#LID912|@$posts_atom@|
|[[Filter:Scripts]]|@scripts()@|"Theme.php:241":http://github.com/vito/chyrp/tree/master/includes/class/Theme.php#LID241|@$javascripts@|
|[[Filter:Send Mail]]|@send_mail()@|"helpers.php:1577":http://github.com/vito/chyrp/tree/master/includes/helpers.php#LID1577|@$function@|
|[[Filter:Settings Nav]]|@settings_nav()@|"Admin.php:2143":http://github.com/vito/chyrp/tree/master/includes/controller/Admin.php#LID2143|@$subnav["settings"]@|
|[[Filter:Stylesheets]]|@stylesheets()@|"Theme.php:179":http://github.com/vito/chyrp/tree/master/includes/class/Theme.php#LID179|@$stylesheets@|
|[[Filter:Title]]|@title(Post $post)@|"Post.php:542":http://github.com/vito/chyrp/tree/master/includes/model/Post.php#LID542|@$title@|
|[[Filter:Title From Excerpt]]|@title_from_excerpt()@|"Post.php:517":http://github.com/vito/chyrp/tree/master/includes/model/Post.php#LID517|@$excerpt@|
|[[Filter:Url Code]]|@url_code()@|"Main.php:222":http://github.com/vito/chyrp/tree/master/includes/controller/Main.php#LID222|@Post::$url_attrs@|
|[[Filter:Url Vals]]|@url_vals(Post $this)@|"Post.php:497":http://github.com/vito/chyrp/tree/master/includes/model/Post.php#LID497|@$vals@|
|[[Filter:User]]|@user()@|"User.php:24":http://github.com/vito/chyrp/tree/master/includes/model/User.php#LID24|@User $this@|
|[[Filter:Visitor]]|@visitor()@|"common.php:285":http://github.com/vito/chyrp/tree/master/includes/common.php#LID285|@$visitor@|
|[[Filter:Xmlrpc Methods]]|@xmlrpc_methods()@|"xmlrpc.php:43":http://github.com/vito/chyrp/tree/master/includes/xmlrpc.php#LID43|@$methods@|
