// The page of the gallery: its language, light and dark, search, window and copying, and all that is of the themes. What is of
// the widgets is in widgets.js.
// Runs on a shared GitHub Pages origin with strict CSP: no browser storage, no raw markup injection, no inline style attributes.

import {
  PHONE, WIDGET_COPY, WIDGET_FILTERS, WIDGET_ID_RE, foundLines, isValidWidget, matchesWidget, wantsLines, widgetBadges, wordsOfWidget,
} from './widgets.js';

const FOLDER_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const GITHUB_NAME_RE = /^[A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38}$/;
const HEX_RE = /^#[0-9a-f]{6}$/i;
const REPO_URL = 'https://github.com/DIMENTS/expressive-home-themes';

const COPY = {
  nl: {
    title: 'Thema’s en widgets voor Expressive Home',
    subtitle: (themes, widgets) => `${themes} ${themes === 1 ? 'thema' : 'thema’s'} en ${widgets} ${widgets === 1 ? 'widget' : 'widgets'}, nagekeken · bekijk wat een widget mag, en kopieer met één klik`,
    typeLabel: 'Soort',
    types: { themes: (n) => `Thema’s (${n})`, widgets: (n) => `Widgets (${n})` },
    langLabel: 'Taal',
    modeLabel: 'Weergave',
    light: 'Licht',
    dark: 'Donker',
    allowed: 'Na toestaan',
    submit: 'Thema insturen',
    searchPlaceholder: 'Zoek op naam, maker of sfeer…',
    searchLabel: 'Zoek thema’s',
    filterLabel: 'Filters',
    filterAll: (n) => `Alles (${n})`,
    filterPlain: (n) => `Zonder eigen CSS (${n})`,
    filterCss: (n) => `Met eigen CSS (${n})`,
    filterTemplates: (n) => `Met sjablonen (${n})`,
    filterSeed: (n) => `Volgt eigen kleur (${n})`,
    countAll: (n) => `${n} van ${n} thema’s`,
    countFiltered: (shown, total) => `${shown} van ${total} thema’s`,
    by: 'door',
    badgeCss: 'eigen CSS',
    badgeTemplates: 'met sjablonen',
    badgeSeed: 'volgt kleur',
    view: 'Bekijken',
    copyCode: 'Code kopiëren',
    copied: 'Gekopieerd',
    copyShareCode: 'Deelcode kopiëren',
    copyShareDone: 'Deelcode gekopieerd — plak in Expressive Home',
    copyFallback: 'Automatisch kopiëren lukte niet. De code is geselecteerd — kopieer met Ctrl+C of Cmd+C.',
    codeLabel: 'Deelcode',
    close: 'Sluiten',
    madeBy: 'Gemaakt door',
    added: 'Toegevoegd',
    needs: 'Nodig',
    swatchesHeading: 'Kleurstaaltjes',
    reportHeading: 'Wat de controle vond',
    valuesLine: (v, d) => `${v} eigen waarden · ${d} weggelaten`,
    poorZero: 'Overal goed leesbaar (0 slechte plekken)',
    poorSome: (p) => `Op ${p} plekken slecht leesbaar`,
    unmeasured: (n) => `Van ${n} ${n === 1 ? 'sjabloon is niet te meten hoe goed het leest' : 'sjablonen is niet te meten hoe goed ze lezen'}`,
    dangerOk: 'Alarm blijft goed zichtbaar',
    dangerLow: 'Alarm valt minder op dan in Rustig',
    cssLines: (n) => `Eigen CSS: ${n} ${n === 1 ? 'regel' : 'regels'}`,
    cssNotYet: (list) => `${list.length === 1 ? 'regel' : 'regels'} ${list.join(', ')} ${list.length === 1 ? 'werkt' : 'werken'} pas na Alles toestaan`,
    cssNever: (list) => `${list.length === 1 ? 'regel' : 'regels'} ${list.join(', ')} ${list.length === 1 ? 'werkt' : 'werken'} nooit`,
    template: (name, kinds) => `Sjabloon${name === '' ? '' : ` “${name}”:`} ${kinds}`,
    forKinds: (list) => `voor ${new Intl.ListFormat('nl', { type: 'conjunction' }).format(list)}`,
    forAny: 'voor alle soorten',
    icons: (n) => `${n} ${n === 1 ? 'eigen icoon' : 'eigen iconen'}`,
    live: (n) => `${n} ${n === 1 ? 'kleur volgt' : 'kleuren volgen'} het huis`,
    kinds: {
      light: 'Lamp', switch: 'Schakelaar', sensor: 'Sensor', multi: 'Meer waarden', tank: 'Tank', button: 'Knop', generic: 'Losse waarde',
      flow: 'Flowknop', climate: 'Klimaat', cover: 'Zonwering', media: 'Muziek en tv', guard: 'Slot, garagedeur of alarm', fan: 'Ventilator',
      vacuum: 'Robotstofzuiger', appliance: 'Huishoudelijk apparaat', charger: 'Laadpaal', car: 'Auto', mower: 'Robotmaaier',
      fridge: 'Koelkast', cooking: 'Koken', humidity: 'Vochtigheid',
    },
    downloadJson: 'theme.json',
    openGithub: 'Open op GitHub',
    previewAlt: (name, tab) => `${name} (${tab})`,
    empty: 'Geen thema’s gevonden voor deze zoekopdracht of dit filter.',
    loadError: 'De catalogus kon niet worden geladen.',
    footer: 'Widgets worden gedeeld onder de MIT-licentie; thema’s onder CC BY 4.0. Deze website laat geen widget draaien: je ziet plaatjes.',
    previewTabsLabel: 'Voorbeeldstand',
  },
  en: {
    title: 'Themes and widgets for Expressive Home',
    subtitle: (themes, widgets) => `${themes} ${themes === 1 ? 'theme' : 'themes'} and ${widgets} ${widgets === 1 ? 'widget' : 'widgets'}, checked · see what a widget may do, and copy in one click`,
    typeLabel: 'Kind',
    types: { themes: (n) => `Themes (${n})`, widgets: (n) => `Widgets (${n})` },
    langLabel: 'Language',
    modeLabel: 'Appearance',
    light: 'Light',
    dark: 'Dark',
    allowed: 'Once allowed',
    submit: 'Submit theme',
    searchPlaceholder: 'Search by name, maker, or mood…',
    searchLabel: 'Search themes',
    filterLabel: 'Filters',
    filterAll: (n) => `All (${n})`,
    filterPlain: (n) => `No own CSS (${n})`,
    filterCss: (n) => `With own CSS (${n})`,
    filterTemplates: (n) => `With templates (${n})`,
    filterSeed: (n) => `Follows own colour (${n})`,
    countAll: (n) => `${n} of ${n} themes`,
    countFiltered: (shown, total) => `${shown} of ${total} themes`,
    by: 'by',
    badgeCss: 'own CSS',
    badgeTemplates: 'with templates',
    badgeSeed: 'follows colour',
    view: 'View',
    copyCode: 'Copy code',
    copied: 'Copied',
    copyShareCode: 'Copy share code',
    copyShareDone: 'Share code copied — paste in Expressive Home',
    copyFallback: 'Automatic copy failed. The code is selected — copy with Ctrl+C or Cmd+C.',
    codeLabel: 'Share code',
    close: 'Close',
    madeBy: 'Made by',
    added: 'Added',
    needs: 'Needs',
    swatchesHeading: 'Colour swatches',
    reportHeading: 'What the check found',
    valuesLine: (v, d) => `${v} own values · ${d} dropped`,
    poorZero: 'Easy to read everywhere (0 poor places)',
    poorSome: (p) => `Hard to read in ${p} places`,
    unmeasured: (n) => `How well ${n} ${n === 1 ? 'template reads' : 'templates read'} cannot be measured`,
    dangerOk: 'Alarms remain clearly visible',
    dangerLow: 'Alarms stand out less than in Rustig',
    cssLines: (n) => `Own CSS: ${n} ${n === 1 ? 'line' : 'lines'}`,
    cssNotYet: (list) => `${list.length === 1 ? 'line' : 'lines'} ${list.join(', ')} ${list.length === 1 ? 'works' : 'work'} only after Allow everything`,
    cssNever: (list) => `${list.length === 1 ? 'line' : 'lines'} ${list.join(', ')} never ${list.length === 1 ? 'works' : 'work'}`,
    template: (name, kinds) => `Template${name === '' ? '' : ` “${name}”:`} ${kinds}`,
    forKinds: (list) => `for ${new Intl.ListFormat('en-GB', { type: 'conjunction' }).format(list)}`,
    forAny: 'for every kind',
    icons: (n) => `${n} ${n === 1 ? 'icon' : 'icons'} of its own`,
    live: (n) => `${n} ${n === 1 ? 'colour follows' : 'colours follow'} the home`,
    kinds: {
      light: 'Light', switch: 'Switch', sensor: 'Sensor', multi: 'Several values', tank: 'Tank', button: 'Button', generic: 'Single value',
      flow: 'Flow button', climate: 'Climate', cover: 'Blind', media: 'Music and TV', guard: 'Lock, garage door or alarm', fan: 'Fan',
      vacuum: 'Robot vacuum', appliance: 'Appliance', charger: 'Charger', car: 'Car', mower: 'Robot mower',
      fridge: 'Fridge', cooking: 'Cooking', humidity: 'Humidity',
    },
    downloadJson: 'theme.json',
    openGithub: 'Open on GitHub',
    previewAlt: (name, tab) => `${name} (${tab})`,
    empty: 'No themes match this search or filter.',
    loadError: 'Could not load the theme catalogue.',
    footer: 'Widgets are shared under the MIT licence; themes under CC BY 4.0. This website runs no widget: you see pictures.',
    previewTabsLabel: 'Preview mode',
  },
};

