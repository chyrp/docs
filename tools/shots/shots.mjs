#!/usr/bin/env node
/*
 * Takes the documentation's screenshots from a throwaway Chyrp site.
 *
 *   npm run shots -- --version v2.19.0 [--only writing/write-a-post] [--repo ../chyrp]
 *
 * Builds a SQLite site from that Chyrp release or commit in a temporary folder,
 * serves it with PHP's built-in server, installs it through the installer,
 * fills it with tools/seed.php and moves the seed's dates to a fixed day. Then
 * takes every picture in shots.yaml, light and dark, at each width asked for,
 * and writes images/<section>/<page>/<id>[.phone][.dark].webp where the pixels
 * changed. Exits with 1 if any picture failed.
 *
 * The pictures in images/ are taken on Linux with the fonts that fonts.sh
 * installs; elsewhere, or without those fonts, every picture comes out a little
 * different.
 */

import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { chromium } from 'playwright';
import sharp from 'sharp';
import YAML from 'yaml';
import { capture, filename, open, WIDTHS } from './capture.mjs';
import { alphabetize, checkout, configure, freePort, PASSWORD, seed, serve } from './site.mjs';

const root = new URL('../..', import.meta.url).pathname.replace(/\/$/, '');
const DEFAULT_VERSION = 'v2.19.0';
const DEFAULT_DATE = '2026-12-01';
const DEFAULT_REPO = 'https://github.com/chyrp/chyrp.git';
// The address the browser and the site use; requests to it go to the local server.
const ADDRESS = 'https://example.com';
const USERS = ['admin', 'mara', 'guest'];
const STAGES = ['installer', 'installed', 'site'];
const SHOTS = ['full', 'screen', 'element', 'area'];
const PLACES = ['left', 'right', 'top', 'bottom', 'top-left', 'top-right'];
const PARALLEL = 3;

const help = `Usage: npm run shots -- [options]

  --version <tag|commit>  The Chyrp release or commit to photograph (default: chyrp-version, else ${DEFAULT_VERSION}).
  --only <what>           Only these pictures: a page (writing/write-a-post), a section (writing) or an id.
                          May be given more than once.
  --repo <path|url>       Where to get Chyrp from (default: $CHYRP_REPO, else ${DEFAULT_REPO}).
  --date <YYYY-MM-DD>     The day the site's content and the browser's clock are set to (default: ${DEFAULT_DATE}).
  --serve                 Build the site, then keep it running for writing the manifest, until Ctrl-C.
  --keep                  Keep the temporary folder with the site and the server's log.
  --report <file>         Also write what was taken to this file, as JSON.

--chyrp and --page are other names for --version and --only.
`;

function options() {
    const { values } = parseArgs({
        options: {
            version: { type: 'string' },
            chyrp: { type: 'string' },
            only: { type: 'string', multiple: true },
            page: { type: 'string', multiple: true },
            repo: { type: 'string' },
            date: { type: 'string' },
            serve: { type: 'boolean' },
            keep: { type: 'boolean' },
            report: { type: 'string' },
            help: { type: 'boolean', short: 'h' },
        },
    });

    if (values.help) {
        process.stdout.write(help);
        process.exit(0);
    }

    let version = values.version || values.chyrp;
    if (!version && existsSync(`${root}/chyrp-version`)) version = readFileSync(`${root}/chyrp-version`, 'utf8').trim();
    version ||= DEFAULT_VERSION;
    if (/^\d+\.\d+\.\d+$/.test(version)) version = 'v' + version;

    const date = values.date || DEFAULT_DATE;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`--date wants YYYY-MM-DD, not "${date}".`);

    return {
        version,
        date,
        only: [...(values.only || []), ...(values.page || [])],
        repo: values.repo || process.env.CHYRP_REPO || DEFAULT_REPO,
        serve: Boolean(values.serve),
        keep: Boolean(values.keep),
        report: values.report,
    };
}

const list = (value) => (value === undefined ? [] : Array.isArray(value) ? value : [value]);

