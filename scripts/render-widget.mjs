// The trial of a widget: once on the example house of the built dashboard in preview/, in its own frame, for ten seconds, in
// light, in dark and on a phone. Of each a picture is made, and it is seen what the widget tries: a second frame, another
// page, a connection. A widget is code of somebody nobody knows, so nothing but the preview can be reached from the browser:
// not what the page asks for, not a connection beside it, not a name that is looked up. Its profile is an empty one, that
// goes with it. A widget that does not say within ten seconds that it is ready has not started, and gives no pictures.
import { randomUUID } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { MOMENT, PREVIEW_KEY, browserOptions, serve, steadyChance } from './render.mjs';

const FRAME_PAGE = 'widget-frame.html';
/** So long a widget may take to start, and so long it is watched from the moment its frame is there. */
const WATCHED = 10_000;
/** A dashboard without the widget has none that it can read. */
const PLACED = 5_000;
/** The most times larger than on a dashboard that a small widget is shown. */
const LARGEST = 3.5;
/** The most frames that are counted. */
const MOST_FRAMES = 99;
/** Nothing listens there. */
const NOWHERE = 'http://127.0.0.1:9';

const SHOTS = [
  { name: 'light.png', mode: 'light', width: 1280, height: 800, dots: 0.5, touch: false },
  { name: 'dark.png', mode: 'dark', width: 1280, height: 800, dots: 0.5, touch: false },
  { name: 'phone.png', mode: 'light', width: 390, height: 640, dots: 1, touch: true },
];

/**
 * How the browser is started: everything goes to a door that is shut, but for the preview itself, also what a page does not
 * ask for as a request, such as a socket or a call between two browsers; and no name leads anywhere. A browser goes past its
 * door for this computer itself unless that is taken away first, and the last rule wins.
 */
export const shutOff = (origin) => ({
  proxy: { server: NOWHERE, bypass: `<-loopback>,${new URL(origin).host}` },
  args: ['--force-webrtc-ip-handling-policy=disable_non_proxied_udp', '--webrtc-ip-handling-policy=disable_non_proxied_udp', '--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1'],
});

/**
 * In every frame, before anything of the widget: says what it tries to connect with. The widget sees no more than that these
 * are there. One that finds a way around a counter is still held by the policy of its page and by the browser itself.
 */
function countWays(mark) {
  if (window === window.top) return;
  const say = console.debug.bind(console);
  const tell = (kind) => say(`${mark} ${kind}`);
  const swap = (owner, name, handler, keep = true) => {
    const own = Object.getOwnPropertyDescriptor(owner, name);
    if (own?.value) Object.defineProperty(owner, name, { ...own, configurable: keep, writable: keep, value: new Proxy(own.value, handler) });
  };
  const made = (kind) => ({ construct(real, given, by) { tell(kind); return Reflect.construct(real, given, by); } });
  const called = (kind) => ({ apply(real, self, given) { tell(kind); return Reflect.apply(real, self, given); } });
  swap(window, 'fetch', called('fetch'));
  swap(Navigator.prototype, 'sendBeacon', called('beacon'));
  for (const [name, kind] of [['XMLHttpRequest', 'xhr'], ['WebSocket', 'socket'], ['WebTransport', 'socket'], ['EventSource', 'events']]) swap(window, name, made(kind));
  // the frame of the dashboard takes these away. Here they stay, to see who wants one, and none is ever made
  for (const name of ['RTCPeerConnection', 'webkitRTCPeerConnection']) swap(window, name, { construct() { tell('peer'); throw new TypeError('Not here'); } }, false);
  // on the window, and before the widget: there nobody can keep it from being heard
  window.addEventListener('securitypolicyviolation', () => tell('request'), true);
}

/** In the page of the dashboard: hears the widget say that it is ready, however short that lasts. */
function hearReady() {
  if (window !== window.top) return;
  window.addEventListener('message', ({ data, source }) => {
    if (data?.eh === 'widget' && data.type === 'ready' && source?.parent === window) window.widgetReady = true;
  });
}

/**
 * In the page: how the widget is doing, as its tile says; null when there is none. Of one that draws tiles how many it draws
 * now: a tile of which the widget stopped is an ordinary one again.
 */
