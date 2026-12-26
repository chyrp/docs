---
title: Run Chyrp with Docker
description: Run Chyrp from its official Docker image with MySQL, MariaDB, PostgreSQL or SQLite, install it from CHYRP_ variables, and upgrade it.
since: 2.23
checked: 2.23.0
---

# Run Chyrp with Docker

Chyrp has an official Docker image: `chyrp/chyrp` on Docker Hub, and the same as `ghcr.io/chyrp/chyrp` on GitHub, for amd64 and arm64 computers. A new container installs Chyrp on its first start from the `CHYRP_…` variables you give it, and upgrades the site on the first start after you pull a newer image.

## Choose a tag

| Tag | What it is |
| --- | --- |
| `latest`, `apache`, `2`, `2.23`, `2.23.0`, and each of them with `-apache`, such as `2.23-apache` | Apache with PHP. One container serves the whole site, clean URLs included. Start with this one. |
| `fpm`, `2-fpm`, `2.23-fpm`, `2.23.0-fpm` | PHP-FPM on port 9000, to run behind nginx or another web server of your own. That server needs the site's files too: it shares the volume with Chyrp, as in the [fpm and nginx example](#the-examples). |

`2` and `2.23` move to each new release of that line; `2.23.0` stays on that release. Both kinds run PHP 8.6 on Debian, with the PHP extensions Chyrp needs for every database it supports.

## Start a site

With SQLite, you need no database server:

```sh
docker run -d --name blog -p 8080:80 \
    -e CHYRP_SITE_URL=http://localhost:8080 \
    -e CHYRP_DB_ADAPTER=sqlite \
    -e CHYRP_ADMIN_EMAIL=you@example.com \
    -e CHYRP_ADMIN_PASSWORD=generate \
    -v chyrp:/var/www/html -v chyrp-db:/var/www/db \
    chyrp/chyrp
```

`generate` makes a password for the first user, `admin`, and prints it once in the container's log:

```sh
docker logs blog
```

Open `http://localhost:8080` and log in at `/?action=login`.

## Run it with Compose

1. Copy one of the examples below into a file named `compose.yaml`, in a folder of its own.
2. Change `CHYRP_SITE_URL` to your site's address, and the site's name and e-mail address to yours.
3. In that folder, start it with a password for the first user:

    ```sh
    CHYRP_ADMIN_PASSWORD=a-long-password docker compose up -d
    ```

4. Open `http://localhost:8080` and log in as `admin`.

The PostgreSQL example reads both passwords from files instead, as Docker secrets: put the database's password in `db_password.txt` and the first user's in `admin_password.txt`, next to `compose.yaml`, and start it with `docker compose up -d`.

### The examples