/* Reads shots.yaml and fills in the defaults. Throws on the first mistake. */
function manifest() {
    const entries = YAML.parse(readFileSync(`${root}/shots.yaml`, 'utf8')) || [];
    if (!Array.isArray(entries)) throw new Error('shots.yaml must be a list.');

    const ids = new Set();
    return entries.map((raw, index) => {
        const where = `shots.yaml, entry ${index + 1}${raw?.id ? ` (${raw.id})` : ''}`;
        const fail = (message) => { throw new Error(`${where}: ${message}`); };

        if (!raw || typeof raw != 'object') fail('not a mapping.');
        if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(raw.id || '')) fail('id must be lowercase words joined by hyphens.');
        if (ids.has(raw.id)) fail('id is used twice.');
        ids.add(raw.id);
        if (!/^[a-z0-9-]+\/[a-z0-9-]+$/.test(raw.page || '')) fail('page must be <section>/<page>.');
        if (!String(raw.alt || '').trim()) fail('alt text is missing.');

        const entry = {
            id: raw.id,
            page: raw.page,
            alt: String(raw.alt).trim(),
            stage: raw.stage || 'site',
            as: raw.as || 'guest',
            url: raw.url || (raw.stage == 'installed' ? '/install.php' : undefined),
            steps: list(raw.steps),
            shot: raw.shot || 'full',
            selectors: list(raw.selector),
            clip: raw.clip,
            padding: raw.padding ?? 16,
            widths: list(raw.widths ?? 'desktop'),
            mark: list(raw.mark).map((mark) => (typeof mark == 'string' ? { selector: mark, at: 'left' } : { at: 'left', ...mark })),
            highlight: list(raw.highlight),
            mask: list(raw.mask),
            config: raw.config,
        };

        if (entry.config !== undefined && (!entry.config || typeof entry.config != 'object' || Array.isArray(entry.config)))
            fail('config is a mapping of settings, like "can_register: true".');
        if (entry.config && entry.stage != 'site') fail('config needs a site.');
        if (!STAGES.includes(entry.stage)) fail(`stage must be one of ${STAGES.join(', ')}.`);
        if (!USERS.includes(entry.as)) fail(`as must be one of ${USERS.join(', ')}.`);
        if (entry.stage != 'site' && entry.as != 'guest') fail('the installer has no logins.');
        if (typeof entry.url != 'string' || !entry.url.startsWith('/')) fail('url must start with /.');
        if (!SHOTS.includes(entry.shot)) fail(`shot must be one of ${SHOTS.join(', ')}.`);
        if ((entry.shot == 'element' || entry.shot == 'area') && !entry.selectors.length && !entry.clip)
            fail(`a shot of an ${entry.shot} needs a selector${entry.shot == 'area' ? ' or a clip' : ''}.`);
        if (entry.shot == 'element' && entry.selectors.length != 1) fail('an element shot takes one selector; use area for more.');
        for (const width of entry.widths) if (!WIDTHS[width]) fail(`unknown width "${width}".`);
        for (const mark of entry.mark) {
            if (typeof mark.selector != 'string') fail('a mark is a selector, or { selector, at }.');
            if (!PLACES.includes(mark.at)) fail(`a mark's number goes at ${PLACES.join(', ')}.`);
        }
        for (const action of entry.steps)
            if (!action || typeof action != 'object' || Object.keys(action).length != 1) fail('each step is one action, like "click: #publish".');

        return entry;
    });
}

function wanted(entry, only) {
    return !only.length || only.some((what) => what == entry.page || what == entry.page.split('/')[0] || what == entry.id);
}

/*
 * Points the browser at the fonts in tools/shots/fonts/ (see fonts.sh), on
 * Linux, where Chromium finds its fonts through fontconfig.
 */
