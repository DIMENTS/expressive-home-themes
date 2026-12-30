// The previews of a theme: the example house of the built dashboard in preview/, with the theme as the theme of this
// browser, light and dark, 1280 by 800 made 640 by 400. Only the preview itself can be reached; everything else is
// refused. A page that does not finish in time is stopped, and the theme refused.
//
// So is one that draws an ordinary tile so that it looks like an alarm, or gives most of them the colours of one where the
// app itself does not: the whole dashboard is looked over. With own CSS that is done on every screen that the CSS tells
// apart, at every sixth of what moves, and as it is for somebody who wants less motion; and so it is with templates, icons
// and colours that follow the home, once they are allowed. Not seen are a tile that somebody points at, what a tile is that
// the example house does not have, a template that the theme draws no kind of tile with, what is there for less than that
// sixth, and what a device that draws sparingly makes of it: of those the check of the text knows the colours that are
// written, and nothing of what comes between them. And what follows the home is only seen as it is at one moment: a morning
// in autumn, in the weather and with the lamps of the example house. For every other the check of the text works the colours
// out, and holds the own CSS against them.
import { createReadStream, existsSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';
import { chromium } from 'playwright';
import { alarmColours, alarmWords, askedOf, followsLamp, templatesAlone } from '../check/check.mjs';
import { alarmShares, alarmTiles, mostAlarmTiles } from './alarm-look.mjs';
import { readPng } from './png.mjs';
import { screensFor } from './screens.mjs';
export { pngSize } from './png.mjs';

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css',
  '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json', '.webmanifest': 'application/manifest+json',
};
/** Where the preview reads what to show, a theme or a whole package as it is stored (theme-gallery-src/preview/seed.ts). */
export const PREVIEW_KEY = 'gallery.preview';
/** Always the same moment, however long the computer takes, so a picture only changes when the theme does. */
export const MOMENT = Date.parse('2026-11-24T10:08:00Z');
/** How long the dashboard is there on a picture, and how much longer for every other screen it is shown on, in ms. */
const SETTLED = 2500;
const LONGER = 1000;

/** In a page: the example house varies its readings by chance, and here that is always the same chance. */
export function steadyChance() {
  let state = 0x2f6b1d3;
  Math.random = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 2 ** 32;
  };
}