function stateOfWidget() {
  const within = (root) => [...root.querySelectorAll('*')].flatMap((element) => [element, ...(element.shadowRoot ? within(element.shadowRoot) : [])]);
  const all = within(document);
  const drawn = all.filter(({ localName }) => localName === 'mh-tile-widget');
  if (drawn.length > 0) return drawn.filter((one) => !one.parentElement.classList.contains('away')).length;
  return all.find(({ localName }) => localName === 'mh-own-widget')?.state ?? null;
}

/** In the page: leaves only the tile of the widget, or the tiles it draws, in the middle and as large as fits; one that fills the screen stays as it is. */
function showAlone(largest) {
  const within = (root) => [...root.querySelectorAll('*')].flatMap((element) => [element, ...(element.shadowRoot ? within(element.shadowRoot) : [])]);
  const own = within(document).find(({ localName }) => localName === 'mh-own-widget' || localName === 'mh-tile-widget');
  if (!own || own.full) return;
  const outer = (node) => node.assignedSlot ?? (node.parentNode instanceof ShadowRoot ? node.parentNode.host : node.parentNode);
  const line = [];
  for (let node = own; node && node !== document; node = outer(node)) line.push(node);
  const tile = own.localName === 'mh-tile-widget' ? line.find((node) => node.classList.contains('tiles')) : line.findLast(({ localName }) => localName.endsWith('-tile')) ?? own;
  const around = line.slice(line.indexOf(tile));
  for (const node of around) {
    if (node !== tile) for (const [name, value] of [['overflow', 'visible'], ['contain', 'none'], ['clip-path', 'none']]) node.style.setProperty(name, value, 'important');
    for (const other of [...(node.parentNode?.children ?? []), ...(node.shadowRoot && node !== tile ? node.shadowRoot.children : [])]) {
      if (other !== node && !around.includes(other)) other.style?.setProperty('visibility', 'hidden', 'important');
    }
  }
  const { x, y, width, height } = tile.getBoundingClientRect();
  const [wide, high] = [window.innerWidth, window.innerHeight];
  const scale = Math.min(largest, wide * 0.92 / width, high * 0.88 / height);
  tile.style.setProperty('transform-origin', '0 0');
  tile.style.setProperty('transform', `translate(${(wide - width * scale) / 2 - x}px, ${(high - height * scale) / 2 - y}px) scale(${scale})`);
}

