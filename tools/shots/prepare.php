<?php
/*
 * Gets a throwaway site ready for screenshots. Run by shots.mjs, never on a real site.
 *
 *   php tools/shots/prepare.php address <site folder> <URL>
 *       Before seeding: gives the site the address the browser uses, so that no
 *       screenshot shows the local server's port, and keeps the update check
 *       from reaching the network.
 *
 *   php tools/shots/prepare.php dates <site folder> <YYYY-MM-DD>
 *       After tools/seed.php: moves every date so that the seed's "today" is that day.
 *
 *   php tools/shots/prepare.php config <site folder> <JSON object>
 *       Sets these settings and prints the values they had, as a JSON object.
 */

$usage = "Usage: php prepare.php address <site folder> <URL>\n".
         "       php prepare.php dates <site folder> <YYYY-MM-DD>\n".
         "       php prepare.php config <site folder> <JSON object>\n";

function fail($message) {
    fwrite(STDERR, $message);
    exit(1);
}

if (PHP_SAPI != 'cli' or $argc != 4)
    fail($usage);

list(, $mode, $site, $value) = $argv;
$site = realpath($site);

if (!$site or !in_array($mode, array('address', 'dates', 'config')) or
    ($mode == 'config' and !is_array(json_decode($value, true))) or
    ($mode == 'dates' and !preg_match('/^\d{4}-\d{2}-\d{2}$/', $value)) or
    ($mode == 'address' and !preg_match('~^https?://[^/]+$~', $value)))
    fail($usage);

$_SERVER += array('REQUEST_URI' => '/',
                  'SCRIPT_NAME' => '/index.php',
                  'REQUEST_METHOD' => 'GET',
                  'HTTP_HOST' => 'localhost',
                  'HTTP_USER_AGENT' => 'Chyrp shots',
                  'HTTP_REFERER' => '',
                  'REMOTE_ADDR' => '127.0.0.1');

chdir($site);
require $site.'/includes/common.php';
register_shutdown_function('session_abort');

$config = Config::current();
$sql = SQL::current();
if ($sql->adapter != 'sqlite')
    fail("prepare.php: the site must use SQLite.\n");

if ($mode == 'address') {
    $config->set('url', $value);
    $config->set('chyrp_url', $value);
    # Checked "today" forever after: the setting keeps its default, the check never runs.
    $config->set('check_updates_last', 4102444800);
    echo "The site's address is $value.\n";
    exit;
}

if ($mode == 'config') {
    $before = array();
    foreach (json_decode($value, true) as $name => $setting) {
        $before[$name] = $config->$name ?? null;
        $config->set($name, $setting);
    }
    echo json_encode($before, JSON_FORCE_OBJECT)."\n";
    exit;
}

$today = new DateTimeImmutable('today', new DateTimeZone('UTC'));
$fixed = new DateTimeImmutable($value, new DateTimeZone('UTC'));
$days = (int) $today->diff($fixed)->format('%r%a');

$pdo = new PDO('sqlite:'.$sql->database);
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
$shift = sprintf('%+d days', $days);
$moved = 0;

foreach ($pdo->query("SELECT name FROM sqlite_master WHERE type = 'table'")->fetchAll(PDO::FETCH_COLUMN) as $table) {
    foreach ($pdo->query('PRAGMA table_info("'.$table.'")')->fetchAll(PDO::FETCH_ASSOC) as $column) {
        if (!preg_match('/^(created_at|updated_at|joined_at|timestamp)$/', $column['name']))
            continue;

        $name = '"'.$column['name'].'"';
        $moved += $pdo->exec('UPDATE "'.$table.'" SET '.$name.' = datetime('.$name.', '.$pdo->quote($shift).')'.
                             ' WHERE '.$name.' IS NOT NULL AND '.$name.' > \'1000\'');
    }
}

# The seed and the installer give users the time of day they ran at.
$joined = $fixed->modify('-200 days')->format('Y-m-d').' 09:00:00';
$pdo->exec('UPDATE "'.$sql->prefix.'users" SET joined_at = '.$pdo->quote($joined));

# A scheduled post must stay ahead of the real clock, or Chyrp publishes it on the next request.
$now = gmdate('Y-m-d H:i:s');
foreach ($pdo->query('SELECT id, created_at FROM "'.$sql->prefix.'posts" WHERE status = \'scheduled\'')->fetchAll() as $post) {
    $when = new DateTimeImmutable($post['created_at'], new DateTimeZone('UTC'));
    while ($when->format('Y-m-d H:i:s') <= $now)
        $when = $when->modify('+1 year');

    $update = $pdo->prepare('UPDATE "'.$sql->prefix.'posts" SET created_at = :when, updated_at = :when WHERE id = :id');
    $update->execute(array(':when' => $when->format('Y-m-d H:i:s'), ':id' => $post['id']));
}

echo "Moved $moved dates by $shift, to $value.\n";