/** Serves one folder on a free port of this computer, and nothing outside it. */
export function serve(folder) {
  const root = resolve(folder);
  const server = createServer((request, response) => {
    let path;
    try {
      path = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
    } catch {
      response.writeHead(400).end();
      return;
    }
    const file = resolve(join(root, path.endsWith('/') ? `${path}index.html` : path));
    if ((file !== root && !file.startsWith(root + sep)) || !existsSync(file) || !statSync(file).isFile()) {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-store' });
    createReadStream(file).pipe(response);
  });
  return new Promise((done) => {
    server.listen(0, '127.0.0.1', () => done({ server, origin: `http://127.0.0.1:${server.address().port}` }));
  });
}

/**
 * In the page: every tile that is seen, with its icon, where it stands on the whole of it. What is an alarm the dashboard
 * says itself. What own CSS moves is held, everything that moves alike at another moment, so that one look has many of them.
 * `rounds`: after how many every moment was there of what lies beneath the tiles, or with `each` of all that moves. `moving`:
 * how many motions there are, and `begun`: how many of those were not held at this moment yet. `words`: those for an alarm
 * that a template writes itself.
 */
function tilesOnPage({ round = 0, turn = 0, each = false, words = [] }) {
  const seen = (element) => element.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  const placeOf = (element) => {
    const { x, y, width, height } = element.getBoundingClientRect();
    return { x: x + window.scrollX, y: y + window.scrollY, width, height };
  };
  const within = (root) => [...root.querySelectorAll('*')].flatMap((element) => [element, ...(element.shadowRoot ? within(element.shadowRoot) : [])]);
  const everything = within(document);
  const tiles = everything.filter((element) => /^mh-[a-z-]+-tile$/.test(element.localName) && element.shadowRoot);
  const motions = [document, ...everything.flatMap((element) => element.shadowRoot ?? [])].flatMap((root) => root.getAnimations());
  for (const motion of motions) if (motion instanceof CSSTransition) motion.finish();
  const onTile = (node) => !!node && (tiles.includes(node) || onTile(node.parentNode ?? node.host));
  // the names the app gives to the keyframes of own CSS and of templates: it has none like them itself
  const own = motions.filter(({ animationName }) => /^(k[a-z0-9]+[-_]|tpl-)/.test(animationName ?? ''));
  let rounds = 1;
  let begun = 0;
  for (const alike of Map.groupBy(own, ({ animationName }) => animationName).values()) {
    alike.forEach((motion, at) => {
      const { delay, duration, direction } = motion.effect.getComputedTiming();
      // every sixth of its round, and where its own steps are: the last just before it begins again
      const steps = motion.effect.getKeyframes().map(({ computedOffset }) => Math.min(direction.includes('reverse') ? 1 - computedOffset : computedOffset, 0.999));
      const moments = [...new Set([0, 1, 2, 3, 4, 5].map((part) => part / 6).concat(steps))];
      const moment = delay + duration * moments[(turn + at + round) % moments.length];
      if (motion.playState !== 'paused' || Math.abs(motion.currentTime - moment) > 1) begun += 1;
      motion.pause();
      motion.currentTime = moment;
      if (each || !onTile(motion.effect.target)) rounds = Math.max(rounds, moments.length);
    });
  }
  /** What a template draws on a tile: its face, and every block in it, with null for one that own CSS hides, so that the others keep their numbers. */
  const blocksOf = (element) => {
    const face = element.shadowRoot.querySelector('mh-template-face')?.shadowRoot;
    return face && [...face.querySelectorAll('[part~="tpl"], [part~="block"]')].map((block) => (seen(block) ? {
      box: placeOf(block), says: block.matches('[part~="block-chip"]') && words.some((word) => block.textContent.includes(word)),
    } : null));
  };
  const places = tiles.map((element, at) => {
    const icon = [...element.shadowRoot.querySelectorAll('[part~="tile-icon"]')].find(seen);
    // by its number, which stays the same whatever own CSS makes of its words
    return seen(element) && { name: `${element.localName} ${at + 1}`, danger: element.getAttribute('state') === 'danger', box: placeOf(element), icon: icon ? placeOf(icon) : null, blocks: blocksOf(element) };
  });
  return { tiles: places.filter(Boolean), rounds, moving: own.length, begun };
}

/**
 * A picture of the whole dashboard, also below the screen, with a dot for every pixel of the page; null when it cannot be
 * read. `parts`: one screen after another, which leaves the page as it is. For all of it at once Chromium forgets that the
 * screen is touched, and makes it a single dot for a moment.
 */
async function pictureOf(page, parts) {
  const take = async (more) => readPng(await page.screenshot({ scale: 'css', ...more }));
  if (!parts) return take({ fullPage: true });
  const { width, height, step } = await page.evaluate(() => ({ width: window.innerWidth, height: document.documentElement.scrollHeight, step: window.innerHeight }));
  const pixels = new Uint8Array(width * height * 4);
  for (let to = 0; to < height; to += step) {
    const top = await page.evaluate((y) => {
      window.scrollTo({ top: y, behavior: 'instant' });
      return Math.round(window.scrollY);
    }, to);
    const part = await take({});
    if (part?.width !== width) return null;
    pixels.set(part.pixels.subarray(0, (height - top) * width * 4), top * width * 4);
  }
  return { width, height, pixels };
}

/** The whole dashboard and the tiles on it; with `moves` null where nothing of a theme moves. That it cannot be measured is no answer. */
async function wholeOf(page, touch, { moves = false, ...moment } = {}) {
  const { tiles, rounds, moving } = await page.evaluate(tilesOnPage, moment);
  if (moves && moving === 0) return null;
  let whole = await pictureOf(page, touch);
  // what only moves on some screens may have begun anew while there was no such screen, and then it is at another moment
  if (!touch && moving > 0 && (await page.evaluate(tilesOnPage, moment)).begun > 0) whole = await pictureOf(page, true);
  if (whole === null || tiles.length === 0) throw new Error('The dashboard cannot be measured');
  return { whole, tiles, rounds };
}

/** A page of its own with the dashboard in a theme, as the pictures show it. `lamp`: with a lamp on that gives a colour. */
async function opened(browser, origin, { file, mode, allowed, lamp, touch, blocked, csp }) {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 }, deviceScaleFactor: 0.5, locale: 'en-GB', timezoneId: 'Europe/Amsterdam',
    colorScheme: mode, reducedMotion: 'reduce', hasTouch: touch, serviceWorkers: 'block',
  });
  await context.route('**/*', (route) => {
    const url = route.request().url();
    if (url.startsWith(`${origin}/`)) return route.continue();
    blocked.push(url);
    return route.abort('blockedbyclient');
  });
  await context.addInitScript(({ key, value }) => { window.localStorage.setItem(key, value); }, { key: PREVIEW_KEY, value: JSON.stringify({ theme: file, mode, allowed, lamp }) });
  const page = await context.newPage();
  page.on('console', (message) => { if (/Content.Security.Policy/i.test(message.text())) csp.push(message.text()); });
  // what comes along with a theme takes its time to come in, so the clock goes on until the app is there; from then on it
  // stands still but for what it is told to run
  await page.clock.install({ time: MOMENT - 3_600_000 });
  await page.goto(`${origin}/index.html`);
  const house = page.getByRole('button', { name: /example house/i });
  await house.waitFor();
  await page.clock.pauseAt(MOMENT);
  await page.evaluate(steadyChance);
  await house.click();
  await page.locator('mh-dashboard').waitFor();
  await page.mouse.move(0, 0);
  await page.clock.runFor(SETTLED);
  // what moves has arrived
  await page.waitForTimeout(1500);
  return page;
}

