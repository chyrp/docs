---
title: nginx
description: Run Chyrp on nginx with clean URLs.
---

# nginx

> **From the old wiki, last edited in 2012.** This page hasn't been checked against current Chyrp 2.x yet.
> Use the server settings under [Requirements](https://github.com/chyrp/chyrp#requirements) in the Chyrp README instead. They also stop uploaded files from running as scripts, which the examples below don't.

Chyrp works almost perfectly on any server as long as it can execute .PHP files. The only catch is `.htaccess`/`mod_rewrite` support provided by Apache, but the extend of Chyrp's requirement of that ends with redirecting requests that do not point to a file to Chyrp's `index.php`. Below are the respective configurations for other servers on how to accomplish this (if you have another, please add it!).

## Nginx

Nginx supports URL rewrites, using either `try_files` or the `if` directive.  The Nginx author says it is best to avoid the `if` directive, if at all possible.  These two examples should be functionally equivalent, the first one using `try_files` is preferred.

### Enable clean URL rewrites, preferred method with `try_files`

```nginx
server {

        # snipped        

        location / {
                index   index.php;
                try_files $uri $uri/ /index.php;
        }

        # prevent twig files from being downloaded directly
        location ~ .*\.twig$ {
                deny all;
        }


        location ~.*\.php$ {
                # snipped - don't put the rewrite rule here!
        }
}
```

### Enable clean URL rewrites, with the `if` directive

```nginx
server {

        # snipped        

        if (!-e $request_filename) {
                rewrite ^/.*$ /index.php last;
        }

        # prevent twig files from being downloaded directly
        location ~ .*\.twig$ {
                deny all;
        }


        location ~.*\.php$ {
                # snipped - don't put the rewrite rule here!
        }
}
```

## Lighttpd

The easiest way is to use `mod_magnet`, which makes it possible to use a Lua script to rewrite URLs. This is necessary since the regular `mod_rewrite` is not handle to check whether a file exists or not.

This little tutorial is based on the [Drupal example](http://redmine.lighttpd.net/projects/1/wiki/AbsoLUAtion) on the Lighttpd wiki.

So, first enable `mod_magnet`. Then create the following LUA file (named `chyrp.lua` for example):

```lua
-- little helper function
function file_exists(path)
  local attr = lighty.stat(path)
  if (attr) then
      return true
  else
      return false
  end
end
function removePrefix(str, prefix)
  return str:sub(1,#prefix+1) == prefix.."/" and str:sub(#prefix+2)
end

-- prefix without the trailing slash -- **change it as needed!**
local prefix = '/'

-- the magic ;)
if (not file_exists(lighty.env["physical.path"])) then
    -- file still missing. pass it to the fastcgi backend
    request_uri = removePrefix(lighty.env["uri.path"], prefix)
    if request_uri then
      lighty.env["uri.path"]          = prefix .. "/index.php" 
      local uriquery = lighty.env["uri.query"] or "" 
      lighty.env["uri.query"] = uriquery .. (uriquery ~= "" and "&" or "") .. "q=" .. request_uri
      lighty.env["physical.rel-path"] = lighty.env["uri.path"]
      lighty.env["request.orig-uri"]  = lighty.env["request.uri"]
      lighty.env["physical.path"]     = lighty.env["physical.doc-root"] .. lighty.env["physical.rel-path"]
    end
end
-- fallthrough will put it back into the lighty request loop
-- that means we get the 304 handling for free. ;)
```

And then add to your config file:

```text
$HTTP["host"] == "my-awesome-site.com" {
        index-file.names = ( "index.php" )
        url.access-deny = ( ".twig" )
        magnet.attract-physical-path-to = ( "/etc/lighttpd/chyrp.lua" )
}
```

Restart Lighttpd and enjoy.

Note: Apparently there's a bug with lighttpd in loading CSS and Images, you might want to read this: <http://redmine.lighttpd.net/boards/2/topics/1484>

And here's how **drahnr** got his Chyrp site hosted on lighttpd, managed to get it working.

```text
fixed it
mimetype.assign = (".html" => "text/html",
                   ".txt" => "text/plain",
                   ".jpg" => "image/jpeg",
                   ".png" => "image/png",
                   ".css" => "text/css")
the line with text/css was missing
this was the sole reason for the css vendetta
this is the fault of the default config shipping lighty
(usually this is not required, dunno why lighty got this wrong this time)
```
