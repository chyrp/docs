/*
 * Takes one manifest entry's picture at one width in one colour scheme, and
 * writes it as lossless WebP if its pixels differ from the file there.
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import sharp from 'sharp';

export const WIDTHS = {
    desktop: { viewport: { width: 1280, height: 800 }, isMobile: false, hasTouch: false },
    phone: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
};

const MASK_COLOR = '#8a8f98';

// One colour for marks in every picture, clear on light and dark pages alike.
const MARK_COLOR = '#f76707';

/* images/<section>/<page>/<id>[.phone][.dark].webp */
export function filename(entry, width, scheme) {
    return `images/${entry.page}/${entry.id}${width == 'phone' ? '.phone' : ''}${scheme == 'dark' ? '.dark' : ''}.webp`;
}

async function step(page, action) {
    const [[verb, value]] = Object.entries(action);
    const one = (selector) => page.locator(selector).first();

    switch (verb) {
        case 'click':
        case 'menu':
            return one(value).click();
        case 'hover':
            return one(value).hover();
        case 'check':
            return one(value).check();
        case 'uncheck':
            return one(value).uncheck();
        case 'fill':
            for (const [selector, text] of Object.entries(value)) await one(selector).fill(String(text));
            return;
        case 'select':
            for (const [selector, option] of Object.entries(value)) await one(selector).selectOption(String(option));
            return;
        case 'press':
            if (typeof value == 'string') return page.keyboard.press(value);
            for (const [selector, key] of Object.entries(value)) await one(selector).press(key);
            return;
        case 'scroll':
            if (typeof value == 'number') return page.evaluate((y) => window.scrollTo(0, y), value);
            return one(value).scrollIntoViewIfNeeded();
        case 'wait':
            if (typeof value == 'number') return page.waitForTimeout(value);
            return one(value).waitFor({ state: 'visible' });
        case 'blur':
            return page.evaluate(() => document.activeElement?.blur());
        default:
            throw new Error(`Unknown step "${verb}".`);
    }
}

/*
 * Draws rings around the marks, each with its number beside it (`at`: left,
 * right, top, bottom, top-left or top-right of the ring), and plain rings
 * around the highlights.
 */
async function draw(page, marks, highlights) {
    const missing = await page.evaluate(({ marks, highlights, accent }) => {
        const layer = document.createElement('div');
        layer.id = 'chyrp-shots-marks';
        layer.style.cssText = 'position:absolute;left:0;top:0;width:0;height:0;z-index:2147483647;pointer-events:none';
        document.body.append(layer);

        const missing = [];
        const size = 26;
        const ring = (selector, number, at) => {
            const element = document.querySelector(selector);
            if (!element) return missing.push(selector);
            const box = element.getBoundingClientRect();
            const gap = 4;
            const left = box.left + scrollX - gap, top = box.top + scrollY - gap;
            const width = box.width + 2 * gap, height = box.height + 2 * gap;
            const outline = document.createElement('div');
            outline.style.cssText = `position:absolute;box-sizing:border-box;border:3px solid ${accent};border-radius:8px;` +
                `left:${left}px;top:${top}px;width:${width}px;height:${height}px;` +
                'box-shadow:0 0 0 2px rgba(255,255,255,.85)';
            layer.append(outline);
            if (number === undefined) return;

            const middle = { x: left + width / 2 - size / 2, y: top + height / 2 - size / 2 };
            const place = {
                left: [left - size - 6, middle.y],
                right: [left + width + 6, middle.y],
                top: [middle.x, top - size - 6],
                bottom: [middle.x, top + height + 6],
                'top-left': [left - size / 2, top - size / 2],
                'top-right': [left + width - size / 2, top - size / 2],
            }[at];
            const badge = document.createElement('div');
            badge.textContent = number;
            badge.style.cssText = `position:absolute;box-sizing:border-box;width:${size}px;height:${size}px;border-radius:50%;` +
                `left:${Math.max(2, place[0])}px;top:${Math.max(2, place[1])}px;` +
                `background:${accent};color:#fff;border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.35);` +
                'font:700 13px/22px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;text-align:center';
            layer.append(badge);
        };

        highlights.forEach((selector) => ring(selector));
        marks.forEach((mark, index) => ring(mark.selector, index + 1, mark.at));
        return missing;
    }, { marks, highlights, accent: MARK_COLOR });

    if (missing.length) throw new Error(`Nothing to mark at ${missing.join(', ')}.`);
}

/*
 * The box around every element of `selectors` and the marks drawn on the page,
 * in page coordinates, with `padding`.
 */
