// What the jobs that write have in common: they take only files that they know from the first job, put one folder on a
// branch of its own, open or update the pull request for it and answer the form. None of them writes to main or merges.
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pngSize, readPng } from './png.mjs';

const BOT = ['github-actions[bot]', '41898282+github-actions[bot]@users.noreply.github.com'];
const PICTURE_BYTES = 2_000_000;

export const fail = (why) => { throw new Error(`Not taken: ${why}`); };

export function readJson(path) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch {
    return null;
  }
}

/** A text in a file of its own, for a program that reads it with --body-file. */
function textFile(text) {
  const path = join(mkdtempSync(join(tmpdir(), 'gallery-')), 'text.md');
  writeFileSync(path, text);
  return path;
}

/** The names of what was handed over: only files, and only of the names that may be. */
export function handedOver(incoming, allowed) {
  const entries = existsSync(incoming) ? readdirSync(incoming, { withFileTypes: true }) : [];
  for (const entry of entries) if (!entry.isFile() || !allowed.has(entry.name)) fail(`unexpected ${JSON.stringify(entry.name)}`);
  return entries.map(({ name }) => name);
}

/** A picture that was handed over: a PNG of exactly this size that is whole, with nothing behind it, and no large file. */
export function pictureOf(incoming, name, { width, height }) {
  const file = join(incoming, name);
  if (!existsSync(file) || statSync(file).size > PICTURE_BYTES) fail(`${name} missing or too large`);
  const picture = readFileSync(file);
  const size = pngSize(picture);
  if (size === null || size.width !== width || size.height !== height) fail(`${name} is not a PNG of ${width} by ${height}`);
  if (readPng(picture) === null) fail(`${name} is not a whole picture`);
  return picture;
}

export const answerForm = (run, issue, text) => run('gh', ['issue', 'comment', String(issue.number), '--body-file', textFile(text)]);

/** What is committed is committed by the bot. */
export function asBot(run) {
  run('git', ['config', 'user.name', BOT[0]]);
  run('git', ['config', 'user.email', BOT[1]]);
}

/** The branch of a form, made anew on the newest of main. */
export function startBranch(run, branch) {
  run('git', ['fetch', 'origin', 'main']);
  run('git', ['checkout', '-B', branch, 'origin/main']);
}

/** Writes a folder of the gallery with these files and nothing else. `folder`: from the top of the gallery. */
export function writeFolder(root, folder, files) {
  const dir = join(root, folder);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  for (const [name, content] of files) writeFileSync(join(dir, name), content);
}

/** The open pull request of a branch of the gallery itself; null when there is none. One from a copy of the gallery can have the same name, and is not ours. */
function openRequest(run, branch) {
  const open = JSON.parse(run('gh', ['pr', 'list', '--head', branch, '--state', 'open', '--json', 'number,isCrossRepository']) || '[]');
  if (!Array.isArray(open)) throw new Error('No list of pull requests');
  return open.find((one) => Number.isSafeInteger(one?.number) && one.isCrossRepository !== true)?.number ?? null;
}

/** Closes the pull request of a form that is refused now: it still has what was good before. */
export function closeRequest(run, branch) {
  const number = openRequest(run, branch);
  if (number !== null) run('gh', ['pr', 'close', String(number), '--comment', 'The form was changed and is refused now. / Het formulier is gewijzigd en wordt nu geweigerd.']);
}

/** Commits the folder of a form on its branch, and opens the pull request for it or updates the one there is and says so in it: whoever looked at it before has not seen this. `mark`: a line to know by what is in it now. */
export function proposeFolder(run, { branch, folder, message, title, text, mark }) {
  asBot(run);
  run('git', ['add', '--', folder]);
  run('git', ['commit', '-m', message]);
  run('git', ['push', '--force', 'origin', branch]);

  const body = textFile(text);
  const number = openRequest(run, branch);
  if (number === null) {
    run('gh', ['pr', 'create', '--base', 'main', '--head', branch, '--title', title, '--body-file', body]);
    return;
  }
  run('gh', ['pr', 'edit', String(number), '--title', title, '--body-file', body]);
  run('gh', ['pr', 'comment', String(number), '--body-file', textFile(`**The form was changed, and what is in here with it. Look again before you merge.** / **Het formulier is gewijzigd, en wat hierin staat ook. Kijk opnieuw voor je samenvoegt.**${mark === undefined ? '' : `\n\n${mark}`}\n`)]);
}