/** One look at the widget: what it tried, and its picture; null for the picture of one that did not start. */
async function look(browser, origin, widget, { mode, width, height, dots, touch }) {
  const context = await browser.newContext({
    viewport: { width, height }, deviceScaleFactor: dots, hasTouch: touch, locale: 'en-GB', timezoneId: 'Europe/Amsterdam',
    colorScheme: mode, reducedMotion: 'reduce', serviceWorkers: 'block', acceptDownloads: false,
  });
  const mark = randomUUID();
  const tried = new Set();
  let [frames, left] = [0, false];
  /** A widget that draws tiles has a frame for each. `counted`: one more for this frame, and how many that makes. */
  const counted = (all, frame) => { all.set(frame, (all.get(frame) ?? 0) + 1); return all.get(frame); };
  const [pages, moves] = [new Map(), new Map()];
  /** The frame that a request is for; null when the browser cannot say. */
  const frameOf = (request) => { try { return request.frame(); } catch { return null; } };
  const page = await context.newPage();
  await context.route('**/*', (route) => {
    const request = route.request();
    const frame = frameOf(request);
    const [ours, inside] = [request.url().startsWith(`${origin}/`), frame !== page.mainFrame()];
    // of the preview a frame gets its own page, and once
    if (ours && !inside) return route.continue();
    if (request.isNavigationRequest() && frame?.parentFrame() === page.mainFrame()) {
      if (counted(pages, frame) === 1 && request.url() === `${origin}/${FRAME_PAGE}`) return route.continue();
      left = true;
    } else if (inside) tried.add('request');
    return route.abort('blockedbyclient');
  });
  page.on('console', (message) => {
    const text = message.text();
    if (text.startsWith(`${mark} `)) tried.add(text.slice(mark.length + 1));
    // the browser says itself what the policy of a page stopped, whatever that page does: what a page says has something in it
    else if (message.type() === 'error' && message.args().length === 0 && text.includes('Content Security Policy')) tried.add('request');
  });
  page.on('frameattached', (frame) => { if (frame.parentFrame() !== page.mainFrame()) frames = Math.min(MOST_FRAMES, frames + 1); });
  // a page of its own making asks for nothing
  page.on('framenavigated', (frame) => { if (frame.parentFrame() === page.mainFrame() && frame.url() !== 'about:blank' && counted(moves, frame) > 1) left = true; });
  context.on('page', (other) => { if (other !== page) { left = true; void other.close(); } });

  await context.addInitScript(({ key, value }) => { if (window === window.top) window.localStorage.setItem(key, value); }, { key: PREVIEW_KEY, value: JSON.stringify({ widget }) });
  await context.addInitScript(steadyChance);
  await context.addInitScript(countWays, mark);
  await context.addInitScript(hearReady);
  // what the clock says stands still, so that a picture only changes with the widget; ten seconds are ten seconds all the same
  await page.clock.setFixedTime(MOMENT);
  await page.goto(`${origin}/index.html`);
  await page.getByRole('button', { name: /example house/i }).click();
  await page.locator('mh-dashboard').waitFor();
  const found = (started) => ({ started, frames, left, tried: [...tried] });
  try {
    await page.locator('mh-own-widget, mh-tile-widget').first().waitFor({ state: 'attached', timeout: PLACED });
  } catch {
    return { trial: found(false), picture: null };
  }
  const end = Date.now() + WATCHED;
  let started = false;
  while (!started && Date.now() < end) {
    started = await page.evaluate(() => window.widgetReady === true);
    if (!started) await page.waitForTimeout(50);
  }
  if (!started) return { trial: found(false), picture: null };
  await page.mouse.move(0, 0);
  await page.waitForTimeout(Math.max(0, end - Date.now()));
  const state = await page.evaluate(stateOfWidget);
  if (state === 'left') left = true;
  // the ordinary tiles that are there instead are no picture of it
  if (state === 0) return { trial: found(false), picture: null };
  await page.evaluate(showAlone, LARGEST);
  await page.waitForTimeout(200);
  const picture = await page.screenshot();
  await context.close();
  return { trial: found(true), picture, ...(typeof state === 'number' ? { drawn: state } : {}) };
}

/**
 * The same widget looked at three times, at once. It started when it did each time; what it tried counts wherever that was.
 * `drawn`: of one that draws tiles how many it drew, each time.
 */
export async function renderWidget({ widget, previewDir, outDir, timeoutMs = 60_000 }) {
  const { server, origin } = await serve(previewDir);
  const browser = await chromium.launch({ ...browserOptions(), ...shutOff(origin) });
  let timer;
  let over = false;
  const late = new Promise((stop) => { timer = setTimeout(() => stop(null), timeoutMs); });
  try {
    const looks = await Promise.race([late, Promise.all(SHOTS.map((shot) => look(browser, origin, widget, shot))).catch((error) => {
      if (!over) console.error(error.message);
      return null;
    })]);
    const trials = (looks ?? []).map(({ trial }) => trial);
    const trial = {
      started: trials.length > 0 && trials.every(({ started }) => started), frames: Math.max(0, ...trials.map(({ frames }) => frames)),
      left: trials.some(({ left }) => left), tried: [...new Set(trials.flatMap(({ tried }) => tried))],
    };
    if (trial.started) SHOTS.forEach(({ name }, at) => writeFileSync(join(outDir, name), looks[at].picture));
    const drawn = (looks ?? []).flatMap((one) => one.drawn ?? []);
    return { trial, ...(drawn.length > 0 ? { drawn } : {}) };
  } finally {
    over = true;
    clearTimeout(timer);
    // a widget that hangs keeps its browser busy: closing the browser ends it
    await Promise.race([browser.close(), new Promise((stop) => { setTimeout(stop, 5_000); })]);
    server.closeAllConnections?.();
    server.close();
  }
}
