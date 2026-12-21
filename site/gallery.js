// Interactive static theme gallery client.
// Runs on a shared GitHub Pages origin with strict CSP: no browser storage, no raw markup injection, no inline style attributes.

const FOLDER_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const GITHUB_NAME_RE = /^[A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38}$/;
const HEX_RE = /^#[0-9a-f]{6}$/i;
const REPO_URL = 'https://github.com/DIMENTS/expressive-home-themes';

const COPY = {
  nl: {
    pageTitle: 'Thema’s voor Expressive Home',
    title: 'Thema’s voor Expressive Home',
    subtitle: (n) => `${n} nagekeken thema’s · kies, vergelijk licht en donker, en kopieer met één klik`,
    langLabel: 'Taal',
    modeLabel: 'Weergave',
    light: 'Licht',
    dark: 'Donker',
    allowed: 'Na Alles toestaan',
    submit: 'Thema insturen',
    searchPlaceholder: 'Zoek op naam, maker of sfeer…',
    searchLabel: 'Zoek thema’s',
    filterLabel: 'Filters',
    filterAll: (n) => `Alles (${n})`,
    filterPlain: (n) => `Zonder eigen CSS (${n})`,
    filterCss: (n) => `Met eigen CSS (${n})`,
    filterSeed: (n) => `Volgt eigen kleur (${n})`,
    countAll: (n) => `${n} van ${n} thema’s`,
    countFiltered: (shown, total) => `${shown} van ${total} thema’s`,
    by: 'door',
    badgeCss: 'eigen CSS',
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
    dangerOk: 'Alarm blijft goed zichtbaar',
    dangerLow: 'Alarm valt minder op dan in Rustig',
    cssLines: (n) => `Eigen CSS: ${n} regels`,
    cssNotYet: (list) => `${list.length === 1 ? 'regel' : 'regels'} ${list.join(', ')} ${list.length === 1 ? 'werkt' : 'werken'} pas na Alles toestaan`,
    cssNever: (list) => `${list.length === 1 ? 'regel' : 'regels'} ${list.join(', ')} ${list.length === 1 ? 'werkt' : 'werken'} nooit`,
    downloadJson: 'theme.json',
    openGithub: 'Open op GitHub',
    previewAlt: (name, tab) => `${name} (${tab})`,
    empty: 'Geen thema’s gevonden voor deze zoekopdracht of dit filter.',
    loadError: 'De catalogus kon niet worden geladen.',
    footer: 'Thema’s worden gedeeld onder CC BY 4.0: gebruik en pas ze aan met naamsvermelding.',
    previewTabsLabel: 'Voorbeeldstand',
  },
  en: {
    pageTitle: 'Expressive Home themes',
    title: 'Expressive Home themes',
    subtitle: (n) => `${n} checked themes · browse, compare light and dark, and copy in one click`,
    langLabel: 'Language',
    modeLabel: 'Appearance',
    light: 'Light',
    dark: 'Dark',
    allowed: 'After Allow everything',
    submit: 'Submit theme',
    searchPlaceholder: 'Search by name, maker, or mood…',
    searchLabel: 'Search themes',
    filterLabel: 'Filters',
    filterAll: (n) => `All (${n})`,
    filterPlain: (n) => `No own CSS (${n})`,
    filterCss: (n) => `With own CSS (${n})`,
    filterSeed: (n) => `Follows own colour (${n})`,
    countAll: (n) => `${n} of ${n} themes`,
    countFiltered: (shown, total) => `${shown} of ${total} themes`,
    by: 'by',
    badgeCss: 'own CSS',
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
    dangerOk: 'Alarms remain clearly visible',
    dangerLow: 'Alarms stand out less than in Rustig',
    cssLines: (n) => `Own CSS: ${n} lines`,
    cssNotYet: (list) => `${list.length === 1 ? 'line' : 'lines'} ${list.join(', ')} ${list.length === 1 ? 'works' : 'work'} only after Allow everything`,
    cssNever: (list) => `${list.length === 1 ? 'line' : 'lines'} ${list.join(', ')} never ${list.length === 1 ? 'works' : 'work'}`,
    downloadJson: 'theme.json',
    openGithub: 'Open on GitHub',
    previewAlt: (name, tab) => `${name} (${tab})`,
    empty: 'No themes match this search or filter.',
    loadError: 'Could not load the theme catalogue.',
    footer: 'Themes are shared under CC BY 4.0: use and adapt them with attribution.',
    previewTabsLabel: 'Preview mode',
  },
};

