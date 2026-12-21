#!/usr/bin/env node
// Checks the docs: toc.yaml, front matter, links and anchors, pictures, and the style list.
// Usage: node tools/check/check.mjs [--release]
// --release also requires every page marked for publishing to exist and to be checked
// against the release in chyrp-version.

import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, posix, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';
import GithubSlugger from 'github-slugger';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const release = process.argv.includes('--release');
const inActions = !!process.env.GITHUB_ACTIONS;

const errors = [];
const warnings = [];
const report = (list, file, line, message) => list.push({ file, line, message });
const error = (file, line, message) => report(errors, file, line, message);
const warn = (file, line, message) => report(release ? errors : warnings, file, line, message);
const note = (file, line, message) => report(warnings, file, line, message);

const read = (path) => readFileSync(join(root, path), 'utf8');
const exists = (path) => existsSync(join(root, path));

// Files of the repository that the checks look at.

const skipDirs = new Set(['.git', '.github', 'node_modules', 'tools']);

function walk(dir, files = []) {
    for (const name of readdirSync(join(root, dir))) {
        const path = dir ? `${dir}/${name}` : name;
        if (statSync(join(root, path)).isDirectory()) {
            if (!skipDirs.has(name) && !name.startsWith('.') && !name.startsWith('_')) walk(path, files);
        } else {
            files.push(path);
        }
    }
    return files;
}

const allFiles = walk('');
const isDraft = (path) => posix.basename(path).startsWith('_');
const markdownFiles = allFiles.filter((f) => f.endsWith('.md') && !isDraft(f));
const notPages = new Set(['README.md']);
const pageFiles = markdownFiles.filter((f) => !notPages.has(f));

// chyrp-version

const versionPattern = /^2\.\d+\.\d+$/;
let chyrpVersion = null;
if (!exists('chyrp-version')) {
    error('chyrp-version', 1, 'chyrp-version is missing.');
} else {
    chyrpVersion = read('chyrp-version').trim();
    if (!versionPattern.test(chyrpVersion)) {
        error('chyrp-version', 1, `"${chyrpVersion}" isn't a Chyrp 2.x release such as 2.17.0.`);
        chyrpVersion = null;
    }
}

const compareVersions = (a, b) => {
    const pa = a.split('.').map(Number);
    const pb = b.split('.').map(Number);
    for (let i = 0; i < 3; i++) {
        const d = (pa[i] ?? 0) - (pb[i] ?? 0);
        if (d) return d;
    }
    return 0;
};

// toc.yaml

const tocPages = new Map();
let toc = null;

function lineOf(text, needle) {
    const i = text.indexOf(needle);
    return i < 0 ? 1 : text.slice(0, i).split('\n').length;
}