These are the examples in [Chyrp's `docker` folder](https://github.com/chyrp/chyrp/tree/main/docker/examples).

<!-- tabs -->

#### MySQL

```yaml
services:
  chyrp:
    image: chyrp/chyrp
    restart: unless-stopped
    ports:
      - 8080:80
    environment:
      CHYRP_SITE_URL: http://localhost:8080
      CHYRP_DB_ADAPTER: mysql
      CHYRP_DB_HOST: db
      CHYRP_DB_NAME: chyrp
      CHYRP_DB_USER: chyrp
      CHYRP_DB_PASSWORD: chyrp
      CHYRP_SITE_NAME: My Chyrp site
      CHYRP_ADMIN_LOGIN: admin
      CHYRP_ADMIN_EMAIL: admin@example.com
      CHYRP_ADMIN_PASSWORD: ${CHYRP_ADMIN_PASSWORD:?Set CHYRP_ADMIN_PASSWORD}
    volumes:
      - chyrp:/var/www/html
    depends_on:
      db:
        condition: service_healthy

  db:
    image: mysql:8.4
    restart: unless-stopped
    environment:
      MYSQL_DATABASE: chyrp
      MYSQL_USER: chyrp
      MYSQL_PASSWORD: chyrp
      MYSQL_RANDOM_ROOT_PASSWORD: "1"
    volumes:
      - db:/var/lib/mysql
    healthcheck:
      test: ["CMD-SHELL", "mysqladmin ping -h 127.0.0.1 -u chyrp -pchyrp --silent"]
      interval: 5s
      timeout: 5s
      retries: 30

volumes:
  chyrp:
  db:
```

#### MariaDB

```yaml
services:
  chyrp:
    image: chyrp/chyrp
    restart: unless-stopped
    ports:
      - 8080:80
    environment:
      CHYRP_SITE_URL: http://localhost:8080
      CHYRP_DB_ADAPTER: mariadb
      CHYRP_DB_HOST: db
      CHYRP_DB_NAME: chyrp
      CHYRP_DB_USER: chyrp
      CHYRP_DB_PASSWORD: chyrp
      CHYRP_SITE_NAME: My Chyrp site
      CHYRP_ADMIN_LOGIN: admin
      CHYRP_ADMIN_EMAIL: admin@example.com
      CHYRP_ADMIN_PASSWORD: ${CHYRP_ADMIN_PASSWORD:?Set CHYRP_ADMIN_PASSWORD}
    volumes:
      - chyrp:/var/www/html
    depends_on:
      db:
        condition: service_healthy

  db:
    image: mariadb:11.8
    restart: unless-stopped
    environment:
      MARIADB_DATABASE: chyrp
      MARIADB_USER: chyrp
      MARIADB_PASSWORD: chyrp
      MARIADB_RANDOM_ROOT_PASSWORD: "1"
    volumes:
      - db:/var/lib/mysql
    healthcheck:
      test: ["CMD", "healthcheck.sh", "--connect", "--innodb_initialized"]
      interval: 5s
      timeout: 5s
      retries: 20

volumes:
  chyrp:
  db:
```

#### PostgreSQL

```yaml
services:
  chyrp:
    image: chyrp/chyrp
    restart: unless-stopped
    ports:
      - 8080:80
    environment:
      CHYRP_SITE_URL: http://localhost:8080
      CHYRP_DB_ADAPTER: pgsql
      CHYRP_DB_HOST: db
      CHYRP_DB_NAME: chyrp
      CHYRP_DB_USER: chyrp
      CHYRP_DB_PASSWORD_FILE: /run/secrets/db_password
      CHYRP_SITE_NAME: My Chyrp site
      CHYRP_ADMIN_LOGIN: admin
      CHYRP_ADMIN_EMAIL: admin@example.com
      CHYRP_ADMIN_PASSWORD_FILE: /run/secrets/admin_password
    secrets:
      - db_password
      - admin_password
    volumes:
      - chyrp:/var/www/html
    depends_on:
      db:
        condition: service_healthy

  db:
    image: postgres:19
    restart: unless-stopped
    environment:
      POSTGRES_DB: chyrp
      POSTGRES_USER: chyrp
      POSTGRES_PASSWORD_FILE: /run/secrets/db_password
    secrets:
      - db_password
    volumes:
      - db:/var/lib/postgresql
    healthcheck:
      test: ["CMD", "pg_isready", "-U", "chyrp", "-d", "chyrp"]
      interval: 5s
      timeout: 5s
      retries: 20

secrets:
  db_password:
    file: ./db_password.txt
  admin_password:
    file: ./admin_password.txt

volumes:
  chyrp:
  db:
```

#### SQLite

```yaml
services:
  chyrp:
    image: chyrp/chyrp
    restart: unless-stopped
    ports:
      - 8080:80
    environment:
      CHYRP_SITE_URL: http://localhost:8080
      CHYRP_DB_ADAPTER: sqlite
      CHYRP_DB_NAME: /var/www/db/chyrp.db
      CHYRP_SITE_NAME: My Chyrp site
      CHYRP_ADMIN_LOGIN: admin
      CHYRP_ADMIN_EMAIL: admin@example.com
      CHYRP_ADMIN_PASSWORD: ${CHYRP_ADMIN_PASSWORD:?Set CHYRP_ADMIN_PASSWORD}
    volumes:
      - chyrp:/var/www/html
      - db:/var/www/db

volumes:
  chyrp:
  db:
```

#### fpm and nginx

The `fpm` image with SQLite, behind nginx. nginx reads the same volume to send the static files itself and passes PHP to Chyrp.

```yaml
services:
  chyrp:
    image: chyrp/chyrp:fpm
    restart: unless-stopped
    environment:
      CHYRP_SITE_URL: http://localhost:8080
      CHYRP_DB_ADAPTER: sqlite
      CHYRP_DB_NAME: /var/www/db/chyrp.db
      CHYRP_SITE_NAME: My Chyrp site
      CHYRP_ADMIN_LOGIN: admin
      CHYRP_ADMIN_EMAIL: admin@example.com
      CHYRP_ADMIN_PASSWORD: ${CHYRP_ADMIN_PASSWORD:?Set CHYRP_ADMIN_PASSWORD}
    volumes:
      - chyrp:/var/www/html
      - db:/var/www/db

  web:
    image: nginx:1.30
    restart: unless-stopped
    ports:
      - 8080:80
    volumes:
      - chyrp:/var/www/html:ro
      - ./nginx.conf:/etc/nginx/conf.d/default.conf:ro
    depends_on:
      - chyrp

volumes:
  chyrp:
  db:
```

Save this as `nginx.conf` next to `compose.yaml`:

```nginx
server {
    listen 80;
    server_name _;
    root /var/www/html;
    index index.php;
    client_max_body_size 64m;

    location / {
        try_files $uri $uri/ /index.php?$args;
    }

    location ~ \.twig$ {
        rewrite ^ /index.php last;
    }

    location ~ /\.(?!well-known/) {
        deny all;
    }

    location ^~ /uploads/ {
        add_header X-Content-Type-Options "nosniff" always;
        location ~* \.(php\d*|pht|phtm|phtml|phar|phps|pgif|shtml|shtm|stm|cgi|fcgi|pl|py|rb|sh|asp|aspx|jsp)(\.|$) {
            deny all;
        }
    }

    location ^~ /includes/caches/ {
        location ~* \.(php\d*|pht|phtm|phtml|phar|phps|pgif|shtml|shtm|stm|cgi|fcgi|pl|py|rb|sh|asp|aspx|jsp)(\.|$) {
            deny all;
        }
    }

    location ~ \.php$ {
        try_files $uri =404;
        fastcgi_split_path_info ^(.+\.php)(/.+)$;
        include fastcgi_params;
        fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
        fastcgi_param PATH_INFO $fastcgi_path_info;
        fastcgi_pass chyrp:9000;
    }
}
```

<!-- /tabs -->

## How it installs

When `CHYRP_DB_ADAPTER` is set, the container installs Chyrp on its first start, without the browser. It waits for the database server, then runs Chyrp's own [command line installer](../start/command-line.md) as the web server's user, which creates the tables and the first user, in the Admin group. Without `CHYRP_DB_ADAPTER`, open `/install.php` and fill in [the form](../start/install.md#5-run-the-installer) as usual; the database server's host is the name of its service, such as `db`.

Either way, the container deletes `install.php` once the site is installed; after the form, on its next start.

The variables are the installer's options: `CHYRP_` and the option's name in capitals.

| Variable | What to give | Default |
| --- | --- | --- |
| `CHYRP_SITE_URL` | The site's address as visitors see it, such as `https://blog.example.com`. Required. | |
| `CHYRP_DB_ADAPTER` | `mariadb`, `mysql`, `pgsql` or `sqlite`. Setting it makes the container install on its first start. | |
| `CHYRP_DB_HOST` | The database server, such as the name of its service. Not for SQLite. | `localhost` |
| `CHYRP_DB_PORT` | Its port. | the database's usual port |
| `CHYRP_DB_NAME` | The database; for SQLite, the path of its file. Required, except for SQLite. | `/var/www/db/chyrp.db` for SQLite |
| `CHYRP_DB_USER` | The database user. Not for SQLite. | |
| `CHYRP_DB_PASSWORD` | Its password. Not for SQLite. | |
| `CHYRP_DB_PREFIX` | Put before each table's name, for a database shared with other software. | none |
| `CHYRP_SITE_NAME` | The site's name. | My Awesome Site |
| `CHYRP_SITE_DESCRIPTION` | Its description. | none |
| `CHYRP_SITE_EMAIL` | The site's e-mail address. | `CHYRP_ADMIN_EMAIL` |
| `CHYRP_TIMEZONE` | Its time zone, such as `Europe/Berlin`. | `TZ`, or UTC |
| `CHYRP_ADMIN_LOGIN` | The first user's username. | `admin` |
| `CHYRP_ADMIN_EMAIL` | Their e-mail address. Required, unless `CHYRP_SITE_EMAIL` is set. | `CHYRP_SITE_EMAIL` |
| `CHYRP_ADMIN_PASSWORD` | Their password, or `generate` to make one that is printed once in the log. Required. | |
| `CHYRP_DB_WAIT` | How many seconds to wait for the database server. Only the image reads this one. | `60` |

`CHYRP_DB_PASSWORD` and `CHYRP_ADMIN_PASSWORD` can come from a file instead, for [Docker secrets](https://docs.docker.com/compose/how-tos/use-secrets/): set `CHYRP_DB_PASSWORD_FILE` or `CHYRP_ADMIN_PASSWORD_FILE` to its path. The container reads the file as root, so the file may be readable by root only.

The variables are read only when the site is installed. After that, Chyrp keeps its settings in `includes/config.yaml.php` and in the database, and you change them in the admin. Later starts see the settings file and don't install again.

If the installer stops, the container stops too, with the installer's [exit status](../start/command-line.md#when-it-stops): 2 for a variable that is missing or wrong, 4 when PHP or the folder doesn't meet the requirements, 5 when the database server can't be reached, and 1 when the install stopped part way. The reason is in the log, and the next start tries again.

To install by hand instead, leave `CHYRP_DB_ADAPTER` out and run `chyrp-install` in the container with the installer's options:

```sh
docker exec blog chyrp-install --db-adapter=sqlite --site-url=http://localhost:8080 \
    --admin-email=you@example.com --admin-password=generate
```

## Where the data is

- **`/var/www/html`** holds the site. On the first start the container copies Chyrp into it, and your settings file, uploads and caches stay there, with any modules, feathers and themes you add. Keep it on a volume.
- **`/var/www/db`** holds the SQLite database, when you use SQLite. Keep it on a volume of its own, outside the web root.

With a database server, the server's own volume holds your posts and users. [Back up](../upkeep/backups.md) both volumes.

## Upgrade

Pull the newer image and start the container again:

```sh
docker compose pull && docker compose up -d
```

On its first start after that, the container sees that the site's files are older than the image's. It replaces Chyrp's own files with the new ones, deletes those the new version no longer has, and runs [`php upgrade.php`](../start/command-line.md#upgrade) as the web server's user: the same tasks as the upgrader in the browser, those of the enabled modules and feathers included. The results are in the container's log. If a task fails, the container stops, and it runs the upgrader again on its next start.

Your settings file, your uploads and the modules, feathers and themes you added stay as they are. The ones that come with Chyrp are replaced, so copy a bundled theme under a new name before you change it.

Read the [release notes](https://github.com/chyrp/chyrp/blob/main/CHANGELOG.md) first: some releases ask for a step of their own. To run the upgrader yourself, when you're ready, set `CHYRP_AUTO_UPGRADE=false`. The container then replaces the files but doesn't upgrade, and says so in its log. Run it with:

```sh
docker compose exec chyrp chyrp-upgrade
```

An image older than the site doesn't start, so a site is never taken back to an older version by mistake.

## Behind a proxy, with HTTPS

Put the container behind a proxy that holds the certificate, such as Caddy, Traefik or nginx, and set `CHYRP_SITE_URL` to the `https://` address. The Apache image takes the visitor's address from `X-Forwarded-For` when the request comes from a private network, so comments and logs show the visitor's address instead of the proxy's.

## PHP settings

| Variable | What it sets | Default |
| --- | --- | --- |
| `PHP_MEMORY_LIMIT` | The memory PHP may use. | `256M` |
| `PHP_UPLOAD_LIMIT` | The largest upload. | `64M` |

For any other setting, mount an `.ini` file into `/usr/local/etc/php/conf.d/`.

## Run as another user

The container starts as root, copies the files as `www-data`, and runs the installer, the upgrader and the web server's workers as `www-data`. To run it entirely as another user, pass `--user`, or `user:` in Compose, such as `--user www-data` or `--user 1000:1000`. The volume must then belong to that user.

## Add modules, feathers and themes

Copy them into the volume, into `modules/`, `feathers/` or `themes/`, then enable them under **Extend**. They stay through upgrades, and the upgrader runs a module's upgrade tasks when the module is enabled.

The EmailBlog module needs PHP's `imap` extension, which PHP no longer ships, so it doesn't work in the image.

Related: [Install and upgrade from the command line](../start/command-line.md), [Run Chyrp on nginx](nginx.md), [Back up your site](../upkeep/backups.md)
