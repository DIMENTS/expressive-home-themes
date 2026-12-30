// The first job of the check of a widget: reads a submitted form from the event file, checks the widget, and runs it once on
// the example house for its pictures. That is code of somebody nobody knows, so this job may only read: what it makes goes to
// the next job, which works out all of it again but how the trial went.
//
//   node scripts/check-widget-issue.mjs <event file> <folder to write to>
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { checkWidgetSubmission, trialOf, widgetJson } from '../check/check.mjs';
import { issueOf } from './check-issue.mjs';
import { WIDGET_PICTURES } from './front-page.mjs';
import { readJson } from './pull-request.mjs';

/** Who has an id in the gallery at `root` already. A folder of which that cannot be read has somebody too: then nobody gets it. */
export const takenIn = (root) => (id) => {
  const folder = join(root, 'widgets', id);
  if (!existsSync(folder)) return null;
  const said = readJson(join(folder, 'check.json'));
  const [maker, widgetVersion, added] = ['maker', 'widgetVersion', 'added'].map((name) => (typeof said?.[name] === 'string' ? said[name] : ''));
  return { maker, makerId: Number.isSafeInteger(said?.makerId) ? said.makerId : 0, widgetVersion, added };
};

export async function checkWidgetIssue({ eventPath, outDir, previewDir, render, taken }) {
  const issue = issueOf(eventPath);
  const result = checkWidgetSubmission({ body: issue.body, maker: issue.login, makerId: issue.account, issue: issue.number, taken });
  const done = (outcome) => {
    writeFileSync(join(outDir, 'result.json'), `${JSON.stringify(outcome)}\n`);
    return outcome;
  };
  if (!result.ok) return done({ ok: false, reason: result.reason });
  // what is tried out is what is stored
  const stored = widgetJson(result.widget);
  const { trial: seen } = await render({ widget: JSON.parse(stored), previewDir, outDir });
  const trial = trialOf(seen);
  if (!trial?.started) {
    for (const name of Object.keys(WIDGET_PICTURES)) rmSync(join(outDir, name), { force: true });
    return done({ ok: false, reason: 'does-not-start' });
  }
  writeFileSync(join(outDir, 'widget.json'), stored);
  return done({ ok: true, folder: result.folder, trial });
}

async function main() {
  const [eventPath, outDir] = process.argv.slice(2);
  if (!eventPath || !outDir) throw new Error('node scripts/check-widget-issue.mjs <event file> <folder>');
  mkdirSync(outDir, { recursive: true });
  const { renderWidget } = await import('./render-widget.mjs');
  const previewDir = fileURLToPath(new URL('../preview/', import.meta.url));
  const result = await checkWidgetIssue({ eventPath, outDir, previewDir, render: renderWidget, taken: takenIn(resolve(import.meta.dirname, '..')) });
  console.log(result.ok ? `checked: ${result.folder}` : `refused: ${result.reason}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