if (!exists('toc.yaml')) {
    error('toc.yaml', 1, 'toc.yaml is missing.');
} else {
    const tocText = read('toc.yaml');
    try {
        toc = parseYaml(tocText);
    } catch (e) {
        error('toc.yaml', e.linePos?.[0]?.line ?? 1, `toc.yaml isn't valid YAML: ${e.message.split('\n')[0]}`);
    }

    if (toc) {
        const sectionKeys = new Set(['id', 'title', 'pages']);
        const pageKeys = new Set(['title', 'path', 'release', 'publish', 'was']);
        const sectionIds = new Set();

        if (!Array.isArray(toc.sections)) error('toc.yaml', 1, 'toc.yaml needs a list "sections".');

        for (const section of toc.sections ?? []) {
            const at = lineOf(tocText, `id: ${section?.id}`);
            for (const key of Object.keys(section ?? {}))
                if (!sectionKeys.has(key)) error('toc.yaml', at, `Section "${section.id}" has an unknown key "${key}".`);
            if (typeof section?.id !== 'string' || !/^[a-z][a-z0-9-]*$/.test(section.id))
                error('toc.yaml', at, 'Each section needs an id: its folder name, in lower case.');
            if (sectionIds.has(section?.id)) error('toc.yaml', at, `Section "${section.id}" is listed twice.`);
            sectionIds.add(section?.id);
            if (typeof section?.title !== 'string' || !section.title.trim())
                error('toc.yaml', at, `Section "${section?.id}" needs a title.`);
            if (!Array.isArray(section?.pages) || !section.pages.length)
                error('toc.yaml', at, `Section "${section?.id}" needs a list of pages.`);

            for (const page of section?.pages ?? []) {
                const pat = lineOf(tocText, `path: ${page?.path}`);
                for (const key of Object.keys(page ?? {}))
                    if (!pageKeys.has(key)) error('toc.yaml', pat, `${page.path}: unknown key "${key}".`);
                if (typeof page?.path !== 'string' || !/^([a-z0-9-]+\/)?[a-z0-9-]+\.md$/.test(page.path)) {
                    error('toc.yaml', pat, `"${page?.path}" isn't a page path such as writing/write-a-post.md.`);
                    continue;
                }
                const folder = page.path.includes('/') ? page.path.split('/')[0] : null;
                if (folder !== section.id && !(page.path === 'index.md' && section === toc.sections[0]))
                    error('toc.yaml', pat, `${page.path} is listed in section "${section.id}" but isn't in its folder.`);
                if (tocPages.has(page.path)) error('toc.yaml', pat, `${page.path} is listed twice.`);
                if (typeof page.title !== 'string' || !page.title.trim()) error('toc.yaml', pat, `${page.path} needs a title.`);
                if (!['R1', 'later'].includes(page.release)) error('toc.yaml', pat, `${page.path}: release is R1 or later.`);
                if (typeof page.publish !== 'boolean') error('toc.yaml', pat, `${page.path}: publish is true or false.`);
                if (page.was !== undefined && (typeof page.was !== 'string' || !page.was.endsWith('.md')))
                    error('toc.yaml', pat, `${page.path}: was is the old path of the page, such as extending/triggers.md.`);
                tocPages.set(page.path, { ...page, section: section.id, line: pat });
            }
        }

        for (const link of toc.links ?? []) {
            if (typeof link?.title !== 'string' || typeof link?.url !== 'string' || !/^https:\/\//.test(link.url))
                error('toc.yaml', lineOf(tocText, 'links:'), 'Each entry under links needs a title and an https:// url.');
        }
    }
}

for (const path of pageFiles) {
    if (!tocPages.has(path)) error(path, 1, `${path} isn't in toc.yaml. Add it there, or start its name with "_" to keep it out.`);
}

const toWrite = [...tocPages.values()].filter((p) => !exists(p.path));
for (const page of toWrite) {
    if (release && page.publish) error('toc.yaml', page.line, `${page.path} is marked for publishing but doesn't exist yet.`);
}

// Markdown helpers

function splitFrontMatter(text) {
    if (!text.startsWith('---\n')) return { data: null, body: text, offset: 0, raw: null };
    const end = text.indexOf('\n---\n', 4);
    if (end < 0) return { data: null, body: text, offset: 0, raw: null, broken: true };
    const raw = text.slice(4, end);
    const offset = raw.split('\n').length + 2;
    return { raw, body: text.slice(end + 5), offset };
}

// Lines of the body with code, HTML comments and front matter blanked out, so line numbers stay right.
function proseLines(body) {
    const lines = body.split('\n');
    let fence = null;
    let comment = false;
    return lines.map((line) => {
        if (fence) {
            if (new RegExp(`^ {0,3}${fence[0]}{${fence.length},}\\s*$`).test(line)) fence = null;
            return '';
        }
        const open = line.match(/^ {0,3}(`{3,}|~{3,})/);
        if (open) {
            fence = open[1];
            return '';
        }
        let out = '';
        let rest = line;
        while (rest.length) {
            if (comment) {
                const close = rest.indexOf('-->');
                if (close < 0) {
                    rest = '';
                } else {
                    rest = rest.slice(close + 3);
                    comment = false;
                }
            } else {
                const start = rest.indexOf('<!--');
                if (start < 0) {
                    out += rest;
                    rest = '';
                } else {
                    out += rest.slice(0, start);
                    rest = rest.slice(start + 4);
                    comment = true;
                }
            }
        }
        return out.replace(/(`+)(?:(?!\1)[\s\S])*?\1/g, (m) => ' '.repeat(m.length));
    });
}

const sinceMark = /\s*\{since [0-9.]+\}\s*$/;
const idMark = /\s*\{#([A-Za-z][\w-]*)\}\s*$/;

function headingText(raw) {
    return raw
        .replace(/\s+#+\s*$/, '')
        .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/<[^>]+>/g, '')
        .trim();
}

function headings(body) {
    const slugger = new GithubSlugger();
    const result = [];
    proseLines(body).forEach((line, i) => {
        const m = line.match(/^ {0,3}(#{1,6})\s+(.+?)\s*$/);
        if (!m) return;
        let text = m[2].replace(sinceMark, '');
        const id = text.match(idMark);
        text = text.replace(idMark, '');
        const anchor = id ? id[1] : slugger.slug(headingText(text));
        result.push({ level: m[1].length, text: headingText(text), anchor, line: i + 1 });
    });
    return result;
}

const anchorCache = new Map();
function anchorsOf(path) {
    if (!anchorCache.has(path)) {
        const { body } = splitFrontMatter(read(path));
        anchorCache.set(path, new Set(headings(body).map((h) => h.anchor)));
    }
    return anchorCache.get(path);
}

// [text](target), ![alt](src), [id]: target, <img ...>, <a href>
function linksIn(lines) {
    const found = [];
    const inline = /(!?)\[((?:[^\[\]]|\[[^\]]*\])*)\]\(\s*<?([^)\s>]*)>?(?:\s+(?:"[^"]*"|'[^']*'))?\s*\)/g;
    lines.forEach((line, i) => {
        for (const m of line.matchAll(inline))
            found.push({ image: m[1] === '!', inline: true, text: m[2], target: m[3], line: i + 1 });
        const def = line.match(/^ {0,3}\[[^\]]+\]:\s*<?(\S+?)>?(?:\s|$)/);
        if (def) found.push({ image: false, text: '', target: def[1], line: i + 1 });
        for (const m of line.matchAll(/<img\b[^>]*>/gi)) {
            const src = m[0].match(/\bsrc\s*=\s*["']([^"']*)["']/i);
            const alt = m[0].match(/\balt\s*=\s*["']([^"']*)["']/i);
            found.push({ image: true, text: alt ? alt[1] : '', target: src ? src[1] : '', line: i + 1 });
        }
        for (const m of line.matchAll(/<a\b[^>]*\bhref\s*=\s*["']([^"']*)["']/gi))
            found.push({ image: false, text: 'html', target: m[1], line: i + 1 });
    });
    return found;
}

// The style list

const styleRules = read('tools/check/words.txt')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'))
    .map((entry) =>
        entry.startsWith('re:')
            ? { label: entry.slice(3), re: new RegExp(entry.slice(3), 'gi') }
            : { label: entry, re: new RegExp(`(?<![\\w-])${entry.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s+')}(?![\\w-])`, 'gi') },
    );

// Pictures

const imageExt = /\.(webp|png|jpe?g|gif|svg|avif)$/i;
const usedImages = new Set();

function twin(path, part) {
    const ext = extname(path);
    return path.slice(0, -ext.length) + part + ext;
}

// Each Markdown file

const frontMatterKeys = new Set(['title', 'description', 'since', 'checked']);

// For search results: what a description, a link's text and a picture's alt text may be.
// Strict on pages marked for publishing, a note on the others.
const descriptionLength = [50, 160];
const genericLinkText = /^(here|click here|this|this page|this link|this section|this guide|link|more|read more|learn more|see here|there|page)$/i;
const genericAlt = /^(an? |the )?(screenshot|screen shot|image of|picture of)\b/i;
const titles = new Map();
const descriptions = new Map();

function seen(map, value, path, kind) {
    const key = value.trim().toLowerCase();
    const first = map.get(key);
    if (!first) return map.set(key, path);
    const strict = tocPages.get(path)?.publish && tocPages.get(first)?.publish;
    (strict ? error : note)(path, 2, `The ${kind} is the same as on ${first}. Each page needs its own.`);
}

for (const page of tocPages.values()) if (typeof page.title === 'string') seen(titles, page.title, page.path, 'title');

for (const path of markdownFiles) {
    const text = read(path);
    const isPage = tocPages.has(path);
    const { raw, body, offset, broken } = splitFrontMatter(text);
    let data = null;

    if (isPage) {
        const entry = tocPages.get(path);
        if (broken) error(path, 1, 'The front matter has no closing "---".');
        else if (raw === null) error(path, 1, 'The page needs front matter: title, description and checked.');
        else {
            try {
                data = parseYaml(raw) ?? {};
            } catch (e) {
                error(path, 2, `The front matter isn't valid YAML: ${e.message.split('\n')[0]}`);
            }
        }
        if (data) {
            for (const key of Object.keys(data))
                if (!frontMatterKeys.has(key)) error(path, 2, `Unknown front matter key "${key}". Pages have ${[...frontMatterKeys].join(', ')}.`);
            if (typeof data.title !== 'string' || !data.title.trim()) error(path, 2, 'The front matter needs a title.');
            else if (data.title !== entry.title) error(path, 2, `The title "${data.title}" isn't the one in toc.yaml, "${entry.title}".`);
            if (typeof data.description !== 'string' || !data.description.trim())
                error(path, 2, 'The front matter needs a description: one sentence.');
            else {
                const d = data.description.trim();
                const seo = entry.publish ? error : note;
                const [min, max] = descriptionLength;
                if (d.length < min || d.length > max)
                    seo(path, 2, `The description has ${d.length} characters; search results show ${min} to ${max}.`);
                if (/^this (page|guide|section|article)\b/i.test(d)) seo(path, 2, 'The description starts with "This page": say what the reader gets instead.');
                if (typeof data.title === 'string' && d.replace(/\.$/, '').toLowerCase() === data.title.trim().toLowerCase())
                    seo(path, 2, 'The description only repeats the title.');
                seen(descriptions, d, path, 'description');
            }
            if (data.since !== undefined) {
                const since = String(data.since);
                if (!/^2\.\d+(\.\d+)?$/.test(since)) error(path, 2, `since "${since}" isn't a Chyrp 2.x version such as 2.15.`);
                else if (compareVersions(since, '2.6') < 0) error(path, 2, 'since is only for features added in Chyrp 2.6 or later.');
                else if (chyrpVersion && compareVersions(since, chyrpVersion) > 0) error(path, 2, `since ${since} is later than chyrp-version, ${chyrpVersion}.`);
            }
            if (data.checked !== undefined) {
                const checked = String(data.checked);
                if (!versionPattern.test(checked)) error(path, 2, `checked "${checked}" isn't a Chyrp release such as 2.17.0.`);
                else if (chyrpVersion && compareVersions(checked, chyrpVersion) > 0)
                    error(path, 2, `checked ${checked} is later than chyrp-version, ${chyrpVersion}.`);
                else if (release && entry.publish && checked !== chyrpVersion)
                    error(path, 2, `The page is marked for publishing but was checked against ${checked}, not ${chyrpVersion}.`);
            } else if (release && entry.publish) {
                error(path, 2, `The page is marked for publishing but has no checked. Check it against ${chyrpVersion}.`);
            }

            const first = body.split('\n').findIndex((l) => l.trim());
            const h1 = body.split('\n')[first] ?? '';
            if (typeof data.title === 'string' && h1 !== `# ${data.title}`)
                error(path, offset + first + 1, `The page starts with "# ${data.title}", the title from the front matter.`);
        }
    }

    const lines = proseLines(body);
    const at = (i) => offset + i;
    const seo = isPage && tocPages.get(path).publish ? error : note;
    const ownAnchors = new Set(headings(body).map((h) => h.anchor));

    // Tabs: <!-- tabs --> ... <!-- /tabs -->, a "####" heading for each tab
    const tabLines = new Set();
    let tabsFrom = null;
    body.split('\n').forEach((l, i) => {
        if (/^<!--\s*tabs\s*-->\s*$/.test(l)) {
            if (tabsFrom !== null) error(path, at(i + 1), 'Tabs inside tabs.');
            tabsFrom = i + 1;
        } else if (/^<!--\s*\/tabs\s*-->\s*$/.test(l)) {
            if (tabsFrom === null) error(path, at(i + 1), '<!-- /tabs --> without <!-- tabs -->.');
            tabsFrom = null;
        } else if (tabsFrom !== null) {
            tabLines.add(i + 1);
        }
    });
    if (tabsFrom !== null) error(path, at(tabsFrom), '<!-- tabs --> is never closed with <!-- /tabs -->.');

    // Headings: one h1, no skipped levels; a tab's "####" heading may follow any level
    let previous = 0;
    for (const h of headings(body)) {
        if (tabLines.has(h.line)) {
            if (h.level !== 4) error(path, at(h.line), `Tabs are "####" headings: "${h.text}".`);
            continue;
        }
        if (h.level === 1 && previous) error(path, at(h.line), 'A page has one "#" heading, at the top.');
        if (previous && h.level > previous + 1) error(path, at(h.line), `The heading "${h.text}" skips a level.`);
        previous = h.level;
    }

    // Links and pictures
    for (const link of linksIn(lines)) {
        const line = at(link.line);
        const target = link.target;
        if (link.inline && !link.image) {
            // Code in the text is blanked out to spaces, so only a text shorter than a code span is empty.
            const text = link.text.replace(/[*_]/g, '').trim();
            if (!text && link.text.length < 2) seo(path, line, `The link to ${target || 'nowhere'} has no text.`);
            else if (genericLinkText.test(text)) seo(path, line, `The link text "${text}" doesn't say where it goes.`);
        }
        if (!target) {
            error(path, line, link.image ? 'A picture without a file.' : 'A link without an address.');
            continue;
        }
        if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith('//')) {
            if (link.image) error(path, line, `Pictures come from images/ in this repository, not from ${target}.`);
            continue;
        }

        const [filePart, anchor] = target.split('#');
        const resolved = filePart ? posix.normalize(posix.join(posix.dirname(path), decodeURI(filePart))) : path;

        if (filePart && (resolved.startsWith('..') || posix.isAbsolute(filePart))) {
            error(path, line, `${target} points outside the repository. Use a relative link inside it, or a full https:// address.`);
            continue;
        }

        if (link.image) {
            if (!link.text.trim()) error(path, line, `The picture ${target} has no alt text.`);
            else if (genericAlt.test(link.text.trim()))
                seo(path, line, `The alt text of ${target} starts with "${link.text.trim().match(genericAlt)[0]}": say what the picture shows.`);
            // A picture taken only at a phone's width has no desktop file: the page names its .phone file.
            const phoneOnly = /\.phone\.[a-z]+$/i.test(resolved) && !exists(resolved.replace(/\.phone(\.[a-z]+)$/i, '$1'));
            if (/\.dark\.[a-z]+$/i.test(resolved) || (/\.phone\.[a-z]+$/i.test(resolved) && !phoneOnly))
                error(path, line, `Name only the light picture; chyrp.net finds the dark and phone ones next to it: ${target}`);
            if (!exists(resolved)) {
                error(path, line, `The picture ${target} doesn't exist.`);
                continue;
            }
            usedImages.add(resolved);
            if (resolved.startsWith('images/') && !resolved.endsWith('.svg')) {
                if (!exists(twin(resolved, '.dark'))) error(path, line, `The picture ${target} has no dark twin, ${posix.basename(twin(resolved, '.dark'))}.`);
                if (exists(twin(resolved, '.phone')) && !exists(twin(resolved, '.phone.dark')))
                    error(path, line, `The picture ${target} has a phone version but no ${posix.basename(twin(resolved, '.phone.dark'))}.`);
            }
            continue;
        }

        if (!exists(resolved)) {
            const planned = tocPages.get(resolved);
            if (planned) warn(path, line, `${target} is in toc.yaml but hasn't been written yet.`);
            else error(path, line, `${target} doesn't exist.`);
            continue;
        }
        if (anchor !== undefined && resolved.endsWith('.md')) {
            const anchors = resolved === path ? ownAnchors : anchorsOf(resolved);
            if (!anchors.has(anchor)) error(path, line, `${resolved} has no heading for #${anchor}.`);
        }
    }

    // The style list, on pages that have been checked against a release
    if (isPage && data && data.checked !== undefined) {
        lines.forEach((l, i) => {
            const prose = l.replace(/\]\([^)]*\)/g, ']').replace(/<[^>]+>/g, ' ');
            for (const rule of styleRules)
                for (const m of prose.matchAll(rule.re)) error(path, at(i + 1), `"${m[0]}" is on the style list (tools/check/words.txt).`);
        });
    }

    // No Chyrp version later than chyrp-version
    if (chyrpVersion) {
        const minor = Number(chyrpVersion.split('.')[1]);
        lines.forEach((l, i) => {
            for (const m of l.matchAll(/(?<![\w.])2\.(\d+)(?:\.\d+)?(?![\w]|\.\d)/g))
                if (Number(m[1]) > minor) error(path, at(i + 1), `${m[0]} is later than the release the docs are for, ${chyrpVersion}.`);
        });
    }
}