function fonts() {
    if (process.env.FONTCONFIG_FILE) return;
    if (process.platform == 'linux' && existsSync(`${root}/tools/shots/fonts`)) {
        process.env.FONTCONFIG_FILE = `${root}/tools/shots/fonts.conf`;
        return;
    }
    console.log('The pictures in images/ are taken on Linux with the fonts from tools/shots/fonts.sh. ' +
                'Without them, every picture comes out a little different.');
}

/* A grey stand-in for Gravatar's "mystery person", so comments look the same offline. */
async function avatar() {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="#c7cbd1"/>
        <circle cx="40" cy="31" r="15" fill="#f3f4f6"/><ellipse cx="40" cy="78" rx="28" ry="24" fill="#f3f4f6"/></svg>`;
    return sharp(Buffer.from(svg)).png().toBuffer();
}

async function install(browser, url, temp) {
    const page = await browser.newPage({ baseURL: url, locale: 'en-US', timezoneId: 'UTC' });
    try {
        await page.goto('/install.php');
        await page.selectOption('#adapter', 'sqlite');
        await page.fill('#database', join(temp, 'chyrp.db'));
        await page.fill('#name', 'Port Ellery Notes');
        await page.fill('textarea[name="description"]', 'A shared notebook from a harbour town at the end of a long road.');
        await page.selectOption('#timezone', 'UTC');
        await page.fill('#login', 'admin');
        await page.fill('#password_1', PASSWORD);
        await page.fill('#password_2', PASSWORD);
        await page.fill('#email', 'admin@example.org');

        const [response] = await Promise.all([
            page.waitForResponse((response) => response.request().method() == 'POST' && response.url().endsWith('/install.php')),
            page.locator('form [type="submit"]').first().click(),
        ]);
        const body = await response.text();
        if (!body.includes('successfully installed')) {
            const text = await page.locator('body').innerText().catch(() => body);
            throw new Error(`The installer didn't finish:\n${text.slice(0, 2000)}`);
        }
        return body;
    } finally {
        await page.close();
    }
}

async function login(site, user) {
    const context = await open(site);
    try {
        const page = await context.newPage();
        await page.goto('/?action=login');
        await page.fill('#login', user);
        await page.fill('#password', PASSWORD);
        await Promise.all([page.waitForLoadState('networkidle'), page.locator('#password').press('Enter')]);
        await page.goto('/admin/');
        if (page.url().includes('action=login') || !(await page.locator('a[href*="logout"]').count()))
            throw new Error(`Couldn't log in as ${user}.`);
        return await context.storageState();
    } finally {
        await context.close();
    }
}

async function pool(jobs, size, work) {
    let next = 0;
    const worker = async () => {
        while (next < jobs.length) await work(jobs[next++]);
    };
    await Promise.all(Array.from({ length: Math.min(size, jobs.length) }, worker));
}