const params = new URLSearchParams(window.location.search);
const initialLang = params.get('lang') === 'en' ? 'en' : params.get('lang') === 'nl' ? 'nl' : (navigator.language || '').toLowerCase().startsWith('nl') ? 'nl' : 'en';
const initialMode = params.get('mode') === 'dark' ? 'dark' : params.get('mode') === 'light' ? 'light' : window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
/** What the address asks to open: a widget or a theme. */
const asked = params.get('widget') !== null ? { type: 'widgets', folder: params.get('widget') } : { type: 'themes', folder: params.get('theme') };

const state = {
  lang: initialLang,
  mode: initialMode,
  type: asked.type === 'widgets' || (asked.folder === null && params.get('type') === 'widgets') ? 'widgets' : 'themes',
  // of each kind its own, so that nothing is lost by a look at the other
  filter: { themes: 'all', widgets: 'all' },
  query: { themes: '', widgets: '' },
  themes: [],
  widgets: [],
  activeFolder: null,
  activeTab: initialMode,
  opener: null,
  copiedFolder: null,
  copiedTimer: 0,
  dialogCopied: false,
  dialogCopyTimer: 0,
};

const byId = (id) => document.getElementById(id);
const el = {
  title: byId('site-title'),
  subtitle: byId('site-subtitle'),
  langGroup: byId('lang-group'),
  modeGroup: byId('mode-group'),
  labelLight: byId('label-light'),
  labelDark: byId('label-dark'),
  submitLink: byId('submit-link'),
  labelSubmit: byId('label-submit'),
  typeGroup: byId('type-group'),
  search: byId('search-input'),
  filterGroup: byId('filter-group'),
  count: byId('result-count'),
  status: byId('status-msg'),
  grid: byId('grid'),
  footerText: byId('footer-text'),
  live: byId('live-region'),
  dialog: byId('detail-dialog'),
  dialogTitle: byId('dialog-title'),
  dialogMeta: byId('dialog-meta'),
  dialogClose: byId('dialog-close'),
  previewTabs: byId('preview-tabs'),
  dialogTabpanel: byId('dialog-tabpanel'),
  tabLight: byId('tab-light'),
  tabDark: byId('tab-dark'),
  tabAllowed: byId('tab-allowed'),
  tabPhone: byId('tab-phone'),
  dialogImage: byId('dialog-image'),
  dialogDesc: byId('dialog-desc'),
  wantsCard: byId('wants-card'),
  headingWants: byId('heading-wants'),
  dialogWants: byId('dialog-wants'),
  swatchesCard: byId('swatches-card'),
  headingSwatches: byId('heading-swatches'),
  swatchLabelLight: byId('swatch-label-light'),
  swatchLabelDark: byId('swatch-label-dark'),
  dialogSwatchesLight: byId('dialog-swatches-light'),
  dialogSwatchesDark: byId('dialog-swatches-dark'),
  headingReport: byId('heading-report'),
  dialogReport: byId('dialog-report'),
  labelCode: byId('label-code'),
  dialogCode: byId('dialog-code'),
  dialogCopyHint: byId('dialog-copy-hint'),
  dialogCopy: byId('dialog-copy'),
  dialogDownload: byId('dialog-download'),
  dialogGithub: byId('dialog-github'),
};

