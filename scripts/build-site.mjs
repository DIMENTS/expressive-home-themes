// Builds the static theme gallery website into dist-site/ (or a given directory).
// Only public assets, catalog.json, and the pictures and JSON files of verified themes and widgets are copied.
//
//   node scripts/build-site.mjs [outDir]
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { catalogEntry, widgetEntry } from '../check/check.mjs';
import { WIDGET_PICTURES, themesIn, widgetsIn } from './front-page.mjs';

const SITE_FILES = ['index.html', 'gallery.css', 'gallery.js', 'widgets.js', 'favicon.svg'];
const FOLDER = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_RE = /\*\*Added \/ Toegevoegd\*\*\s+(\d{4}-\d{2}-\d{2})/;
const DESC_RE = /^>\s+(.+)$/m;

const numberOf = (folder) => Number(/-(\d+)$/.exec(folder)?.[1] ?? 0);

function readMeta(readmePath) {
  if (!existsSync(readmePath)) return { date: '', description: '' };
  const text = readFileSync(readmePath, 'utf8');
  const head = text.split(/^##\s+Share code/m)[0] ?? text;
  return {
    date: DATE_RE.exec(head)?.[1] ?? '',
    description: DESC_RE.exec(head)?.[1]?.trim() ?? '',
  };
}

/** Puts the files of every verified widget in its place on the site; what the website says of each, the newest first. */
function buildWidgets(sourceRoot, targetDir) {
  return widgetsIn(sourceRoot).map(({ folder, widget, check }) => {
    const [from, to] = [sourceRoot, targetDir].map((base) => join(base, 'widgets', folder));
    mkdirSync(to, { recursive: true });
    for (const name of ['widget.json', ...Object.keys(WIDGET_PICTURES)]) copyFileSync(join(from, name), join(to, name));
    return widgetEntry(folder, widget, check);
  });
}

/** Builds the static gallery site from verified themes and widgets in root into outDir. */
export function buildSite({ root, outDir }) {
  const sourceRoot = resolve(root);
  const targetDir = resolve(outDir);
  if (targetDir === dirname(targetDir) || targetDir === sourceRoot || sourceRoot.startsWith(`${targetDir}/`)) {
    throw new Error(`Refusing to overwrite unsafe output directory: ${targetDir}`);
  }
  const siteDir = join(sourceRoot, 'site');

  rmSync(targetDir, { recursive: true, force: true });
  mkdirSync(join(targetDir, 'themes'), { recursive: true });

  for (const file of SITE_FILES) {
    copyFileSync(join(siteDir, file), join(targetDir, file));
  }

  const themes = themesIn(sourceRoot)
    .filter(({ folder }) => FOLDER.test(folder))
    .sort((a, b) => numberOf(b.folder) - numberOf(a.folder) || a.pack.theme.name.localeCompare(b.pack.theme.name));

  const entries = [];
  for (const { folder, pack } of themes) {
    const themeSrc = join(sourceRoot, 'themes', folder);
    const themeDest = join(targetDir, 'themes', folder);
    const light = join(themeSrc, 'light.png');
    const dark = join(themeSrc, 'dark.png');
    const json = join(themeSrc, 'theme.json');
    if (!existsSync(light) || !existsSync(dark) || !existsSync(json)) continue;

    const allowed = join(themeSrc, 'allowed.png');
    const hasAllowed = existsSync(allowed);
    mkdirSync(themeDest, { recursive: true });
    copyFileSync(light, join(themeDest, 'light.png'));
    copyFileSync(dark, join(themeDest, 'dark.png'));
    copyFileSync(json, join(themeDest, 'theme.json'));
    if (hasAllowed) copyFileSync(allowed, join(themeDest, 'allowed.png'));

    const { date, description } = readMeta(join(themeSrc, 'README.md'));
    entries.push(catalogEntry({ folder, pack, date, description, hasAllowed }));
  }

  const widgets = buildWidgets(sourceRoot, targetDir);
  writeFileSync(join(targetDir, 'catalog.json'), `${JSON.stringify({ version: 1, themes: entries, widgets }, null, 2)}\n`);
  return { themes: entries.length, widgets: widgets.length, outDir: targetDir };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = resolve(import.meta.dirname, '..');
  const outDir = process.argv[2] ? resolve(process.argv[2]) : join(root, 'dist-site');
  const result = buildSite({ root, outDir });
  console.log(`Built theme gallery site (${result.themes} themes, ${result.widgets} widgets) in ${result.outDir}`);
}