const params = new URLSearchParams(window.location.search);
const initialLang = params.get('lang') === 'en' ? 'en' : params.get('lang') === 'nl' ? 'nl' : (navigator.language || '').toLowerCase().startsWith('nl') ? 'nl' : 'en';
const initialMode = params.get('mode') === 'dark' ? 'dark' : params.get('mode') === 'light' ? 'light' : window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
const initialThemeParam = params.get('theme');

const state = {
  lang: initialLang,
  mode: initialMode,
  filter: 'all',
  query: '',
  themes: [],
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
  labelSubmit: byId('label-submit'),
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
  dialogImage: byId('dialog-image'),
  dialogDesc: byId('dialog-desc'),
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

function syncUrl() {
  const next = new URLSearchParams();
  next.set('lang', state.lang);
  next.set('mode', state.mode);
  if (state.activeFolder && FOLDER_RE.test(state.activeFolder)) {
    next.set('theme', state.activeFolder);
  }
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
  if (filter === 'userSeed') return theme.userSeed;
  return true;
}

function visibleThemes() {
  const q = state.query.trim().toLowerCase();
  return state.themes.filter((theme) => {
    if (!matchesFilter(theme, state.filter)) return false;
    if (!q) return true;
    const hay = `${theme.name} ${theme.maker} ${theme.description}`.toLowerCase();
    return hay.includes(q);
  });
}

function currentTheme() {
  return state.themes.find((item) => item.folder === state.activeFolder) ?? null;
}

function renderChrome() {
  const t = COPY[state.lang];
  document.documentElement.lang = state.lang;
  document.documentElement.dataset.mode = state.mode;
  document.title = t.pageTitle;
  el.title.textContent = t.title;
  el.subtitle.textContent = t.subtitle(state.themes.length);
  el.langGroup.setAttribute('aria-label', t.langLabel);
  el.modeGroup.setAttribute('aria-label', t.modeLabel);
  el.labelLight.textContent = t.light;
  el.labelDark.textContent = t.dark;
  el.labelSubmit.textContent = t.submit;
  el.search.placeholder = t.searchPlaceholder;
  el.search.setAttribute('aria-label', t.searchLabel);
  el.filterGroup.setAttribute('aria-label', t.filterLabel);
  el.footerText.textContent = t.footer;
  el.dialogClose.setAttribute('aria-label', t.close);
  el.previewTabs.setAttribute('aria-label', t.previewTabsLabel);
  el.labelCode.textContent = t.codeLabel;

  for (const btn of el.langGroup.querySelectorAll('button')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === state.lang));
  }
  for (const btn of el.modeGroup.querySelectorAll('button')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.mode === state.mode));
  }

  const all = state.themes.length;
  const plain = state.themes.filter((item) => !item.hasCss).length;
  const css = state.themes.filter((item) => item.hasCss).length;
  const seed = state.themes.filter((item) => item.userSeed).length;
  const labels = {
    all: t.filterAll(all),
    plain: t.filterPlain(plain),
    css: t.filterCss(css),
    userSeed: t.filterSeed(seed),
  };
  for (const chip of el.filterGroup.querySelectorAll('button')) {
    const key = chip.dataset.filter;
    chip.textContent = labels[key] ?? '';
    chip.setAttribute('aria-pressed', String(key === state.filter));
  }
}