const safeHex = (value) => (typeof value === 'string' && HEX_RE.test(value) ? value : null);
const make = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

/** The buttons that filter, of each kind its own; only those of the kind that is shown stand on the page. */
const chips = {
  themes: [...el.filterGroup.querySelectorAll('button')],
  widgets: WIDGET_FILTERS.map((filter) => {
    const chip = make('button', 'chip');
    chip.type = 'button';
    chip.dataset.filter = filter;
    return chip;
  }),
};
/** The pictures of each kind, as tabs. */
const TABS = { themes: [el.tabLight, el.tabDark, el.tabAllowed], widgets: [el.tabLight, el.tabDark, el.tabPhone] };
const ALL_TABS = [el.tabLight, el.tabDark, el.tabAllowed, el.tabPhone];
const isFolder = (folder) => typeof folder === 'string' && (state.type === 'widgets' ? WIDGET_ID_RE : FOLDER_RE).test(folder);

function syncUrl() {
  const next = new URLSearchParams();
  next.set('lang', state.lang);
  next.set('mode', state.mode);
  if (state.type === 'widgets') next.set('type', 'widgets');
  if (isFolder(state.activeFolder)) next.set(state.type === 'widgets' ? 'widget' : 'theme', state.activeFolder);
  const target = `${window.location.pathname}?${next.toString()}`;
  window.history.replaceState(null, '', target);
}

