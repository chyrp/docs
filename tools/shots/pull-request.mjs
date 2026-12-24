#!/usr/bin/env node
/*
 * Writes the description of the pull request that brings the docs to a Chyrp
 * release: the pages whose pictures changed, so that their text gets read
 * again, and every picture it adds, changes or removes.
 *
 *   node tools/shots/pull-request.mjs <X.Y.Z> [--base origin/main] [--branch chyrp-X.Y.Z] [--report report.json] [--run <url>]
 */

import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';

const root = new URL('../..', import.meta.url).pathname.replace(/\/$/, '');
const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { base: { type: 'string', default: 'origin/main' }, branch: { type: 'string', default: 'main' }, report: { type: 'string' }, run: { type: 'string' } },
});
const version = positionals[0];
if (!/^\d+\.\d+\.\d+$/.test(version || '')) throw new Error('Give the release as X.Y.Z.');

const git = (...args) => execFileSync('git', ['-C', root, ...args], { encoding: 'utf8' });
const repository = process.env.GITHUB_REPOSITORY || 'chyrp/docs';
const STATUS = { A: 'new', M: 'changed', D: 'removed' };

// images/<section>/<page>/<id>[.phone][.dark].webp
const pictures = git('diff', '--name-status', '--no-renames', `${values.base}...HEAD`, '--', 'images')
    .trim().split('\n').filter(Boolean)
    .map((line) => {
        const [status, file] = line.split('\t');
        const match = file.match(/^images\/([^/]+\/[^/]+)\/([^/.]+)((?:\.phone)?)(?:\.dark)?\.webp$/);
        return { status: STATUS[status[0]] || status, file, folder: match?.[1], id: match?.[2], light: match ? `${match[2]}${match[3]}.webp` : null };
    });

function pages(dir = root, found = []) {
    for (const name of readdirSync(dir)) {
        if (name.startsWith('.') || name.startsWith('_') || name == 'node_modules' || name == 'tools' || name == 'images') continue;
        const path = join(dir, name);
        if (statSync(path).isDirectory()) pages(path, found);
        else if (name.endsWith('.md') && dir != root) found.push(path.slice(root.length + 1));
        else if (name == 'index.md') found.push(name);
    }
    return found;
}

// The pages that show each changed picture, by the name of its light file.
const texts = Object.fromEntries(pages().map((page) => [page, readFileSync(join(root, page), 'utf8')]));
const shown = new Map();
for (const picture of pictures) {
    if (!picture.light) continue;
    const name = `images/${picture.folder}/${picture.light}`;
    for (const [page, text] of Object.entries(texts)) {
        if (!text.includes(name)) continue;
        if (!shown.has(page)) shown.set(page, new Set());
        shown.get(page).add(picture.id);
    }
}

const title = (page) => texts[page].match(/^title:\s*(.+)$/m)?.[1].trim().replace(/^(["'])(.*)\1$/, '$2') || page;
const failed = values.report && existsSync(values.report) ? JSON.parse(readFileSync(values.report, 'utf8')).failed : [];

const out = [];
const release = `https://github.com/chyrp/chyrp/releases/tag/v${version}`;
out.push(`Brings the docs to Chyrp [${version}](${release}): \`chyrp-version\` says ${version}, and the pictures that look different in it are retaken` +
         (values.run ? ` by [this run](${values.run}).` : '.'));
out.push('');

if (shown.size) {
    out.push('## Pages to read');
    out.push('');
    out.push(`Their screens changed. Read each against the pictures and Chyrp's [changelog](https://github.com/chyrp/chyrp/blob/v${version}/CHANGELOG.md), and fix what no longer matches:`);
    out.push('');
    for (const page of [...shown.keys()].sort())
        out.push(`- [ ] [${title(page)}](https://github.com/${repository}/blob/${values.branch}/${page}) (\`${page}\`): ${[...shown.get(page)].sort().map((id) => `\`${id}\``).join(', ')}`);
    out.push('');
}

out.push(`## Pictures`);
out.push('');
if (!pictures.length) out.push('No picture looks different.');
else {
    const count = (status) => pictures.filter((picture) => picture.status == status).length;
    const summary = ['changed', 'new', 'removed'].filter(count).map((status) => `${count(status)} ${status}`).join(', ');
    out.push(`<details><summary>${summary}</summary>`);
    out.push('');
    for (const picture of pictures) out.push(`- ${picture.status}: \`${picture.file}\``);
    out.push('');
    out.push('</details>');
}

if (failed.length) {
    out.push('');
    out.push('## Not taken');
    out.push('');
    out.push('These failed, so they show the earlier release or are missing. Fix their entries in `shots.yaml` and run the workflow on this branch:');
    out.push('');
    for (const failure of failed) out.push(`- \`${failure}\``);
}

process.stdout.write(out.join('\n') + '\n');