async function area(page, selectors, padding) {
    const box = await page.evaluate((selectors) => {
        let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
        const missing = [];
        for (const selector of selectors) {
            const element = document.querySelector(selector);
            if (!element) {
                missing.push(selector);
                continue;
            }
            const box = element.getBoundingClientRect();
            left = Math.min(left, box.left + scrollX);
            top = Math.min(top, box.top + scrollY);
            right = Math.max(right, box.right + scrollX);
            bottom = Math.max(bottom, box.bottom + scrollY);
        }
        for (const mark of document.querySelectorAll('#chyrp-shots-marks > *')) {
            const box = mark.getBoundingClientRect();
            left = Math.min(left, box.left + scrollX);
            top = Math.min(top, box.top + scrollY);
            right = Math.max(right, box.right + scrollX);
            bottom = Math.max(bottom, box.bottom + scrollY);
        }
        const doc = document.documentElement;
        return { missing, left, top, right, bottom,
                 width: Math.max(doc.scrollWidth, doc.clientWidth), height: Math.max(doc.scrollHeight, doc.clientHeight) };
    }, selectors);

    if (box.missing.length) throw new Error(`Nothing to crop at ${box.missing.join(', ')}.`);
    if (box.right <= box.left || box.bottom <= box.top) throw new Error(`${selectors.join(', ')} isn't visible.`);

    const x = Math.max(0, Math.floor(box.left - padding));
    const y = Math.max(0, Math.floor(box.top - padding));
    return {
        x, y,
        width: Math.min(box.width, Math.ceil(box.right + padding)) - x,
        height: Math.min(box.height, Math.ceil(box.bottom + padding)) - y,
    };
}

async function pixels(input) {
    const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    return { data, width: info.width, height: info.height };
}

async function same(png, file) {
    if (!existsSync(file)) return false;
    const [a, b] = await Promise.all([pixels(png), pixels(readFileSync(file))]);
    return a.width == b.width && a.height == b.height && a.data.equals(b.data);
}

/*
 * A browser context on the site: its fixed address, the frozen clock, no
 * colour scheme stored by an earlier visit, and nothing from the network.
 */
export async function open(site, options = {}) {
    const context = await site.browser.newContext({
        baseURL: site.address,
        locale: 'en-US',
        timezoneId: 'UTC',
        reducedMotion: 'reduce',
        ...options,
    });

    await context.clock.setFixedTime(site.time);
    await context.addInitScript(() => {
        try {
            localStorage.removeItem('chyrp-admin-theme');
            localStorage.removeItem('stardust-theme');
        } catch {
            // No storage on this page.
        }
        // Chyrp 2.17.0 and older shipped with DEBUG on, which shows the admin a panel of database queries.
        document.addEventListener('DOMContentLoaded', () => {
            const style = document.createElement('style');
            style.textContent = '#debug { display: none !important; }';
            document.head.append(style);
            // jQuery's effects count time with the frozen clock and would never end.
            if (window.jQuery) window.jQuery.fx.off = true;
        });
    });
    await context.route('**/*', site.route);
    return context;
}

/*
 * Opens a fresh page for the entry and takes its picture. `site` holds the
 * browser, address, fixed time, logins and the installer's result page.
 * Returns "new", "changed" or "same".
 */
export async function capture(site, entry, width, scheme, root) {
    const context = await open(site, {
        ...WIDTHS[width],
        deviceScaleFactor: 2,
        colorScheme: scheme,
        storageState: site.logins[entry.as],
    });

    try {
        if (entry.stage == 'installed') {
            await context.route('**/install.php', (route) =>
                route.fulfill({ status: 200, contentType: 'text/html; charset=UTF-8', body: site.installed }));
        }

        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', (error) => errors.push(String(error)));
        page.setDefaultTimeout(15000);

        const response = await page.goto(entry.url, { waitUntil: 'networkidle' });
        if (!response || response.status() >= 400) throw new Error(`${entry.url} answered ${response ? response.status() : 'nothing'}.`);

        for (const action of entry.steps) await step(page, action);
        await page.waitForLoadState('networkidle');
        await page.evaluate(() => document.fonts.ready);
        await page.evaluate(() => document.activeElement?.blur());
        await draw(page, entry.mark, entry.highlight);

        const options = {
            type: 'png',
            animations: 'disabled',
            caret: 'hide',
            scale: 'device',
            mask: entry.mask.map((selector) => page.locator(selector)),
            maskColor: MASK_COLOR,
        };

        if (entry.shot == 'full') options.fullPage = true;
        if (entry.shot == 'element' || entry.shot == 'area') {
            options.fullPage = true;
            options.clip = entry.clip || await area(page, entry.selectors, entry.padding);
        }

        // A page may still be settling (fonts, scripts that measure the layout): take it
        // again until two pictures in a row are the same.
        let png = await page.screenshot(options);
        for (let attempt = 0; ; attempt++) {
            await page.waitForTimeout(250);
            const again = await page.screenshot(options);
            if (again.equals(png)) break;
            png = again;
            if (attempt == 5) throw new Error("The page didn't stop changing.");
        }
        if (errors.length) throw new Error(`The page had script errors: ${errors.join('; ')}`);

        const file = filename(entry, width, scheme);
        const path = `${root}/${file}`;
        if (await same(png, path)) return 'same';
        const existed = existsSync(path);
        mkdirSync(dirname(path), { recursive: true });
        writeFileSync(path, await sharp(png).webp({ lossless: true, effort: 6 }).toBuffer());
        return existed ? 'changed' : 'new';
    } finally {
        await context.close();
    }
}