function announce(text) {
  el.live.textContent = '';
  window.setTimeout(() => {
    el.live.textContent = text;
  }, 10);
}

function matchesFilter(theme, filter) {
  if (filter === 'plain') return !theme.hasCss;
  if (filter === 'css') return theme.hasCss;
  if (filter === 'templates') return theme.hasTemplates;
  if (filter === 'userSeed') return theme.userSeed;
  return true;
}

const wordsOfTheme = (theme) => [theme.name, theme.maker, theme.description, ...theme.report.templates.map((item) => item.name)].join(' ');

/** What is shown of the kind that was chosen. */
function visibleItems() {
  const { type } = state;
  const [matches, wordsOf] = type === 'widgets' ? [matchesWidget, wordsOfWidget] : [matchesFilter, wordsOfTheme];
  const q = state.query[type].trim().toLowerCase();
  return state[type].filter((item) => matches(item, state.filter[type]) && (!q || wordsOf(item).toLowerCase().includes(q)));
}

function currentItem() {
  return state[state.type].find((item) => item.folder === state.activeFolder) ?? null;
}

const nameOf = (item) => (state.type === 'widgets' ? item.name[state.lang] : item.name);

function renderChrome() {
  const t = COPY[state.lang];
  const widgets = state.type === 'widgets';
  const own = widgets ? WIDGET_COPY[state.lang] : t;
  document.documentElement.lang = state.lang;
  document.documentElement.dataset.mode = state.mode;
  document.title = t.title;
  el.title.textContent = t.title;
  el.subtitle.textContent = t.subtitle(state.themes.length, state.widgets.length);
  el.langGroup.setAttribute('aria-label', t.langLabel);
  el.modeGroup.setAttribute('aria-label', t.modeLabel);
  el.labelLight.textContent = t.light;
  el.labelDark.textContent = t.dark;
  el.typeGroup.setAttribute('aria-label', t.typeLabel);
  el.labelSubmit.textContent = own.submit;
  el.submitLink.href = `${REPO_URL}/issues/new?template=${widgets ? 'widget' : 'theme'}.yml`;
  el.search.placeholder = own.searchPlaceholder;
  el.search.setAttribute('aria-label', own.searchLabel);
  el.filterGroup.setAttribute('aria-label', t.filterLabel);
  el.footerText.textContent = t.footer;
  el.dialogClose.setAttribute('aria-label', t.close);
  el.previewTabs.setAttribute('aria-label', t.previewTabsLabel);
  el.labelCode.textContent = own.codeLabel;

  for (const btn of el.langGroup.querySelectorAll('button')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === state.lang));
  }
  for (const btn of el.modeGroup.querySelectorAll('button')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.mode === state.mode));
  }

  for (const btn of el.typeGroup.querySelectorAll('button')) {
    const { type } = btn.dataset;
    btn.textContent = t.types[type](state[type].length);
    btn.setAttribute('aria-pressed', String(type === state.type));
  }

  const themeLabels = { all: t.filterAll, plain: t.filterPlain, css: t.filterCss, templates: t.filterTemplates, userSeed: t.filterSeed };
  const [labels, matches] = widgets ? [own.filters, matchesWidget] : [themeLabels, matchesFilter];
  for (const chip of chips[state.type]) {
    const key = chip.dataset.filter;
    chip.textContent = labels[key](state[state.type].filter((item) => matches(item, key)).length);
    chip.setAttribute('aria-pressed', String(key === state.filter[state.type]));
    // one that stands there already stays, and keeps the focus
    if (chip.parentNode !== el.filterGroup) el.filterGroup.append(chip);
  }
  for (const chip of chips[widgets ? 'themes' : 'widgets']) chip.remove();
}

