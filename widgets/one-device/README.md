# One device / Eén apparaat

**Made by / Gemaakt door** [DIMENTS](https://github.com/DIMENTS) · **Version / Versie** 1.0.0 · **Needs / Nodig** Expressive Home 1.9.0 or newer / of nieuwer · **Added / Toegevoegd** 2026-12-30 · 6 kB · [MIT](../LICENSE)

tile / tegel

> How one device is, with a button to switch it. Hoe het met één apparaat is, met een knop erbij.

> How a device is, with a button to switch it on and off

> Hoe het met een apparaat staat, met een knop om het aan en uit te zetten

![One device / Eén apparaat, light](light.png)
![One device / Eén apparaat, dark](dark.png)
![One device / Eén apparaat, on a phone](phone.png)

## What this widget wants / Wat deze widget wil

- One device you choose. / Eén apparaat dat jij kiest.
- **Controls the devices you choose. A lock, door or alarm always asks in the dashboard first.** / **Bedient de apparaten die je kiest. Een slot, deur of alarm vraagt altijd eerst in het dashboard.**

**May not: / Mag niet:**

- No other rooms or devices, no key, nothing outside its own tile. The dashboard blocks the internet; never share anything secret through a widget. / Geen andere kamers of apparaten, geen sleutel, niets buiten zijn eigen tegel. Het dashboard houdt internet tegen; deel nooit iets geheims via een widget.

## What the check found / Wat de controle vond

- The file is right (format 2) and was read by the dashboard’s own code. / Het bestand klopt (formaat 2) en is gelezen door de code van het dashboard.
- Code to read: 79 lines, nothing packed or hidden seen. / Code om te lezen: 79 regels, geen ingepakte of verborgen code gezien.
- No red flags seen: the code does not name fetch, WebSocket, a second frame, a connection or a password field. / Geen rode vlaggen gezien: de code noemt geen fetch, WebSocket, tweede vak, verbinding of wachtwoordveld.
- In ten seconds on the example house, without a network: no second frame and no connection seen. / In tien seconden op het voorbeeldhuis, zonder netwerk: geen tweede vak en geen verbinding gezien.

## Code

Copy the code. In Expressive Home, open Add a widget, and paste it. / Kopieer de code. Open in Expressive Home Widget toevoegen, en plak hem.

```text
EW2.q1ZKyy_KTSxRslJKrSgoSi0uzixL1c3Iz03VLc9MSU8tUdJRKkstKs7Mz1OyMtJRykwBqszPS9VNSS3LTE4FyuYl5qYqWVUrpQIVKPnnpSogZHKAIq6HV-YpJBYUJBYlAm2p1VFKSS1OLsosKAGbCNXmkV-ukAjVqJBZrKNQnlmSARRJKi0pyc9TKMlXKAaKJGcoZJYoAPmJeSkK-WlpMCs88lMVMlJLFHKBODUVYZtCcQmQ1IGLZ-flFyjk54LVJibmKQCFSoEGlqQqVKWWlAAdAnRdZjLIWUo5mekZJUmlOUlAOyDhEAYLBCVDPQM9A6B4QWpRbmYxSLBYySpaCeL6YqAE0IiSovwcpVgdpeLMKqAQ0JvJ-TkgVYY6RkDRovxyBKcgMS8V6Iu0xJziVB2ltNIcGAfommKguzLz0kGKqyFBDw_cksqCVBR-ZkkOIh5cUOLAER78tTpQc8oSc0qRjElOLEhMyszJLKnEMCo8AxiSwGAqzgC5GmpiOFAsIzMLGDNAv0JiFWwh3EG1QJ9llOSC1NokFpVkJuekKiTnJBYX28ZAlcQo2cXkKSjYpGSWwWXK84tSiqESQKkMQ7gMKJUBJWz0MwxhsgVwyeLEzJQYJQVgmKeCeCWJJaXFYMUFWNQCZVORJG30gQ6AsGCpDRgkQIUQHtDYjMyUlNQ8O5visnSFsszUcqf8CqC0gYKBgpEJEAFVJBZlJupClAFlSopKwRYUJALTcApQwNfQSMG4zNLXXMFMzyTRQsECqNUQhIFmxCjpA50CNBpIQmwEusVGHxpkdqDUVAyMfqWk_JRKhWqF3MSi9Mw8KwUDa4XamLwMQx2FAlTRfGBmTcvJL7eCOtsamLwrSnQRwqk5OZkFxZnF1grlGZklqbrFBYnJqVYKefnlRYkFYFOjITpjgQanZBYX5CRWgqSBGVsxM7cgv6gkMa8ErE4Pml-rFZLyK3SBKR2YUq2A7KKU1CJdoJA1MKOBspEV0KMGZRnWCgWJKSlgNQYKZYlFGrq6JZk5qbpAUR0FQ5OCCk1rhH3pRZkp1mBStyQ1FygGdCkwC5Xm5hVbKeRm5uUmVmgYALWlFWkqJJaW5APVJhZYKVgUAG1NBGbePF1QJkzNA1qeDCRTi2DCQC_nFsMFQdGOGWJAi_KLrJDdmJYOdFwa0ETdtMTczJxKmCSSkCYkTMApGBQlmXmgArQkAxZXeqAUDJQAawEVC3ALgMlNNycxKTVHNwcsAfSWKTg0cjKB5SwsDLEoBsnrKBgZgBWDzS1HUQzh6RYDC6O8dB0FMwMDqCPBeUBHQQ-Ub3A6CZTidIthLjLG6yKoWoiDDM3AajFDEWwtJCyBrtDXAqZAYDFSDowKhXKQE0HldR4w9DKBeTAjVQEY68DUlZ-mACx4wALw-kFBSx_kC6DrrfLySzSsgCmkpFJTQVsB4jP0hAu2Dpq5q4HpIMdKoTQPWLRa40y4SLFnAk5TIAGYvyEiUOVFiSmZpcAEZWQCEkwuLSoGebogPxOS6NASNNhLWNJgUmJydnpRfmleCkqAgSoj3aR0rIEJlgOHZUlRYl5xJqg-tUIySBesRUHP0LQYyf_R4KIKXM-npsDLKlBWx-cEAq6AOQRui1VafnJpsW5ZZnFmUg4oOvJLS0BpA5FtQNLgANZRAKUsheL8HGBSRJYF26UDCtEiYDg5g3hAK6AG6QJrf2AEWinomoKCHWgxqHCuVoDGGSQyYPEF4aVlguIdkhxAOSIb6Bpkw2GisHg3AmmCCoGsTAaVL-DwgaVeUJEISaNALanQNktRPrCBAWxSAWtMK3CihaY7cCumAJxwHXJTUzITFTSAZRjcMmNLUCiA2jUayEkNWHCCxKtBaQRR3BJVLIJdqaAAT_bg5AoMMENrhazS4pLMNGCGTc1JswJluiJIgV6LcBswhaQBGzy6RakppcmpKbq5-ZD0BeFrgtILzGDk5AfNbQq1wHorC1Rt6esrIJqEVuCcDGxKgFp4IL_CG3igAAMFZwmoQEgGNs2SUqEtvtQUpAafXkxeWmleMsguoKgHsJFaGZSamFKpAWZCwwmYIouBrRVoy0nBVgEsqQdswgVDxTQ0rREK0zKBZtsqaAADIzW5BJjIFGztFFKASTAXmDL0CktTiyqDoVIINUj6oT6wBRukoQ7hqoNUgNQA_Y9UcoG9V55YrJCckV8MbH1CCzqYW60V8oCtP2CpmAoWLwIXdaAg1QHGHkQYHHgK6UAxhAughgH9AHY7xLvQ1ijI2xrwAIC0Cj1TijXUIfLqmtEGsUhuTQS6IDcptUgB6MaSDKBNOYl56aWJ6cAkXgQstYBFcwk0nZdDW4VANbmpicWlwIQB9A7IGHgMJeYCc0uJRrUCuK2pAyxzM0uAEQ9Mowq10LiCWgpsnZaACvpEoLH5oIYiMAUAW8D5CkWlwLRRBMxRBqA-gCFEC8TXUIfaQoxVsLW1VVBXVVdQUwNbAOIaKthDrFbQAmUkBSsIzxrZFFDjCGgGxDC9knyf_OTEnNTgkiJgfEDDDRYEGpo64KZWRWZuaa5bUSLYky6Z6UDbgRkV6CWowUWpJaVFeVBn2UNs0FZQB0JtqKAVWBCsvBYlmUBci5ZKrMEBDiz4FMApAZgMQGkDrULMRw16cDXonwYM-8SyxExgeyEHqBPexs8ERiQiBjLTFDQU4co0Ye6HeD4-XkM9sTyxUl0TJdiARgFDDdnAaFgi1gN7IlahpgZFXi8_D5iBrZGsBJkBUQTRAo4zUAaAO0FdHUk9qJ0BTCKoytUhEacO1wJNc0BVmgT1FoNjGaEXLo0akSBhYN0E1gL2hDowVuGhgzDTHiStDoxcdZAaTSADJAfuS4Hi3wqcALDrq0wtBmvMy4eGMzRZIOITWHBqwGMMEgfQyLeFJhMN1BgCuxQoCVUFzBYQlh48poEWQ4Uw40kB1EJKSQUWaakpUGMhxRu4FauuqQdKwM6QFjbCEriB4KauFVISAjoR6EZ4IoKaBU6luA2DJWKIAChA4QkCZgCwBYihH64IUhTrQVr1QAlFiNeAaQ7C0gMmWVBAoCoHCjqWAFMGkJsKTPug5hK4va2ug8ub6nB_4TYC2uICGgItWyBuUbS1RQQ0KJIgDkMkUlD7TBMlTUDtAHalXMuAHvbJLAb6O7UIGMY5mcnZQAsSiyvzkqF1AUqCqVbITEEvBTCTD7QoAtbp5cBSBly0AEt_YOvBGks7PKkSJADMI8CYBvOAxRuwUQFyhEJeankxqFBH6EB2DNR8WwVg6QKsRlArLWAAOsMHJMJAgaEBcjo0--lgKVigQaYICzKkzA-zCZR_ga2aUlA0aOJNQYh0C1cPiQFYTQlRkJ8Hr0Z1wDkUogpdshhFFpKTkRQWgRswIBFQownkkGLY0Atw1Aicb4DtKGcwAz5GBlSZDxluA7GAI2FAJng8rBI02gQmgQM1-UAmkNBRApXgQLZffgmwUEtMzgCleqAw1HdAmRBQlZMCLOWA3SlQZGeDhnRAAz1ITvAGJRjk4TWYIxwTEa4IzSyBuyIrEe6I1FQkV2QCh9-AhXZqZnZSYmIRijtcgM7IKc0GduHygKqAw1W1AA.swbp5g
```

Or download [widget.json](widget.json) and choose it there as a file. / Of download [widget.json](widget.json) en kies het daar als bestand.

## HTML

```html
<article class="device">
  <div class="words">
    <h1 class="name"></h1>
    <p class="said" role="status"></p>
    <p class="state"></p>
  </div>
  <button type="button" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v9M7 6.4a8 8 0 1 0 10 0"/></svg></button>
</article>
```

## CSS

```css
body { margin: 0; }
h1, p { margin: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
[hidden] { display: none !important; }
.device { box-sizing: border-box; height: 100vh; padding: 0 var(--tile-pad, 14px); display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 8px; align-content: center; align-items: center;
  overflow: hidden; color: var(--tile-fg); font-family: var(--font-family); }
.words { min-width: 0; }
.name { font-size: var(--type-label-l-size, 15px); line-height: var(--type-label-l-line, 20px); font-weight: var(--weight-strong, 600); }
.state, .said { font-size: var(--type-body-s-size, 13px); line-height: var(--type-body-s-line, 16px); color: var(--tile-state-fg); }
/* what went wrong stands in the place of how the device is */
.said:not(:empty) + .state { display: none; }
button { all: unset; box-sizing: border-box; min-width: 48px; min-height: 48px; border-radius: 24px; cursor: pointer; display: grid; place-items: center;
  background: var(--tile-icon-bg); color: var(--tile-icon-fg); transition: background-color .15s; }
button[aria-pressed="true"] { background: var(--tile-icon-on-bg); color: var(--tile-icon-on-fg); }
button:focus-visible { outline: var(--focus-width, 3px) solid var(--focus-color, currentColor); outline-offset: -5px; }
svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 2px; stroke-linecap: round; }
/* one place wide, with room for it: the button on top */
@media (max-width: 239px) and (min-height: 100px) {
  .device { grid-template-columns: minmax(0, 1fr); }
  button { order: -1; justify-self: start; }
}
@media (prefers-reduced-motion: reduce) { button { transition: none; } }
```

## JS

```js
// One device: how it is, and a button for one that can be switched on and off.
function onHomeyReady(Homey) {
  const settings = Homey.getSettings();
  const find = (selector) => document.querySelector(selector);
  const button = find('button');

  // the device that was chosen in the settings; null when there is none, or when it is gone
  const chosen = () => Homey.devices.get(Homey.getDeviceIds('device')[0]);

  // a number as this language writes it, with what it is measured in
  function amount({ value, units, max }) {
    // a part of a whole can also run from 0 to 1
    const number = units === '%' && max === 1 ? value * 100 : value;
    const text = number.toLocaleString(Homey.language(), { maximumFractionDigits: 1 });
    return units ? text + ' ' + units : text;
  }

  // the value that was chosen; without one, whether the device is on
  function stateOf({ available, capabilities }) {
    if (!available) return Homey.__('away');
    const cap = capabilities[settings.value] || capabilities.onoff;
    if (!cap || cap.value === null) return '';
    if (typeof cap.value === 'number') return amount(cap);
    if (typeof cap.value === 'string') return cap.value;
    return cap.id === 'onoff' ? Homey.__(cap.value ? 'on' : 'off') : cap.title + ': ' + Homey.__(cap.value ? 'yes' : 'no');
  }

  function show() {
    const device = chosen();
    const onoff = device && device.available ? device.capabilities.onoff : undefined;
    find('.name').textContent = device ? device.name : Homey.__('choose');
    find('.state').textContent = device ? stateOf(device) : '';
    find('.said').textContent = '';
    button.hidden = !onoff || !onoff.setable;
    button.setAttribute('aria-label', device ? device.name : '');
    button.setAttribute('aria-pressed', String(onoff !== undefined && onoff.value === true));
  }

  button.addEventListener('click', async () => {
    const { id, capabilities } = chosen();
    // the answer is one word; how the device is by then comes by itself, as news of the device
    const answer = await Homey.devices.setCapabilityValue(id, 'onoff', capabilities.onoff.value !== true);
    if (answer === 'refused') find('.said').textContent = Homey.__('refused');
  });

  Homey.on('device', show);
  Homey.on('devices', show);
  show();
  Homey.ready();
}
```
