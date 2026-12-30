// The second job of the check of a widget: trusts nothing of the first, which ran the widget. It checks the form again
// itself, makes sure that the widget is exactly what the check writes and that the pictures are PNGs of the right size, and
// takes over nothing but how the trial went, in words that it knows. Then it writes the folder on a branch of its own, opens or
// updates the pull request and answers the form. A widget is in the gallery once somebody merges that, and never before.
//
//   node scripts/accept-widget.mjs <event file> <folder of the first job>
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { checkJson, checkWidgetSubmission, recheckWidget, refuseWidget, trialOf, widgetComment, widgetJson, widgetPage, widgetTitle } from '../check/check.mjs';
import { issueOf, today as todayIs } from './check-issue.mjs';
import { takenIn } from './check-widget-issue.mjs';
import { WIDGET_PICTURES } from './front-page.mjs';
import { answerForm, closeRequest, fail, handedOver, pictureOf, proposeFolder, readJson, startBranch, writeFolder } from './pull-request.mjs';
import { run as runFor } from './run.mjs';

/** The only files the first job may hand over. */
export const ALLOWED_WIDGET_FILES = new Set(['result.json', 'widget.json', ...Object.keys(WIDGET_PICTURES)]);

export function acceptWidget({ eventPath, incoming, root, run = runFor, today = todayIs() }) {
  const issue = issueOf(eventPath);
  const check = () => checkWidgetSubmission({ body: issue.body, maker: issue.login, makerId: issue.account, issue: issue.number, taken: takenIn(root) });
  const branch = `widget/${issue.number}`;
  const refuse = (refused) => {
    closeRequest(run, branch);
    answerForm(run, issue, widgetComment(refused));
    return { ok: false, reason: refused.reason };
  };

  // what was handed over: only files of the fixed names
  handedOver(incoming, ALLOWED_WIDGET_FILES);

  // the form, checked again here
  const first = check();
  if (!first.ok) return refuse(first);
  // what only a trial can show, the first job says; why there was none is told in the words of this job
  const said = readJson(join(incoming, 'result.json'));
  const trial = said?.ok === true ? trialOf(said.trial) : null;
  if (!trial?.started) return refuse(refuseWidget('does-not-start'));

  // the widget and its pictures: exactly what this check writes for this form, and PNGs of the right size
  const text = widgetJson(first.widget);
  const path = join(incoming, 'widget.json');
  if (!existsSync(path) || readFileSync(path, 'utf8') !== text) fail('widget.json is not what the check writes for this form');
  const pictures = Object.entries(WIDGET_PICTURES).map(([name, size]) => [name, pictureOf(incoming, name, size)]);

  // who has the id is asked once more of the newest of main: that is what the folder is put on
  startBranch(run, branch);
  const own = check();
  if (!own.ok) return refuse(own);
  const { widget, found } = own;
  const before = takenIn(root)(widget.id);
  const of = (name) => { const file = join(root, 'widgets', widget.id, name); return existsSync(file) ? readFileSync(file, 'utf8') : ''; };
  const replaced = before === null ? null : { version: before.widgetVersion, widget: recheckWidget(of('widget.json'), of('check.json'))?.widget ?? null };
  const checked = { ...found, trial, ...(before === null ? { added: today } : { added: before.added, changed: today }) };

  const folder = `widgets/${own.folder}`;
  writeFolder(root, folder, [['widget.json', text], ['README.md', widgetPage(widget, checked)], ...pictures, ['check.json', checkJson(checked)]]);
  const taken = { widget, check: checked, before: replaced };
  const mark = `Check number / Controlegetal: \`${checked.sum}\``;
  const comment = widgetComment({ ok: true, ...taken });
  proposeFolder(run, {
    branch, folder, message: `Widget from #${issue.number}: ${folder}`,
    title: widgetTitle(taken), mark,
    text: `Widget from #${issue.number}, checked by the gallery's check. / Widget uit #${issue.number}, nagekeken door de controle van de galerij.\n\n${mark}\n\n${comment}`,
  });
  answerForm(run, issue, comment);
  return { ok: true, folder: own.folder, branch };
}

function main() {
  const [eventPath, incoming] = process.argv.slice(2);
  if (!eventPath || !incoming) throw new Error('node scripts/accept-widget.mjs <event file> <folder of the first job>');
  const result = acceptWidget({ eventPath, incoming, root: process.cwd() });
  console.log(result.ok ? `pull request for widgets/${result.folder}` : `refused: ${result.reason}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    main();
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