/** The colours of a theme and what it has, under its description. */
function themeMeta(theme, t) {
  const meta = make('div', 'card-meta');
  const swatches = make('div', 'swatches');
  swatches.setAttribute('aria-hidden', 'true');
  const palette = state.mode === 'dark' ? theme.swatches.dark : theme.swatches.light;
  for (const rawHex of palette) {
    const hex = safeHex(rawHex);
    if (!hex) continue;
    const dot = make('span', 'swatch-dot');
    dot.style.setProperty('--swatch', hex);
    swatches.append(dot);
  }
  const badges = make('div', 'badges');
  if (theme.hasCss) badges.append(make('span', 'badge badge-accent', t.badgeCss));
  if (theme.hasTemplates) badges.append(make('span', 'badge badge-accent', t.badgeTemplates));
  if (theme.userSeed) badges.append(make('span', 'badge badge-accent', t.badgeSeed));
  badges.append(make('span', 'badge', theme.minimumApp));
  meta.append(swatches, badges);
  return meta;
}

function renderGrid() {
  const t = COPY[state.lang];
  const { type } = state;
  const widgets = type === 'widgets';
  const own = WIDGET_COPY[state.lang];
  const [shown, total] = [visibleItems(), state[type].length];
  el.count.textContent = widgets ? own.count(shown.length, total) : shown.length === total ? t.countAll(total) : t.countFiltered(shown.length, total);

  el.grid.replaceChildren();
  if (shown.length === 0) {
    el.status.textContent = widgets ? (total === 0 ? own.none : own.empty) : t.empty;
    el.status.hidden = false;
    return;
  }
  el.status.hidden = true;

  for (const item of shown) {
    const name = nameOf(item);
    const card = make('article', 'card');
    const previewBtn = make('button', 'preview-btn');
    previewBtn.type = 'button';
    previewBtn.setAttribute('aria-label', `${t.view}: ${name}`);
    const img = make('img');
    img.width = 640;
    img.height = 400;
    img.loading = 'lazy';
    img.src = `${type}/${item.folder}/${state.mode}.png`;
    img.alt = t.previewAlt(name, state.mode === 'dark' ? t.dark : t.light);
    previewBtn.append(img);
    previewBtn.addEventListener('click', () => openDialog(item.folder, previewBtn));

    const head = make('div', 'card-head');
    head.append(make('h2', 'card-title', name));
    head.append(make('span', 'card-maker', `${t.by} ${item.maker}`));

    const desc = make('p', 'card-desc', widgets ? item.about[state.lang] : item.description);
    const meta = widgets ? widgetBadges(item, state.lang, make) : themeMeta(item, t);

    const actions = make('div', 'card-actions');
    const viewBtn = make('button', 'btn btn-secondary', t.view);
    viewBtn.type = 'button';
    viewBtn.dataset.folder = item.folder;
    viewBtn.addEventListener('click', () => openDialog(item.folder, viewBtn));

    const isCopied = state.copiedFolder === item.folder;
    const copyBtn = make('button', isCopied ? 'btn btn-copied' : 'btn btn-primary', isCopied ? `✓ ${t.copied}` : t.copyCode);
    copyBtn.type = 'button';
    copyBtn.dataset.folder = item.folder;
    copyBtn.dataset.action = 'copy';
    copyBtn.addEventListener('click', () => copyFromCard(item, copyBtn));

    actions.append(viewBtn, copyBtn);
    card.append(previewBtn, head, desc, meta, actions);
    el.grid.append(card);
  }
}

function updateCopyButtons() {
  const t = COPY[state.lang];
  for (const btn of el.grid.querySelectorAll('button[data-action="copy"]')) {
    const isCopied = state.copiedFolder === btn.dataset.folder;
    btn.className = isCopied ? 'btn btn-copied' : 'btn btn-primary';
    btn.textContent = isCopied ? `✓ ${t.copied}` : t.copyCode;
  }
}

