# Night panel / Nachtpaneel

**Made by / Gemaakt door** [DIMENTS](https://github.com/DIMENTS) · **Version / Versie** 1.0.0 · **Needs / Nodig** Expressive Home 1.9.0 or newer / of nieuwer · **Added / Toegevoegd** 2026-12-30 · 9 kB · [MIT](../LICENSE)

tile / tegel · whole dashboard / heel dashboard

> The time and up to four rooms, for a whole dashboard. De tijd en hooguit vier kamers, voor een heel dashboard.

> The time, and how warm it is and what is on in up to four rooms, for a whole screen

> De tijd, en hoe warm het is en wat er aan is in hooguit vier kamers, voor een heel scherm

![Night panel / Nachtpaneel, light](light.png)
![Night panel / Nachtpaneel, dark](dark.png)
![Night panel / Nachtpaneel, on a phone](phone.png)

## What this widget wants / Wat deze widget wil

- 4 rooms you choose. Its name and everything in it, and what comes later. Reading only. / 4 kamers die jij kiest. De naam en alles wat erin staat, ook wat er later bij komt. Alleen lezen.
- Knows the names of your rooms. All rooms, and which is inside which. / Kent de namen van je kamers. Alle kamers, en welke in welke ligt.

**May not: / Mag niet:**

- It controls nothing: no devices, no flows. / Hij bedient niets: geen apparaten, geen flows.
- No other rooms or devices, no key, nothing outside its own tile. The dashboard blocks the internet; never share anything secret through a widget. / Geen andere kamers of apparaten, geen sleutel, niets buiten zijn eigen tegel. Het dashboard houdt internet tegen; deel nooit iets geheims via een widget.

## What the check found / Wat de controle vond

- The file is right (format 2) and was read by the dashboard’s own code. / Het bestand klopt (formaat 2) en is gelezen door de code van het dashboard.
- Code to read: 136 lines, nothing packed or hidden seen. / Code om te lezen: 136 regels, geen ingepakte of verborgen code gezien.
- No red flags seen: the code does not name fetch, WebSocket, a second frame, a connection or a password field. / Geen rode vlaggen gezien: de code noemt geen fetch, WebSocket, tweede vak, verbinding of wachtwoordveld.
- In ten seconds on the example house, without a network: no second frame and no connection seen. / In tien seconden op het voorbeeldhuis, zonder netwerk: geen tweede vak en geen verbinding gezien.

## Code

Copy the code. In Expressive Home, open Add a widget, and paste it. / Kopieer de code. Open in Expressive Home Widget toevoegen, en plak hem.

```text
EW2.q1ZKyy_KTSxRslJKrSgoSi0uzixL1c3Iz03VLc9MSU8tUdJRKkstKs7Mz1OyMtJRykwBqkwrzcnRLUjMS80ByuYl5qYqWVUrpQIVKPllpmeUKMClckBCickZJSARoFCtjlJKanFyUWZBCdhAqK6QjFSFkszcVB2FxLwUhYz8coXyxKJchcwShcxisFB5RiKYnZ-nkJmnUFqgUJKvkJZfWqRQlJ-fW6wDZBcpJAJV5eekKgCNTwWaCrXdBWRyVoqOQmoe0OBUiMEZqWDTgELlQHNTgXoT80ACmSA1-emlQIvLMoHC2UCvFQGNL8sHmp8KMgHoCaAFGalFuSC_ZCaDPKGUklickZSfWJQCtBQSaGGwEFMy1DPQMwCKFwC1ZBaDBIuVrKKBoVCWmZxaDJSoys8D0rE6SsWZVUAGMEiS83NAaox0TICiRfnlII6xjjGQAwlXq5Ki0lQdcCRA2ECXFKeWlGTmpYOUVkPiCBQyhkDzSyoLgNEDtgbEyyzJQcRWEFCNgiEsqLxBvgVya2t1kMwwIsYMI1QzjNDMMCbGDGNUM4zRzDAhxgwTVDNMgGYAgy2jJBckZpObCIzg5JzE4mLbGEhYxijZxeQpKNhkpCamANXD5EBcoJRNhiFcKCWxJBUkpJ9haGdTABcGpVqwcAFICmwKxMTSHLgacBqNUQKm1ZxUIDcns7gErKU0B6IUYVpafn4J1LSYPBt9kHvtgD5KLgbGq5K-lkI4KBtkJBaDkn9xSWKlQhowqSskAzNrMZAJ9H9JBjj9A7OXAlCVrm52amqBbkl-gQ6MXQTKn3BeUn5JSX4unJuTmlYCzm5QfnJ-UV5qkZ6Cln5MXlJ-SqVCtUJuYlF6Zp6VgoG1Qm1MXoahjkKGkY4C0Hygf1FkCxJTUoAJEqZSDxzcQCW6wHIjxQrk49wCDUOTggodBZOy3Mw8IAXkaForJOVX6AKzAlhvUn4RMECBzqywBmY9kNOtFAwNDMoyrBXygYVSWk5-uZVCRmZKCjBrJpaW5FsrpGQWF-QkVloppBdlpliDSd2S1FygWEmqLigvWYEVKhimFUF1pCcWAJ2TmJOsUZZYpAF2nqaCvoKRpjUocuDeQFIBC1RNBW0FhB5NDCXgsCakCBIFhFSBYgZNDdh5wKIiv8gKKlySmZOqm5YODMO0_LwS3bTE3MycSpgkkhBMAajAgesF5izdnMSk1BzdHLCEjoKhKTg-cjLzgPUBNPCxKAbJ6ygYGYAVg2IalFOAEY1kRWYesMDMLIFaW45iFoSnm5uaklkKTImmBgZAYzC9BUztJVDPweywskrLLCouAYZNSQkw71YrlKRWlOiWFCXmFYOqNCtgNQEsdJMTi1MhekBZFdVdkERobAZKhMAkqGFkUFYO9LdFWYYmkDIzwPS_IT4_FJcU5eel6yiYgf0AVgeUz0wE0nmlwOIoM9lKoSQxqTQnsQgkUAxxFrh0ALoLVCwAjajMATosD1jAWSsk5mSm5-kWp-akWQGrqhQCiRsYZqW5ecD0XZRakJpYogFK3bppmSVgr-UmVmiAfAjMPKpAr5mAvKYDygTAdATJARYFFQj3gLJyZh6oAVCSgZqbDY0KKoBBA1IMzZxFicCYK0aJrORUYPMAIq4D1gHK1onJ2elF-aV5KZhKk2DRCmpKUJh0YMboKOglJuWXlgCNQy8qrCEpBSEMdENmQXEmMELKMzKBQVlckJgMjoXyosQCiJGgZkNJBlIRBwwvUMBgz0hliTmlqdBsZGyEJRnpGRGfQECJFJRA4LGflpMKDH4QqQtyoJUCxJngaDQBxQzEjdCiBSqGMCkTaBY0ZiERCXMVtlg1BothxF2yLjBowV6CegDoQ3DOywS166yQdOiC87KCngmKb_SADblqrOYWFGUCnV8JjUlYFBIsEEA1J3IYQXIIJAcBG2klqXkl0ExEyKiYPGBFC2qQAmsLBWB1C65SM1NSFfLTwGxIpaiQVAoMXHCjEVjRZgADEESD5CESkJYs0MJihaRUYHGUCmzMQirSaGDZlQitWuOAdX5SjFKsAsz9oFwHiw70OgCiRVNBVwFL9aGLUjWA_IFuTwnYHlAThRx7wNUdfktAfimCe0ZHAU2upAjZAdACBVJHEukGaH1K2BU5eFyRg80VoOqVSEdAamJMN4CTDTBBJCqA0hSQApejmaA0AWqjgfJKMSRRgBUByx0gA9g3Kc8HpwoHUCmWqKABLKjhEWNiASqmFapBFT2sWIYXxKDyB1S0gi0HymMUUKiFE7wcRSmHiChdUSs1iF0YJRKkvgJK1mL3iZGlJcIn0LBHK86ySotLMtMqEZkVXAjrJqWWlKeCimxIVgaWzrnFoOIFWCtmguwEF3rI4YAeTsBCDVK3YS-pQc1a3WJYi8cYXFQTV81Ca1UDSDUKbUxCZHURRTHEUbBiDGwURA3Q1cBWpq4hsruLrfLySzSsgFaVVGoq1ClglGqEwtnQ3BQczggb0bUqIOkE9vbTgP1U3aLUlNLk1BTd3HxI4Q3hg41B1BjIpTvcLGDfJAvcNdFXcIT2vuF9YStwaYjo1QOLT_R-O7aePkgoNzGvEphQgV4CigGLzvw8PQXPEiCVU6lQDFRQrBeTB0wnxSUKQf7-vsEKtgrR6uDurrqOAphhBGMYwxgm6rHWoEyaVpqXDPIE0DAPYLepMgiYGCs1wExo-oQYDOtPA80GS-oBO_XBUDENWNsbpDAnMS-9NDE9Fa4QJqChqWBra6ugnpejrmAPonT9fNQVrBTUU_N03Z3UkYxIywT621ZBA9RsAWqyU0jJTwY2B_JK9ApLU4sqg1NzUpNL8os01PXUgV0AsCok3bmJ2SDLNUoSgbkUboR_UhZQkx6wWwnMNhpwA4FDI8BE7JqTCuKBtABbgdWQ7qcfUKsV2ACFWk1wWCkoAONVFwTAUQnOWUAGqC4rhojDVYHLNOThF7AOeFpQSClKLC8GN8Tg9Sm0NAT1ZhPhtSnIGEixC8zxeZXlYNtSc4qBBWpODigJQRKKAchaeFTmpCaWpYK6_xrAZArq60I7ubDeLajI1oHV27XQaIYHPqh0tlUgrNMKZoI9lKEHKjSAEWqgUGsNMRE0CqUBMTYa5EUdBZCSWJC7ofEBDPWizNRiDZCtwG4ePF5gDGjM6IH7AXrARBhQlA_sxJRUaqhD6x9QEkCYDeSoF1Soa8IcAExJGurgrra6JqiTBCwngZEOcbcthgeArRtgeoQkxVosMQ7uMSFFNLCnBRYDmWVgjRIHJZnJ2RpoQQtsPwMV5qWWK7gAE50GqiNBPTigG0EtcWdIkQ9Sm1-uV5Lvkw-siVNBeoKBoZWXrgHLUqC0CqwNslNABZp6DrBeAmZvCAfafgbyc4GmZcCkIUkZYSvI9XhtDQEqwGJrBrDMAppppJuSmZ5Zog7uU5UCu6DIQiA1zpXJoP6beoaRMZLdwEBNTAeNPQHTMyRn5AEdADUD2D4E1tfFEJWw0AVGG8glwDJcAxSy4OrXwADY7NAAOTYdIgsMb1WIBHQ0oBZHrkXJrdC4SQSNGUFixzexABo5oAguyyzOTMoB5QnQ0KI1UhZPBSfwVOBwLqwsACagcmD-Tc7IL04FNnlzE0HN5DxQ3wk8YJucAQzCVPCwKjDfJieC_Z4HTPUKxfkKhaWZqSU5lQgngbqCICeBy3S9tMwcYK9eQwNaEIMLNVihHA1lxGrq5QLdjqIGJQWCjARnbqgKSAFpBS4zNYCRBKodQCLqwGIQ0oCCyRWApCBCIElwPQiTS8ksA8mCxUCS4LoWRSNYRF0TXjCA3AGpS0F52rEEmMCAJR5QNajzpAvplYL0gUIcnpkhXgC1eIBegBiekwmrz-CqQPJ6icCRDmDyBlsD6fyCmRD36yBZD2WD3YeaM8DpBJg1oEaBjIUpKEotKS3KA-uEJDNY9QCtAcEVtX8euAoDx4FGHrjqMwCWNJA6MT5eQz0_LQ0YIsAaBixniCIHNgIsiyYGchFwPCMH2BTUUK_OqwV6Pw-a2KFJMiU1GdhhzIFUJnmpoBoGlK-KFapSi_IRjkzMBXYzQZkdWEeAe-fAEcu8TGD7ohbiYt_EkgxgsBRrgCU1FWwUgMP2pkBHGihYQTRowssILOUDsBGWmVua61aUCC4OXUBFQjGoiVcLGrXTgFgFbAUogIpvCA9U8iLVs-B2DdhHoJiAeCcdOBVTjKNFBKmJUcpgkBHQahAlvcPSNjQZQxMsRk0InZJAbvG4gIU8U4rhWQyS4TJTwKEGUQfVB1IPkkBNvlA328JMh-drCB_S3AEz9cCtEEibCZIeFNTU4HKJBYlJmTnA9ifQiPw8YFpCtSYflPogduGzAcMUPXDUgi0F5T1NvZzUvPSSDBSzc1MTi0uBbWIkT4ADgYD5UG3xoJ5DalEiMAsBjQfnNQ2gOrA2IA3yI6gjAmwiAHlIzgHVaEmpRfB8DopI9HoLVIaDgx2zYFSoqYHV7ArQ6EfTDfeWPTRzaMBEQPlQ_VHDZJh2cHJB0w0Na0hwKdiB8zqsINDIz9NENCwUQINqwPpEA1L-JQM5KUWpeQitKEZpQtIosLQqhjWGnEE6gKVALrD5CG9E4DXTBruZ0KINUpSCS1J1eGqN1tPTQzUsFtj7KnIFVnYaYFuAuaYEHGkgDiSt-gBHbIGFQnp6DtC8fFABDqzzbIBpUROt5MzPQ66eUfIros2UmaagoQitfDWhOjHTOLiS1IP00IAVH2jcEyQEqR5Lc0GNQ1gpABbXUTBALedBXUqMFhDEVGjoYRbdwPodWMGDy-d8RNGuro5SXgMb6CiFNSQKQCU2crpAaagkFlfmJSPCA9g3SQH1QorRG5IgQyuBzkwsTwS2IyBWgqdN9UCD5vA0AQpBsFK9_GxN5MZ4tUJmig60awNqjEMUQUt6SC4qBhdeOki9KwVo_GBtWUGaN6jzbojeDlJrC-LY_DxggssD2lEMCg5YdwViNEIFpBQBqgBZjF0SpB8eTPB6ENJNyssHz9EVp4JaXKDWd0kGsCgAdZdS8vOgnXB4qx445gkamwSOueTkoFoEToKgQqwSaJcGsH1YjNyuQrQOQTJ6UC4snQK9VoRotwKbsshRA0_b1dDegjUshCFDIPBmBaI_B3EVJOQ0oGkHqhfEREoweqCWpYYGUrVUBO7ZgzWBxilACb4YNlkMnGMHJ2ng0IUzmIHUVM6EtNDhAwDgYV9gIMJXQwCrDaA-R2DLElq5gQR0lMAc0IQ_RBiYU2CCoBESYNsFrhwkkQiau1eCZRKopcVQN4CWFoBmsZGc6Q2sUoDVDHRFgkJSZhaIBwyZEtDkBbCVnQdspQCb1qnAPiGmS1PBpRZQTWlmCapTgcKgxQ8YToUoh8hguhVsDcQpwBn2WgA.13qfrj4
```

Or download [widget.json](widget.json) and choose it there as a file. / Of download [widget.json](widget.json) en kies het daar als bestand.

## HTML

```html
<main class="panel">
  <header class="head"><h1 class="date"></h1><p class="time"></p></header>
  <ul class="rooms" role="list"></ul>
  <p class="foot"></p>
</main>
```

## CSS

```css
/* What has to stay free comes from the script as --keep-top, --keep-right, --keep-bottom, --keep-left and --keep-corner. */
body { margin: 0; }
h1, h2, p, ul { margin: 0; padding: 0; }
.panel { --pad: clamp(14px, 4vmin, 44px); box-sizing: border-box; height: 100vh; overflow: hidden auto; display: grid; grid-template-rows: auto 1fr auto; gap: calc(var(--pad) / 2);
  padding: calc(var(--keep-top) + var(--pad)) calc(var(--keep-right) + var(--pad)) calc(var(--keep-bottom) + var(--pad)) calc(var(--keep-left) + var(--pad));
  color: var(--tile-fg); font-family: var(--font-family); font-size: var(--type-label-l-size, 15px); line-height: var(--type-label-l-line, 20px); }
.date { font-size: inherit; font-weight: var(--weight-medium, 500); color: var(--tile-state-fg); }
.date::first-letter { text-transform: uppercase; }
.time { font-size: clamp(36px, min(20vw, 18vh), 160px); line-height: 1; font-weight: var(--weight-strong, 600); font-variant-numeric: tabular-nums; }
.rooms { list-style: none; align-self: end; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr)); gap: 8px; }
.room { min-width: 0; padding: 12px 16px; border-radius: var(--tile-cell-radius, 12px); background: var(--tile-cell-bg); }
.name { font-size: inherit; font-weight: var(--weight-medium, 500); }
.name, .about { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.warmth { margin: 8px 0; font-size: var(--type-value-size, 32px); line-height: 1.2; font-variant-numeric: tabular-nums; }
.lamps { display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: 4px; }
.lamps i { width: 16px; height: 6px; border-radius: 3px; background: var(--c-outline-variant); transition: background-color .4s; }
.lamps .on { background: var(--c-primary); }
.about { color: var(--tile-state-fg); }
.foot { display: grid; align-content: end; color: var(--tile-state-fg); }

/* The row at the side of the corner button is as high as the button, and ends before it. */
[data-corner^="b"] .foot { min-height: calc(var(--keep-corner) - var(--keep-bottom) - var(--pad)); }
[data-corner^="t"] .head { min-height: calc(var(--keep-corner) - var(--keep-top) - var(--pad)); }
[data-corner="br"] .foot, [data-corner="tr"] .head { padding-right: calc(var(--keep-corner) - var(--keep-right) - var(--pad)); }
[data-corner="bl"] .foot, [data-corner="tl"] .head { padding-left: calc(var(--keep-corner) - var(--keep-left) - var(--pad)); }

/* on a tile a room is three lines, and on a low one two */
@media (max-height: 480px) {
  .room { padding: 8px 12px; }
  .warmth { margin: 0; font-size: inherit; line-height: inherit; font-weight: var(--weight-strong, 600); }
  .lamps { display: none; }
}
@media (max-height: 299px) {
  .head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
  .room { padding: 6px 8px; font-size: var(--type-body-s-size, 13px); display: grid; grid-template-columns: minmax(0, 1fr) auto; column-gap: 4px; }
  .about { grid-column: 1 / -1; }
  .rooms:not(:empty) ~ .foot { display: none; }
}
@media (max-height: 175px) { .about { display: none; } }
@media (prefers-reduced-motion: reduce) { .lamps i { transition: none; } }
```

## JS

```js
// A whole dashboard: the time, and of up to four rooms how warm it is and how many lights are on. It only shows.
const ROOMS = ['room1', 'room2', 'room3', 'room4'];

function onHomeyReady(Homey) {
  const settings = Homey.getSettings();
  const language = Homey.language() === 'nl' ? 'nl-NL' : 'en-GB';
  const find = (name) => document.querySelector('.' + name);
  const make = (tag, name) => Object.assign(document.createElement(tag), { className: name });

  // ----- the room there is -----

  // on a whole screen the dashboard draws over the sides, and has a button in a corner; anywhere else all of it is 0
  function leaveRoom({ top, right, bottom, left, corner }) {
    const free = { top, right, bottom, left, corner: corner ? corner.size : 0 };
    for (const [side, size] of Object.entries(free)) document.documentElement.style.setProperty('--keep-' + side, size + 'px');
    find('panel').dataset.corner = corner ? corner.at : '';
  }

  // ----- the time -----

  let timer = 0;
  function tick() {
    const now = new Date();
    find('date').textContent = now.toLocaleDateString(language, { weekday: 'long', day: 'numeric', month: 'long' });
    find('time').textContent = now.toLocaleTimeString(language, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
    // again when the next minute begins
    timer = setTimeout(tick, 60000 - (now.getTime() % 60000));
  }

  // ----- the rooms -----

  const names = new Map();
  let visible = true;

  // one for each room that was chosen, made once: what changes in it can then do so quietly
  const cells = ROOMS.filter((setting) => settings[setting]).map((setting) => {
    const cell = { setting, name: make('h2', 'name'), warmth: make('p', 'warmth'), lamps: make('div', 'lamps'), about: make('p', 'about') };
    cell.lamps.setAttribute('aria-hidden', 'true');
    const item = make('li', 'room');
    item.append(cell.name, cell.warmth, cell.lamps, cell.about);
    find('rooms').append(item);
    return cell;
  });

  const lightsOn = (n) => (n === 0 ? Homey.__('off') : n === 1 ? Homey.__('light') : Homey.__('lights').replace('{n}', n));
  // one decimal, and never minus zero
  const amount = ({ value, units }) => (Math.abs(value) < 0.05 ? 0 : value).toLocaleString(language, { maximumFractionDigits: 1 }) + (units ? ' ' + units : '');

  // shows one room, and gives how many lights are on there
  function showRoom({ setting, name, warmth, lamps, about }) {
    const devices = Homey.getDeviceIds(setting).map((id) => Homey.devices.get(id));
    const lights = devices.filter((device) => device.class === 'light' && device.capabilities.onoff);
    const on = lights.filter((device) => device.capabilities.onoff.value === true).length;
    const measured = devices.map((device) => device.capabilities.measure_temperature).find((cap) => cap && typeof cap.value === 'number');
    name.textContent = names.get(settings[setting]) || '';
    warmth.textContent = measured ? amount(measured) : '–';
    about.textContent = lights.length > 0 ? lightsOn(on) : '';
    while (lamps.children.length > lights.length) lamps.lastElementChild.remove();
    while (lamps.children.length < lights.length) lamps.append(make('i', ''));
    [...lamps.children].forEach((lamp, at) => lamp.classList.toggle('on', at < on));
    return on;
  }

  function show() {
    if (!visible) return;
    const on = cells.reduce((sum, cell) => sum + showRoom(cell), 0);
    find('foot').textContent = cells.length === 0 ? Homey.__('choose') : on === 0 ? '' : Homey.__('all').replace('{lights}', lightsOn(on));
  }

  async function readNames() {
    const reply = await Homey.zones.list();
    if (reply.ok) for (const { id, name } of reply.value) names.set(id, name);
    show();
  }

  // ----- what comes from the dashboard -----

  Homey.on('insets', leaveRoom);
  Homey.on('device', show);
  Homey.on('devices', readNames);
  // where nobody sees it nothing is done, and the time stands still
  Homey.on('visibility', (news) => {
    visible = news.visible;
    clearTimeout(timer);
    if (visible) { tick(); show(); }
  });

  leaveRoom(Homey.insets());
  tick();
  readNames().then(() => Homey.ready());
}
```