function renderGrid() {
  const t = COPY[state.lang];
  const shown = visibleThemes();
  el.count.textContent = shown.length === state.themes.length
    ? t.countAll(state.themes.length)
    : t.countFiltered(shown.length, state.themes.length);

  el.grid.replaceChildren();
  if (shown.length === 0) {
    el.status.textContent = t.empty;
    el.status.hidden = false;
    return;
  }
  el.status.hidden = true;

  for (const theme of shown) {
    const card = make('article', 'card');
    const previewBtn = make('button', 'preview-btn');
    previewBtn.type = 'button';
    previewBtn.setAttribute('aria-label', `${t.view}: ${theme.name}`);
    const img = make('img');
    img.width = 640;
    img.height = 400;
    img.loading = 'lazy';
    img.src = `themes/${theme.folder}/${state.mode}.png`;
    img.alt = t.previewAlt(theme.name, state.mode === 'dark' ? t.dark : t.light);
    previewBtn.append(img);
    previewBtn.addEventListener('click', () => openDialog(theme.folder, previewBtn));

    const head = make('div', 'card-head');
    head.append(make('h2', 'card-title', theme.name));
    head.append(make('span', 'card-maker', `${t.by} ${theme.maker}`));

    const desc = make('p', 'card-desc', theme.description);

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
    if (theme.userSeed) badges.append(make('span', 'badge badge-accent', t.badgeSeed));
    badges.append(make('span', 'badge', theme.minimumApp));
    meta.append(swatches, badges);

    const actions = make('div', 'card-actions');
    const viewBtn = make('button', 'btn btn-secondary', t.view);
    viewBtn.type = 'button';
    viewBtn.dataset.folder = theme.folder;
    viewBtn.addEventListener('click', () => openDialog(theme.folder, viewBtn));

    const isCopied = state.copiedFolder === theme.folder;
    const copyBtn = make('button', isCopied ? 'btn btn-copied' : 'btn btn-primary', isCopied ? `✓ ${t.copied}` : t.copyCode);
    copyBtn.type = 'button';
    copyBtn.dataset.folder = theme.folder;
    copyBtn.dataset.action = 'copy';
    copyBtn.addEventListener('click', () => copyFromCard(theme, copyBtn));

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

function renderDialog() {
  const theme = currentTheme();
  if (!theme) return;
  const t = COPY[state.lang];

  el.dialogTitle.textContent = theme.name;
  el.dialogMeta.replaceChildren();
  el.dialogMeta.append(`${t.madeBy} `);
  if (GITHUB_NAME_RE.test(theme.maker)) {
    const makerLink = make('a', '', theme.maker);
    makerLink.href = `https://github.com/${encodeURIComponent(theme.maker)}`;
    makerLink.target = '_blank';
    makerLink.rel = 'noopener noreferrer';
    el.dialogMeta.append(makerLink);
  } else {
    el.dialogMeta.append(theme.maker);
  }
  const rest = [];
  if (theme.date) rest.push(`${t.added} ${theme.date}`);
  rest.push(`${t.needs}: Expressive Home ${theme.minimumApp}`);
  el.dialogMeta.append(` · ${rest.join(' · ')}`);

  el.tabLight.textContent = t.light;
  el.tabDark.textContent = t.dark;
  el.tabAllowed.textContent = t.allowed;
  el.tabAllowed.hidden = !theme.hasAllowed;
  if (state.activeTab === 'allowed' && !theme.hasAllowed) state.activeTab = state.mode;

  for (const tab of [el.tabLight, el.tabDark, el.tabAllowed]) {
    const selected = tab.dataset.tab === state.activeTab;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    if (selected) el.dialogTabpanel.setAttribute('aria-labelledby', tab.id);
  }

  const tabLabel = state.activeTab === 'allowed' ? t.allowed : state.activeTab === 'dark' ? t.dark : t.light;
  el.dialogImage.src = `themes/${theme.folder}/${state.activeTab}.png`;
  el.dialogImage.alt = t.previewAlt(theme.name, tabLabel);
  el.dialogDesc.textContent = theme.description;
  el.dialogDesc.hidden = !theme.description;

  el.headingSwatches.textContent = t.swatchesHeading;
  el.swatchLabelLight.textContent = t.light;
  el.swatchLabelDark.textContent = t.dark;
  renderSwatchDetail(el.dialogSwatchesLight, theme.swatches.light);
  renderSwatchDetail(el.dialogSwatchesDark, theme.swatches.dark);

  el.headingReport.textContent = t.reportHeading;
  el.dialogReport.replaceChildren();
  const r = theme.report;
  const lines = [
    `✓ ${t.valuesLine(r.values, r.dropped)}`,
    r.poor === 0 ? `✓ ${t.poorZero}` : `! ${t.poorSome(r.poor)}`,
    r.dangerClear ? `✓ ${t.dangerOk}` : `! ${t.dangerLow}`,
  ];
  if (r.css) {
    const details = [t.cssLines(r.css.lines)];
    if (r.css.notYet.length > 0) details.push(t.cssNotYet(r.css.notYet));
    if (r.css.never.length > 0) details.push(t.cssNever(r.css.never));
    lines.push(`i ${details.join(' · ')}`);
  }
  for (const line of lines) {
    el.dialogReport.append(make('li', '', line));
  }

  el.dialogCode.value = theme.code;
  el.dialogCopy.textContent = state.dialogCopied ? `✓ ${t.copyShareDone}` : t.copyShareCode;
  el.dialogCopy.className = state.dialogCopied ? 'btn btn-accent btn-block' : 'btn btn-primary btn-block';
  el.dialogDownload.textContent = `↓ ${t.downloadJson}`;
  el.dialogDownload.href = `themes/${theme.folder}/theme.json`;
  el.dialogDownload.setAttribute('download', `${theme.folder}.expressive-theme.json`);
  el.dialogGithub.textContent = `${t.openGithub} ↗`;
  el.dialogGithub.href = `${REPO_URL}/tree/main/themes/${theme.folder}`;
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

async function copyFromCard(theme, opener) {
  try {
    await copyText(theme.code);
    window.clearTimeout(state.copiedTimer);
    state.copiedFolder = theme.folder;
    updateCopyButtons();
    announce(`${theme.name}: ${COPY[state.lang].copied}`);
    state.copiedTimer = window.setTimeout(() => {
      state.copiedFolder = null;
      updateCopyButtons();
    }, 2200);
  } catch {
    openDialog(theme.folder, opener);
    selectCodeFallback();
  }
}

async function copyFromDialog() {
  const theme = currentTheme();
  if (!theme) return;
  try {
    await copyText(theme.code);
    el.dialogCopyHint.hidden = true;
    window.clearTimeout(state.dialogCopyTimer);
    state.dialogCopied = true;
    renderDialog();
    announce(COPY[state.lang].copyShareDone);
    state.dialogCopyTimer = window.setTimeout(() => {
      state.dialogCopied = false;
      renderDialog();
    }, 2400);
  } catch {
    selectCodeFallback();
  }
}

function openDialog(folder, opener) {
  if (!FOLDER_RE.test(folder) || !state.themes.some((item) => item.folder === folder)) return;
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

function bindEvents() {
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
      if (el.dialog.open && state.activeTab !== 'allowed') {
        state.activeTab = next;
        renderDialog();
      }
      syncUrl();
    });
  }

  el.search.addEventListener('input', () => {
    state.query = el.search.value;
    renderGrid();
  });

  for (const chip of el.filterGroup.querySelectorAll('button')) {
    chip.addEventListener('click', () => {
      state.filter = chip.dataset.filter || 'all';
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

  const tabs = [el.tabLight, el.tabDark, el.tabAllowed];
  for (const tab of tabs) {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      if (target !== 'light' && target !== 'dark' && target !== 'allowed') return;
      state.activeTab = target;
      renderDialog();
    });
    tab.addEventListener('keydown', (event) => {
      const visible = tabs.filter((item) => !item.hidden);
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
    typeof entry.hasAllowed === 'boolean' &&
    typeof entry.userSeed === 'boolean' &&
    typeof entry.code === 'string' &&
    r &&
    typeof r.values === 'number' &&
    typeof r.dropped === 'number' &&
    typeof r.poor === 'number' &&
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
    renderChrome();
    renderGrid();
    if (initialThemeParam && FOLDER_RE.test(initialThemeParam) && state.themes.some((item) => item.folder === initialThemeParam)) {
      openDialog(initialThemeParam, null);
    }
  } catch {
    el.status.textContent = COPY[state.lang].loadError;
    el.status.hidden = false;
  }
}

init();