function renderSwatchDetail(container, list) {
  container.replaceChildren();
  for (const rawHex of list) {
    const hex = safeHex(rawHex);
    if (!hex) continue;
    const item = make('div', 'swatch-item');
    const box = make('div', 'swatch-box');
    box.style.setProperty('--swatch', hex);
    item.append(box, make('span', 'swatch-hex', hex.toLowerCase()));
    container.append(item);
  }
}

/** Who made it, with a way to them, and what else there is to say in one line. */
function renderMeta(word, maker, rest) {
  el.dialogMeta.replaceChildren(`${word} `);
  if (GITHUB_NAME_RE.test(maker)) {
    const makerLink = make('a', '', maker);
    makerLink.href = `https://github.com/${encodeURIComponent(maker)}`;
    makerLink.target = '_blank';
    makerLink.rel = 'noopener noreferrer';
    el.dialogMeta.append(makerLink);
  } else {
    el.dialogMeta.append(maker);
  }
  el.dialogMeta.append(` · ${rest}`);
}

/** The pictures that there are, and the one that is chosen. */
function renderPicture(item, t) {
  const labels = { light: t.light, dark: t.dark, allowed: t.allowed, phone: WIDGET_COPY[state.lang].phone };
  const own = TABS[state.type].filter((tab) => tab !== el.tabAllowed || item.hasAllowed);
  if (!own.some((tab) => tab.dataset.tab === state.activeTab)) state.activeTab = state.mode;
  for (const tab of ALL_TABS) {
    const selected = tab.dataset.tab === state.activeTab;
    tab.textContent = labels[tab.dataset.tab];
    tab.hidden = !own.includes(tab);
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    if (selected) el.dialogTabpanel.setAttribute('aria-labelledby', tab.id);
  }
  const { width, height } = state.activeTab === 'phone' ? PHONE : { width: 640, height: 400 };
  el.dialogTabpanel.classList.toggle('is-phone', state.activeTab === 'phone');
  el.dialogImage.width = width;
  el.dialogImage.height = height;
  el.dialogImage.src = `${state.type}/${item.folder}/${state.activeTab}.png`;
  el.dialogImage.alt = t.previewAlt(nameOf(item), labels[state.activeTab]);
}

function themeReport(theme, t) {
  const r = theme.report;
  const lines = [
    `✓ ${t.valuesLine(r.values, r.dropped)}`,
    // nothing is called good that nobody can measure
    ...(r.poor > 0 ? [`! ${t.poorSome(r.poor)}`] : r.unmeasured === 0 ? [`✓ ${t.poorZero}`] : []),
    ...(r.unmeasured > 0 ? [`! ${t.unmeasured(r.unmeasured)}`] : []),
    r.dangerClear ? `✓ ${t.dangerOk}` : `! ${t.dangerLow}`,
  ];
  if (r.css) {
    const details = [t.cssLines(r.css.lines)];
    if (r.css.notYet.length > 0) details.push(t.cssNotYet(r.css.notYet));
    if (r.css.never.length > 0) details.push(t.cssNever(r.css.never));
    lines.push(`i ${details.join(' · ')}`);
  }
  for (const item of r.templates) {
    lines.push(`i ${t.template(item.name, item.for.includes('any') ? t.forAny : t.forKinds(item.for.map((kind) => t.kinds[kind])))}`);
  }
  if (r.icons > 0) lines.push(`i ${t.icons(r.icons)}`);
  if (r.live > 0) lines.push(`i ${t.live(r.live)}`);
  return lines.map((line) => make('li', '', line));
}