/** Shows the same dashboard as another screen has it; `turn`: how many looks came before it, so that a theme and the same without its CSS are there at one moment. */
async function showOn(page, { width, height, scheme, contrast }, { mode, moves, turn }) {
  await page.setViewportSize({ width, height });
  await page.emulateMedia({ colorScheme: scheme ?? mode, contrast, reducedMotion: moves ? 'no-preference' : 'reduce' });
  const left = MOMENT + SETTLED + (turn + 1) * LONGER - await page.evaluate(() => Date.now());
  // in two parts: what the dashboard measures of itself can change it once more
  for (const part of [left - LONGER / 2, LONGER / 2]) {
    await page.clock.runFor(part);
    await page.waitForTimeout(100);
  }
}

/** The same theme with its colours and values alone, and with no more than its style and its main colour: as the app itself has it. */
const bareOf = ({ css, live, templates, files, embedded, ...file }) => file;
const appOf = ({ css, values, live, templates, files, embedded, ...file }) => file;

/**
 * How a browser is started for what somebody sent in: in its own sandbox, so that a page that breaks out of the browser still has
 * nothing of the computer. Where it cannot have one it does not start. Only the user that may do everything, as within a
 * container, gets one without: there it never can, and nothing of a stranger is tried there.
 */
export const browserOptions = (user = process.getuid?.()) => ({ chromiumSandbox: user !== 0, ...(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {}) });

/**
 * Light and dark pictures of a theme, and with `allowed` a third after allowing all its CSS and what came along with it: in
 * dark, and in light it is only looked over. `file`: the theme or the whole package, as it is stored. Refused where an
 * ordinary tile looks like an alarm on one of them, or on another screen; `seen` says where that is.
 */