// Pictures nobody uses. One that shots.yaml takes may wait for its page; a release needs it used.

const shots = new Set(
    exists('shots.yaml') ? (parseYaml(read('shots.yaml')) || []).map(
              (shot) => `images/${shot.page}/${shot.id}${shot.widths?.length === 1 && shot.widths[0] === 'phone' ? '.phone' : ''}.webp`,
          ) : [],
);

for (const path of allFiles.filter((f) => f.startsWith('images/') && imageExt.test(f))) {
    let light = path.replace(/(\.phone)?(\.dark)?(\.[a-z]+)$/i, '$3');
    const phone = twin(light, '.phone');
    if (!exists(light) && exists(phone)) light = phone;
    if (!usedImages.has(light)) (shots.has(light) ? warn : error)(path, 1, `No page uses ${light}.`);
    else if (path !== light && !exists(light)) error(path, 1, `${path} has no light picture next to it.`);
}

// Report

const print = (kind, { file, line, message }) => {
    if (inActions) console.log(`::${kind} file=${file},line=${line}::${message}`);
    else console.log(`${file}:${line}: ${kind === 'error' ? 'error' : 'note'}: ${message}`);
};

const byPlace = (a, b) => a.file.localeCompare(b.file) || a.line - b.line;
warnings.sort(byPlace).forEach((w) => print('warning', w));
errors.sort(byPlace).forEach((e) => print('error', e));

const pages = tocPages.size;
const written = pages - toWrite.length;
console.log(
    `\n${pages} pages in toc.yaml, ${written} written, ${toWrite.length} to write` +
        ` (${toWrite.filter((p) => p.publish).length} of them marked for publishing).` +
        `\n${errors.length} errors, ${warnings.length} notes.`,
);
process.exit(errors.length ? 1 : 0);