function renderDialog() {
  const item = currentItem();
  if (!item) return;
  const t = COPY[state.lang];
  const widgets = state.type === 'widgets';
  const own = WIDGET_COPY[state.lang];

  el.dialogTitle.textContent = nameOf(item);
  if (widgets) renderMeta(own.by, item.maker, own.facts(item));
  else renderMeta(t.madeBy, item.maker, [...(item.date ? [`${t.added} ${item.date}`] : []), `${t.needs}: Expressive Home ${item.minimumApp}`].join(' · '));

  renderPicture(item, t);
  const about = widgets ? item.about[state.lang] : item.description;
  el.dialogDesc.textContent = about;
  el.dialogDesc.hidden = !about;

  el.wantsCard.hidden = !widgets;
  el.swatchesCard.hidden = widgets;
  if (widgets) {
    el.headingWants.textContent = own.wantsHeading;
    el.dialogWants.replaceChildren(...wantsLines(item, state.lang, make));
  } else {
    el.headingSwatches.textContent = t.swatchesHeading;
    el.swatchLabelLight.textContent = t.light;
    el.swatchLabelDark.textContent = t.dark;
    renderSwatchDetail(el.dialogSwatchesLight, item.swatches.light);
    renderSwatchDetail(el.dialogSwatchesDark, item.swatches.dark);
  }

  el.headingReport.textContent = t.reportHeading;
  el.dialogReport.replaceChildren(...(widgets ? foundLines(item, state.lang, make) : themeReport(item, t)));

  const [copy, copied] = widgets ? [own.copyCode, own.copyDone] : [t.copyShareCode, t.copyShareDone];
  el.dialogCode.value = item.code;
  el.dialogCopy.textContent = state.dialogCopied ? `✓ ${copied}` : copy;
  el.dialogCopy.className = state.dialogCopied ? 'btn btn-accent btn-block' : 'btn btn-primary btn-block';
  el.dialogDownload.textContent = `↓ ${widgets ? own.save : t.downloadJson}`;
  el.dialogDownload.href = `${state.type}/${item.folder}/${widgets ? 'widget' : 'theme'}.json`;
  el.dialogDownload.setAttribute('download', `${item.folder}.${widgets ? 'widget' : 'expressive-theme'}.json`);
  el.dialogGithub.textContent = `${widgets ? own.read : t.openGithub} ↗`;
  el.dialogGithub.href = `${REPO_URL}/tree/main/${state.type}/${item.folder}`;
}

function selectCodeFallback() {
  const t = COPY[state.lang];
  el.dialogCopyHint.textContent = t.copyFallback;
  el.dialogCopyHint.hidden = false;
  el.dialogCode.focus();
  el.dialogCode.select();
  announce(t.copyFallback);
}

async function copyText(text) {
  if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
    throw new Error('clipboard unavailable');
  }
  await navigator.clipboard.writeText(text);
}

async function copyFromCard(item, opener) {
  try {
    await copyText(item.code);
    window.clearTimeout(state.copiedTimer);
    state.copiedFolder = item.folder;
    updateCopyButtons();
    announce(`${nameOf(item)}: ${COPY[state.lang].copied}`);
    state.copiedTimer = window.setTimeout(() => {
      state.copiedFolder = null;
      updateCopyButtons();
    }, 2200);
  } catch {
    openDialog(item.folder, opener);
    selectCodeFallback();
  }
}

async function copyFromDialog() {
  const item = currentItem();
  if (!item) return;
  try {
    await copyText(item.code);
    el.dialogCopyHint.hidden = true;
    window.clearTimeout(state.dialogCopyTimer);
    state.dialogCopied = true;
    renderDialog();
    announce(state.type === 'widgets' ? WIDGET_COPY[state.lang].copyDone : COPY[state.lang].copyShareDone);
    state.dialogCopyTimer = window.setTimeout(() => {
      state.dialogCopied = false;
      renderDialog();
    }, 2400);
  } catch {
    selectCodeFallback();
  }
}

function openDialog(folder, opener) {
  if (!isFolder(folder) || !state[state.type].some((item) => item.folder === folder)) return;
  window.clearTimeout(state.dialogCopyTimer);
  state.activeFolder = folder;
  state.activeTab = state.mode;
  state.opener = opener ?? null;
  state.dialogCopied = false;
  el.dialogCopyHint.hidden = true;
  renderDialog();
  syncUrl();
  if (!el.dialog.open) el.dialog.showModal();
}

/** Other cards, with what was searched and filtered there before. */
function chooseType(type) {
  if (type !== 'themes' && type !== 'widgets') return;
  state.type = type;
  state.copiedFolder = null;
  el.search.value = state.query[type];
  renderChrome();
  renderGrid();
  syncUrl();
}

