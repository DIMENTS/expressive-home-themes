// The widgets on the website: their words, their filters, their card and what their window says. Everything it says of a widget
// stands ready in catalog.json, in both languages, and comes on the page as text. Nothing of a widget ever runs here.

const GITHUB_NAME_RE = /^[A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38}$/;
/** The id of a widget, which is also the name of its folder. */
export const WIDGET_ID_RE = /^[a-z0-9][a-z0-9-]{0,39}$/;
const SORTS = ['tile', 'full', 'draws'];
export const WIDGET_FILTERS = ['all', ...SORTS, 'storage'];
/** The pictures of a widget; that of a phone has a size of its own. */
export const PHONE = { width: 390, height: 640 };

export const WIDGET_COPY = {
  nl: {
    submit: 'Widget insturen',
    searchPlaceholder: 'Zoek op naam of maker…',
    searchLabel: 'Zoek widgets',
    filters: {
      all: (n) => `Alles (${n})`, tile: (n) => `Tegel (${n})`, full: (n) => `Heel dashboard (${n})`, draws: (n) => `Soort tegel (${n})`, storage: (n) => `Met opslag (${n})`,
    },
    count: (shown, total) => `${shown} van ${total} ${total === 1 ? 'widget' : 'widgets'}`,
    from: (version, app) => `${version} · vanaf ${app}`,
    flags: (n) => `${n} rode ${n === 1 ? 'vlag' : 'vlaggen'}`,
    by: 'door',
    facts: ({ version, kB, added, minimumApp }) => `versie ${version} · ${kB} kB · MIT · toegevoegd ${added} · vanaf Expressive Home ${minimumApp}`,
    phone: 'Op een telefoon',
    wantsHeading: 'Wat deze widget wil',
    know: (text) => `Om te weten: ${text}`,
    copyCode: 'Code kopiëren',
    copyDone: 'Code gekopieerd: plak hem in Expressive Home bij Widget toevoegen',
    codeLabel: 'Code van de widget',
    save: 'Bestand bewaren',
    read: 'Code lezen op GitHub',
    none: 'Nog geen widgets. Stuur de eerste in.',
    empty: 'Geen widgets gevonden voor deze zoekopdracht of dit filter.',
  },
  en: {
    submit: 'Submit widget',
    searchPlaceholder: 'Search by name or maker…',
    searchLabel: 'Search widgets',
    filters: {
      all: (n) => `All (${n})`, tile: (n) => `Tile (${n})`, full: (n) => `Whole dashboard (${n})`, draws: (n) => `Kind of tile (${n})`, storage: (n) => `With storage (${n})`,
    },
    count: (shown, total) => `${shown} of ${total} ${total === 1 ? 'widget' : 'widgets'}`,
    from: (version, app) => `${version} · from ${app}`,
    flags: (n) => `${n} red ${n === 1 ? 'flag' : 'flags'}`,
    by: 'by',
    facts: ({ version, kB, added, minimumApp }) => `version ${version} · ${kB} kB · MIT · added ${added} · from Expressive Home ${minimumApp}`,
    phone: 'On a phone',
    wantsHeading: 'What this widget wants',
    know: (text) => `Good to know: ${text}`,
    copyCode: 'Copy code',
    copyDone: 'Code copied: paste it in Expressive Home under Add a widget',
    codeLabel: 'Code of the widget',
    save: 'Save file',
    read: 'Read the code on GitHub',
    none: 'No widgets yet. Submit the first one.',
    empty: 'No widgets match this search or filter.',
  },
};

// ----- the list -----

const isText = (value) => typeof value === 'string';
const listOf = (test) => (value) => Array.isArray(value) && value.every(test);
const inBoth = (test) => (value) => Boolean(value) && typeof value === 'object' && test(value.en) && test(value.nl);
const isLine = (value) => Boolean(value) && isText(value.text);

/** A widget of the list with everything that the page shows of it. */
export function isValidWidget(entry) {
  return Boolean(entry) && typeof entry === 'object'
    && isText(entry.folder) && WIDGET_ID_RE.test(entry.folder) && isText(entry.maker) && GITHUB_NAME_RE.test(entry.maker) && isText(entry.code) && /^EW\d/.test(entry.code)
    && [entry.version, entry.minimumApp, entry.added].every(isText) && typeof entry.kB === 'number' && typeof entry.storage === 'boolean'
    && listOf((sort) => SORTS.includes(sort))(entry.sorts) && entry.sorts.length > 0
    && inBoth(isText)(entry.name) && inBoth(isText)(entry.about)
    && [entry.sortBadges, entry.never, entry.know].every(inBoth(listOf(isText)))
    && [entry.badges, entry.found].every(inBoth(listOf(isLine))) && inBoth(listOf((line) => isLine(line) && isText(line.help)))(entry.wants);
}

export function matchesWidget(widget, filter) {
  if (filter === 'all') return true;
  return filter === 'storage' ? widget.storage : widget.sorts.includes(filter);
}

/** What the search looks in. */
export const wordsOfWidget = ({ name, maker, about }) => [name.nl, name.en, maker, about.nl, about.en].join(' ');

// ----- a card and a window -----

/** What is marked has a sign as well as a colour. */
function marked(node, text) {
  node.append('! ', text);
  return node;
}

/** What it is, what it may do, and for which version. */
export function widgetBadges(widget, lang, make) {
  const t = WIDGET_COPY[lang];
  const row = make('div', 'badges badges-start');
  for (const text of widget.sortBadges[lang]) row.append(make('span', 'badge badge-accent', text));
  for (const badge of widget.badges[lang]) row.append(badge.marked ? marked(make('span', 'badge badge-warn'), badge.text) : make('span', 'badge', badge.text));
  const flags = widget.found[lang].filter(({ bad }) => bad).length;
  if (flags > 0) row.append(marked(make('span', 'badge badge-warn'), t.flags(flags)));
  row.append(make('span', 'badge', t.from(widget.version, widget.minimumApp)));
  return row;
}

/** What it wants, and after that what it cannot do. */
export function wantsLines(widget, lang, make) {
  return [
    ...widget.wants[lang].map(({ text, help, marked: warns }) => {
      const line = make('li', warns ? 'is-marked' : '', `${warns ? '!' : '✓'} ${text}`);
      if (help !== '') line.append(make('span', 'line-help', help));
      return line;
    }),
    ...widget.never[lang].map((text) => make('li', '', `— ${text}`)),
  ];
}

/** What the check found: first what somebody should look at, last what is good to know. */
export function foundLines(widget, lang, make) {
  const found = widget.found[lang];
  const small = (text) => text.charAt(0).toLowerCase() + text.slice(1);
  return [
    ...found.filter(({ bad }) => bad).map(({ text }) => make('li', 'is-bad', `! ${text}`)),
    ...found.filter(({ bad }) => !bad).map(({ text }) => make('li', '', `✓ ${text}`)),
    ...widget.know[lang].map((text) => make('li', '', WIDGET_COPY[lang].know(small(text)))),
  ];
}