async function main() {
    const started = Date.now();
    const opts = options();
    const entries = manifest().filter((entry) => wanted(entry, opts.only));
    if (!entries.length && !opts.serve) throw new Error(`Nothing in shots.yaml matches ${opts.only.join(', ')}.`);

    fonts();
    // Chyrp lists modules, feathers, themes and uploads in the order the folder gives them. On
    // ext4 that order depends on the disk, so it differs from one runner to the next; in memory
    // (tmpfs) it follows the order the files were written in.
    const base = process.platform == 'linux' && existsSync('/dev/shm') ? '/dev/shm' : tmpdir();
    const temp = mkdtempSync(join(base, 'chyrp-shots-'));
    const siteDir = join(temp, 'site');
    let stop = () => {};
    let browser;

    let cleaned = false;
    const tidy = () => {
        if (cleaned) return;
        cleaned = true;
        stop();
        if (opts.keep) console.log(`Kept ${temp}`);
        else rmSync(temp, { recursive: true, force: true });
    };
    const cleanup = async () => {
        await browser?.close().catch(() => {});
        tidy();
    };
    process.once('exit', tidy);
    for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
        process.once(signal, async () => {
            await cleanup();
            process.exit(130);
        });
    }

    const results = { new: [], changed: [], same: [], failed: [] };

    try {
        const commit = checkout(opts.repo, opts.version, siteDir);
        alphabetize(siteDir, ['modules', 'feathers', 'themes']);
        console.log(`Chyrp ${opts.version} (${commit.slice(0, 12)}) in ${siteDir}`);

        const port = await freePort();
        const url = `http://127.0.0.1:${port}`;
        stop = await serve(siteDir, port, join(temp, 'server.log'));
        console.log(`Serving at ${url}`);

        browser = await chromium.launch({
            handleSIGINT: false,
            handleSIGTERM: false,
            handleSIGHUP: false,
        });
        const portrait = await avatar();
        const site = {
            browser,
            address: ADDRESS,
            time: new Date(`${opts.date}T12:00:00Z`),
            logins: {},
            installed: '',
            route: async (route) => {
                const address = route.request().url();
                if (address == ADDRESS || address.startsWith(ADDRESS + '/')) {
                    const response = await route.fetch({ url: url + address.slice(ADDRESS.length), maxRedirects: 0 });
                    return route.fulfill({ response });
                }
                if (address.startsWith('data:') || address.startsWith('blob:')) return route.continue();
                if (/^https?:\/\/([a-z0-9-]+\.)?gravatar\.com\//.test(address))
                    return route.fulfill({ status: 200, contentType: 'image/png', body: portrait });
                return route.abort('blockedbyclient');
            },
        };

        const jobs = (stage) => entries.filter((entry) => entry.stage == stage)
            .flatMap((entry) => entry.widths.flatMap((width) => ['light', 'dark'].map((scheme) => ({ entry, width, scheme }))));

        const take = async ({ entry, width, scheme }) => {
            const file = filename(entry, width, scheme);
            try {
                const result = await capture(site, entry, width, scheme, root);
                results[result].push(file);
                console.log(`  ${result.padEnd(8)}${file}`);
            } catch (error) {
                // Playwright's messages go on with a call log; the first line says what went wrong.
                const message = error.message.replace(/\x1b\[[0-9;]*m/g, '').split('\n')[0];
                results.failed.push(`${file}: ${message}`);
                console.log(`  ${'FAILED'.padEnd(8)}${file}: ${message}`);
            }
        };

        await pool(jobs('installer'), PARALLEL, take);

        site.installed = await install(browser, url, temp);
        console.log('Installed.');
        await pool(jobs('installed'), PARALLEL, take);

        // With --serve the site keeps its local address, so that an ordinary browser can follow its links.
        console.log(seed(siteDir, opts.serve ? url : ADDRESS, opts.date));
        alphabetize(siteDir, ['uploads']);
        if (opts.serve) {
            console.log(`\nThe site runs at ${url}. Log in as admin or mara with the password "${PASSWORD}". Ctrl-C stops it.`);
            await new Promise(() => {});
        }

        for (const user of ['admin', 'mara']) site.logins[user] = await login(site, user);

        // Pictures that change a setting are taken one at a time, after the others, and set it back.
        const siteJobs = jobs('site');
        await pool(siteJobs.filter((job) => !job.entry.config), PARALLEL, take);
        for (const entry of entries.filter((entry) => entry.stage == 'site' && entry.config)) {
            const before = configure(siteDir, entry.config);
            try {
                for (const job of siteJobs.filter((job) => job.entry == entry)) await take(job);
            } finally {
                configure(siteDir, before);
            }
        }
    } finally {
        await cleanup();
    }

    const seconds = Math.round((Date.now() - started) / 1000);
    console.log(`\n${results.new.length} new, ${results.changed.length} changed, ${results.same.length} unchanged, ` +
                `${results.failed.length} failed, in ${seconds} s.`);
    for (const failure of results.failed) console.log(`  FAILED  ${failure}`);
    if (opts.report) writeFileSync(opts.report, JSON.stringify({ version: opts.version, ...results }, null, 2) + '\n');
    return results.failed.length ? 1 : 0;
}

main().then((code) => process.exit(code), (error) => {
    console.error(`shots: ${error.message}`);
    process.exit(1);
});
