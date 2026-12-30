// After a merge: the front page made anew from every theme in themes/ and every widget in widgets/, committed by the bot on
// main, and the open forms of what is in the gallery closed with where it is now. One at a time; a push that is refused
// because main moved fetches the newest and tries again.
//
//   node scripts/front-page.mjs
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { GALLERY_URL, frontPage, newestFirst, recheck, recheckWidget } from '../check/check.mjs';
import { asBot } from './pull-request.mjs';
import { run as runFor } from './run.mjs';

const PAGES = ['README.md', 'README.nl.md'];
const FOLDER = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
/** The pictures of a widget, each with its size. */
export const WIDGET_PICTURES = Object.freeze({ 'light.png': { width: 640, height: 400 }, 'dark.png': { width: 640, height: 400 }, 'phone.png': { width: 390, height: 640 } });

/** Every theme in the gallery the check still takes; anything else is left off the front page. */
export function themesIn(root) {
  const base = join(root, 'themes');
  if (!existsSync(base)) return [];
  return readdirSync(base, { withFileTypes: true }).filter((entry) => entry.isDirectory() && FOLDER.test(entry.name)).flatMap((entry) => {
    const path = join(base, entry.name, 'theme.json');
    const pack = existsSync(path) ? recheck(readFileSync(path, 'utf8')) : null;
    if (pack === null) console.warn(`left off the front page: themes/${entry.name}`);
    return pack === null ? [] : [{ folder: entry.name, pack }];
  });
}

/** Every widget in the gallery that is to the letter what the check writes, in the folder of its own id with all its pictures, the newest first; anything else is left out. */
export function widgetsIn(root) {
  const base = join(root, 'widgets');
  if (!existsSync(base)) return [];
  return readdirSync(base, { withFileTypes: true }).filter((entry) => entry.isDirectory()).flatMap(({ name }) => {
    const has = (file) => existsSync(join(base, name, file));
    const [widget, check] = ['widget.json', 'check.json'].map((file) => (has(file) ? readFileSync(join(base, name, file), 'utf8') : ''));
    const read = recheckWidget(widget, check);
    if (read?.widget.id === name && Object.keys(WIDGET_PICTURES).every(has)) return [{ folder: name, ...read }];
    console.warn(`left out of the gallery: widgets/${name}`);
    return [];
  }).sort(newestFirst);
}

/** Writes both front pages; whether anything changed. */
export function buildFrontPage(root) {
  const [themes, widgets] = [themesIn(root), widgetsIn(root)];
  let changed = false;
  for (const [name, lang] of [[PAGES[0], 'en'], [PAGES[1], 'nl']]) {
    const path = join(root, name);
    const text = frontPage(themes, lang, widgets);
    if (existsSync(path) && readFileSync(path, 'utf8') === text) continue;
    writeFileSync(path, text);
    changed = true;
  }
  return changed;
}

/** The numbers of the open forms with this label; none when the answer is no list of forms. */
function openForms(run, label) {
  let open = [];
  try {
    open = JSON.parse(run('gh', ['issue', 'list', '--label', label, '--state', 'open', '--limit', '500', '--json', 'number']) || '[]');
  } catch {
    return new Set();
  }
  return new Set((Array.isArray(open) ? open : []).map((issue) => issue?.number).filter((number) => Number.isSafeInteger(number) && number > 0));
}

/**
 * The open forms of what is in the gallery: a theme has the number of its form at the end of its folder, a widget with what
 * was found of it. Read from all folders, not from what this push added, so a form that a skipped run left open is closed by
 * the next.
 */
function formsToClose(run, root) {
  const themes = themesIn(root).map(({ folder }) => [Number(/-(\d+)$/.exec(folder)?.[1] ?? 0), `themes/${folder}`]);
  const widgets = widgetsIn(root).map(({ folder, check }) => [check.issue, `widgets/${folder}`]);
  return [['theme-submission', themes], ['widget-submission', widgets]].flatMap(([label, places]) => {
    if (places.length === 0) return [];
    const open = openForms(run, label);
    return places.filter(([number]) => open.has(number));
  });
}

export function publishFrontPage({ root, run = runFor, attempts = 3 }) {
  asBot(run);
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    buildFrontPage(root);
    if (run('git', ['status', '--porcelain', '--', ...PAGES]).trim() === '') break;
    run('git', ['add', '--', ...PAGES]);
    run('git', ['commit', '-m', 'Front page: the themes and widgets there are']);
    try {
      run('git', ['push', 'origin', 'HEAD:main']);
      break;
    } catch (error) {
      if (attempt === attempts) throw error;
      run('git', ['pull', '--rebase', 'origin', 'main']);
    }
  }
  for (const [number, place] of formsToClose(run, root)) {
    run('gh', ['issue', 'close', String(number), '--comment', `Added to the gallery / Toegevoegd aan de galerij: ${GALLERY_URL}/tree/main/${place}`]);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    publishFrontPage({ root: process.cwd() });
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