export async function renderTheme({ file, previewDir, outDir, allowed, timeoutMs = 120_000 }) {
  const { server, origin } = await serve(previewDir);
  const browser = await chromium.launch({ ...browserOptions() });
  const blocked = [];
  const csp = [];
  const shots = [
    { name: 'light.png', mode: 'light', allowed: false },
    { name: 'dark.png', mode: 'dark', allowed: false },
    ...(allowed ? [{ name: 'allowed.png', mode: 'dark', allowed: true }, { name: null, mode: 'light', allowed: true }] : []),
  ];
  const words = allowed ? alarmWords(file) : [];
  /** Once an alarm is seen the other need not look any further. */
  let done = false;

  /** Makes one of the pictures, and looks the dashboard over in that way. */
  const work = async ({ name, mode, allowed: yes }) => {
    const colours = alarmColours(file, mode);
    const asked = askedOf(file, yes);
    const screens = screensFor(asked);
    const lamp = yes && followsLamp(file);
    // without them there is nothing to hold beside what templates draw
    const beside = yes && file.templates ? [templatesAlone] : [];
    // what lies beneath a motion is there for whoever wants less of it, before it begins and once it has ended
    const motions = yes && asked?.moves ? [false, true] : [false];
    for (const touch of [false, true]) {
      const own = screens.filter((screen) => screen.touch === touch);
      if (own.length === 0 || done) continue;
      const page = await opened(browser, origin, { file, mode, allowed: yes, lamp, touch, blocked, csp });
      if (name !== null && !touch) writeFileSync(join(outDir, name), await page.screenshot());
      const others = new Map();
      const looks = own.flatMap((screen) => motions.map((moves) => ({ screen, moves })));
      for (const [turn, { screen, moves }] of looks.entries()) {
        if (asked !== null) await showOn(page, screen, { mode, moves, turn });
        const known = new Map();
        /** How the same tiles are without some of the theme, on the same screen. */
        const sharesWithout = async (without) => {
          if (!others.has(without)) others.set(without, await opened(browser, origin, { file: without(file), mode, allowed: without === templatesAlone, lamp, touch, blocked, csp }));
          if (!known.has(without)) {
            if (asked !== null) await showOn(others.get(without), screen, { mode, moves: false, turn });
            const { whole, tiles } = await wholeOf(others.get(without), touch, { words });
            known.set(without, alarmShares(whole, tiles, colours));
          }
          return known.get(without);
        };
        for (let round = 0, rounds = 1; round < rounds && !done; round += 1) {
          const drawn = await wholeOf(page, touch, { moves, round, turn, each: screen === screens[0], words });
          // it is as it was standing still
          if (drawn === null) break;
          rounds = drawn.rounds;
          const look = (judge, before = []) => judge(drawn.whole, drawn.tiles, colours, before);
          if (look(alarmTiles).length === 0) continue;
          /** What still looks like one beside the same tiles without some of the theme: each of those is only asked for where that says something. */
          const left = async (judge, ...ways) => {
            const before = [];
            let names = look(judge);
            for (const without of ways) {
              if (names.length === 0) break;
              before.push(...await sharesWithout(without));
              names = look(judge, before);
            }
            return names;
          };
          let tiles = asked === null ? [] : await left(alarmTiles, bareOf, ...beside);
          if (tiles.length === 0) tiles = await left(mostAlarmTiles, appOf, ...beside);
          if (tiles.length === 0) continue;
          done = true;
          return { mode, allowed: yes, screen: { width: screen.width, height: screen.height, touch }, tiles };
        }
      }
      await Promise.all([page, ...others.values()].map((one) => one.context().close()));
    }
    return null;
  };

  /** Two at a time, for much of the time is waiting: first without a yes, then after one. */
  const everything = async () => {
    for (const some of [shots.slice(0, 2), shots.slice(2)]) {
      const seen = (await Promise.all(some.map(work))).find((one) => one !== null);
      if (seen) return seen;
    }
    return null;
  };

  let timer;
  const late = new Promise((stop) => { timer = setTimeout(() => stop('late'), timeoutMs); });
  try {
    const seen = await Promise.race([everything().catch((error) => {
      // what the sender reads only says that it stopped; that a page ends with its browser is no news
      if (!done) console.error(error.message);
      return 'failed';
    }), late]);
    if (seen === 'failed' || seen === 'late') return { ok: false, reason: 'no-pictures' };
    if (seen !== null) return { ok: false, reason: 'drawn-alarm', seen };
    return { ok: true, pictures: shots.flatMap(({ name }) => name ?? []), blocked, csp };
  } finally {
    done = true;
    clearTimeout(timer);
    // a page that hangs keeps its browser busy: closing the browser ends it
    await Promise.race([browser.close(), new Promise((stop) => { setTimeout(stop, 5_000); })]);
    server.closeAllConnections?.();
    server.close();
  }
}
