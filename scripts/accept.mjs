// The second job of the check: trusts nothing of the first. It checks the form again itself, works out the folder
// itself, takes only a few files of fixed names, makes sure the theme is exactly what the check writes and the pictures
// are PNGs of the right size, and only then writes the folder, opens or updates the pull request and answers the form.
//
//   node scripts/accept.mjs <event file> <folder of the first job>
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { PICTURE_REASONS, REASONS, checkSubmission, commentText, needsAllowed, recheck, themeJson, themePage } from '../check/check.mjs';
import { issueOf, today as todayIs } from './check-issue.mjs';
import { answerForm, closeRequest, fail, handedOver, pictureOf, proposeFolder, readJson, startBranch, writeFolder } from './pull-request.mjs';
import { run as runFor } from './run.mjs';

/** The only files the first job may hand over. */
export const ALLOWED_FILES = new Set(['result.json', 'theme.json', 'README.md', 'light.png', 'dark.png', 'allowed.png']);
const PICTURE = { width: 640, height: 400 };

export function acceptTheme({ eventPath, incoming, root, run = runFor, today = todayIs() }) {
  const issue = issueOf(eventPath);
  const branch = `theme/${issue.number}`;
  const answer = (text) => answerForm(run, issue, text);
  const refuse = (refused) => {
    closeRequest(run, branch);
    answer(commentText(refused));
    return { ok: false, reason: refused.reason };
  };

  // what was handed over: only files of the fixed names
  const names = handedOver(incoming, ALLOWED_FILES);

  // the form, checked again here
  const first = checkSubmission({ body: issue.body, maker: issue.login, issue: issue.number });
  if (!first.ok) return refuse(first);
  // what only the previews can show, the first job says; of that only a reason from this list is taken over, with the words that go with it here
  const drawn = readJson(join(incoming, 'result.json'));
  if (drawn?.ok !== true) {
    const reason = PICTURE_REASONS.find((known) => known === drawn?.reason) ?? 'no-pictures';
    return refuse({ ok: false, reason, message: REASONS[reason] });
  }

  // the theme: exactly what this check writes for this form
  const path = join(incoming, 'theme.json');
  if (!existsSync(path)) fail('no theme.json');
  const text = readFileSync(path, 'utf8');
  const stored = recheck(text);
  if (stored === null) fail('theme.json is not a theme the check writes');
  const own = checkSubmission({ body: issue.body, maker: issue.login, issue: issue.number, id: stored.theme.id });
  if (!own.ok || themeJson(own.pack) !== text) fail('theme.json is not what the check writes for this form');

  // the pictures: PNGs of the right size, the third only when something of someone else waits for permission
  const allowed = needsAllowed(own.report);
  const wanted = ['light.png', 'dark.png', ...(allowed ? ['allowed.png'] : [])];
  for (const name of names) if (name.endsWith('.png') && !wanted.includes(name)) fail(`unexpected ${name}`);
  const pictures = wanted.map((name) => [name, pictureOf(incoming, name, PICTURE)]);

  // the folder, worked out here
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(own.folder)) fail('folder');
  const folder = `themes/${own.folder}`;
  const entry = { ...own, date: today, allowed };

  startBranch(run, branch);
  writeFolder(root, folder, [['theme.json', text], ['README.md', themePage(entry)], ...pictures]);
  proposeFolder(run, {
    branch, folder, message: `Theme from #${issue.number}: ${folder}`, title: `Theme from #${issue.number}: ${own.folder}`,
    text: `Theme from #${issue.number}, checked by the gallery's check. / Thema uit #${issue.number}, nagekeken door de controle van de galerij.\n\n${commentText(entry)}`,
  });
  answer(commentText(entry));
  return { ok: true, folder: own.folder, branch };
}

function main() {
  const [eventPath, incoming] = process.argv.slice(2);
  if (!eventPath || !incoming) throw new Error('node scripts/accept.mjs <event file> <folder of the first job>');
  const result = acceptTheme({ eventPath, incoming, root: process.cwd() });
  console.log(result.ok ? `pull request for themes/${result.folder}` : `refused: ${result.reason}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    main();
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
