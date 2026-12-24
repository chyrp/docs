/*
 * The throwaway Chyrp site the screenshots are taken from: a checkout of one
 * release or commit in a temporary folder, served by PHP's built-in server.
 */

import { execFileSync, spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { existsSync, mkdirSync, openSync, opendirSync, readdirSync, renameSync, rmdirSync } from 'node:fs';
import { join } from 'node:path';

const here = new URL('.', import.meta.url).pathname;

// The seed's password (tools/seed.php), used for the administrator too.
export const PASSWORD = 'port-ellery';

function run(command, args, options = {}) {
    try {
        return execFileSync(command, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], ...options });
    } catch (error) {
        const output = [error.stdout, error.stderr].filter(Boolean).join('\n').trim();
        throw new Error(`${command} ${args.join(' ')} failed${output ? ':\n' + output : '.'}`);
    }
}

/*
 * Checks out `ref` (a tag, branch or commit) of the Chyrp repository `repo`
 * (a path or URL) into `dir`. Returns the commit.
 */
export function checkout(repo, ref, dir) {
    mkdirSync(dir, { recursive: true });
    run('git', ['init', '--quiet', dir]);
    run('git', ['-C', dir, 'fetch', '--quiet', '--depth', '1', repo, ref]);
    run('git', ['-C', dir, 'checkout', '--quiet', 'FETCH_HEAD']);
    return run('git', ['-C', dir, 'rev-parse', 'HEAD']).trim();
}

export function freePort() {
    return new Promise((resolve, reject) => {
        const server = createServer();
        server.unref();
        server.on('error', reject);
        server.listen(0, '127.0.0.1', () => {
            const { port } = server.address();
            server.close(() => resolve(port));
        });
    });
}

const php = ['-d', 'date.timezone=UTC', '-d', 'display_errors=1', '-d', 'error_reporting=E_ALL', '-d', 'memory_limit=256M'];

/*
 * Starts PHP's built-in server for the site in `root` and waits until the
 * installer answers. Returns a function that stops it.
 */
export async function serve(root, port, log) {
    const out = openSync(log, 'a');
    const server = spawn('php', [...php, '-S', `127.0.0.1:${port}`, '-t', root], {
        cwd: root,
        detached: true,
        stdio: ['ignore', out, out],
        env: { ...process.env, PHP_CLI_SERVER_WORKERS: '4' },
    });

    let exited = false;
    server.on('exit', () => { exited = true; });

    const stop = () => {
        if (exited) return;
        try {
            process.kill(-server.pid, 'SIGTERM');
        } catch {
            // Already gone.
        }
    };

    for (let attempt = 0; attempt < 50; attempt++) {
        if (exited) break;
        const up = await fetch(`http://127.0.0.1:${port}/install.php`).then((response) => response.ok, () => false);
        if (up) return stop;
        await new Promise((resolve) => setTimeout(resolve, 200));
    }

    stop();
    throw new Error(`PHP's built-in server didn't start on port ${port}; see ${log}.`);
}

/*
 * Gives the installed site its address, fills it with tools/seed.php and
 * moves the seed's dates to `date`.
 */
export function seed(root, address, date) {
    const prepare = (mode, value) => run('php', [...php, join(here, 'prepare.php'), mode, root, value], { cwd: root });
    return [
        prepare('address', address),
        run('php', [...php, 'tools/seed.php'], { cwd: root }),
        prepare('dates', date),
    ].join('').trim();
}

/*
 * Sets the site's settings in `settings` (an object) and returns the values
 * they had, to set them back with another call.
 */
export function configure(root, settings) {
    const output = run('php', [...php, join(here, 'prepare.php'), 'config', root, JSON.stringify(settings)], { cwd: root });
    return JSON.parse(output);
}

/*
 * Until chyrp/chyrp#795: Chyrp lists modules, feathers, themes and uploads in
 * the order the folder gives them. Writes the entries of each of `dirs` (paths
 * in the site at `root`) again so that the folder lists them by name, as on a
 * Mac. In memory (tmpfs) the newest entry comes first, so they go in in
 * reverse; if the folder still doesn't list them by name, they go in forwards.
 */
export function alphabetize(root, dirs) {
    // readdirSync() sorts the names; opendirSync() gives them in the folder's own order.
    const listed = (dir) => {
        const handle = opendirSync(dir);
        const names = [];
        for (let entry; (entry = handle.readSync()); ) names.push(entry.name);
        handle.closeSync();
        return names;
    };
    const sorted = (dir) => { const names = listed(dir); return names.join('/') == [...names].sort().join('/'); };
    const rewrite = (dir, names) => {
        const fresh = `${dir}.sorting`;
        mkdirSync(fresh);
        for (const name of names) renameSync(join(dir, name), join(fresh, name));
        rmdirSync(dir);
        renameSync(fresh, dir);
    };
    for (const dir of dirs.map((dir) => join(root, dir)).filter((dir) => existsSync(dir))) {
        const names = readdirSync(dir).sort();
        if (sorted(dir)) continue;
        rewrite(dir, [...names].reverse());
        if (!sorted(dir)) rewrite(dir, names);
        if (!sorted(dir)) console.log(`Couldn't list ${dir} by name; its pictures may change from run to run.`);
    }
}