function bindEvents() {
  for (const btn of el.typeGroup.querySelectorAll('button')) btn.addEventListener('click', () => chooseType(btn.dataset.type));

  for (const btn of el.langGroup.querySelectorAll('button')) {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang;
      if (next !== 'nl' && next !== 'en') return;
      state.lang = next;
      renderChrome();
      renderGrid();
      if (el.dialog.open) renderDialog();
      syncUrl();
    });
  }

  for (const btn of el.modeGroup.querySelectorAll('button')) {
    btn.addEventListener('click', () => {
      const next = btn.dataset.mode;
      if (next !== 'light' && next !== 'dark') return;
      state.mode = next;
      if (!el.dialog.open) state.activeTab = next;
      renderChrome();
      renderGrid();
      if (el.dialog.open && (state.activeTab === 'light' || state.activeTab === 'dark')) {
        state.activeTab = next;
        renderDialog();
      }
      syncUrl();
    });
  }

  el.search.addEventListener('input', () => {
    state.query[state.type] = el.search.value;
    renderGrid();
  });

  for (const chip of [...chips.themes, ...chips.widgets]) {
    chip.addEventListener('click', () => {
      state.filter[state.type] = chip.dataset.filter || 'all';
      renderChrome();
      renderGrid();
    });
  }

  el.dialogClose.addEventListener('click', () => el.dialog.close());
  el.dialog.addEventListener('click', (event) => {
    if (event.target === el.dialog) el.dialog.close();
  });
  el.dialog.addEventListener('close', () => {
    window.clearTimeout(state.dialogCopyTimer);
    state.activeFolder = null;
    state.dialogCopied = false;
    el.dialogCopyHint.hidden = true;
    syncUrl();
    if (state.opener && state.opener.isConnected && typeof state.opener.focus === 'function') {
      state.opener.focus();
    }
    state.opener = null;
  });

  for (const tab of ALL_TABS) {
    tab.addEventListener('click', () => {
      state.activeTab = tab.dataset.tab;
      renderDialog();
    });
    tab.addEventListener('keydown', (event) => {
      const visible = ALL_TABS.filter((item) => !item.hidden);
      const idx = visible.indexOf(tab);
      let next = null;
      if (event.key === 'ArrowRight') next = visible[(idx + 1) % visible.length];
      else if (event.key === 'ArrowLeft') next = visible[(idx - 1 + visible.length) % visible.length];
      else if (event.key === 'Home') next = visible[0];
      else if (event.key === 'End') next = visible[visible.length - 1];
      if (!next) return;
      event.preventDefault();
      next.focus();
      state.activeTab = next.dataset.tab;
      renderDialog();
    });
  }

  el.dialogCopy.addEventListener('click', copyFromDialog);
}

const isNumArray = (value) => Array.isArray(value) && value.every((n) => typeof n === 'number');
const isTemplate = (value) => Boolean(value) && typeof value.name === 'string' && Array.isArray(value.for)
  && value.for.every((kind) => kind === 'any' || (typeof kind === 'string' && Object.hasOwn(COPY.en.kinds, kind)));

function isValidEntry(entry) {
  if (!entry || typeof entry !== 'object') return false;
  const r = entry.report;
  const cssOk = r && (r.css === null || (
    typeof r.css === 'object' &&
    typeof r.css.lines === 'number' &&
    isNumArray(r.css.notYet) &&
    isNumArray(r.css.never)
  ));
  return Boolean(
    typeof entry.folder === 'string' &&
    FOLDER_RE.test(entry.folder) &&
    typeof entry.name === 'string' &&
    typeof entry.maker === 'string' &&
    typeof entry.description === 'string' &&
    typeof entry.date === 'string' &&
    typeof entry.minimumApp === 'string' &&
    typeof entry.hasCss === 'boolean' &&
    typeof entry.hasTemplates === 'boolean' &&
    typeof entry.hasAllowed === 'boolean' &&
    typeof entry.userSeed === 'boolean' &&
    typeof entry.code === 'string' &&
    r &&
    typeof r.values === 'number' &&
    typeof r.dropped === 'number' &&
    typeof r.poor === 'number' &&
    typeof r.unmeasured === 'number' &&
    typeof r.icons === 'number' &&
    typeof r.live === 'number' &&
    Array.isArray(r.templates) &&
    r.templates.every(isTemplate) &&
    typeof r.dangerClear === 'boolean' &&
    cssOk &&
    entry.swatches &&
    Array.isArray(entry.swatches.light) &&
    Array.isArray(entry.swatches.dark),
  );
}

async function init() {
  renderChrome();
  bindEvents();
  try {
    const response = await fetch('./catalog.json', { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    state.themes = Array.isArray(data?.themes) ? data.themes.filter(isValidEntry) : [];
    state.widgets = Array.isArray(data?.widgets) ? data.widgets.filter(isValidWidget) : [];
    renderChrome();
    renderGrid();
    openDialog(asked.folder, null);
  } catch {
    el.status.textContent = COPY[state.lang].loadError;
    el.status.hidden = false;
  }
}

init();
