# Gauge / Meter

**Made by / Gemaakt door** [DIMENTS](https://github.com/DIMENTS) · **Version / Versie** 1.0.0 · **Needs / Nodig** Expressive Home 1.1.0 or newer / of nieuwer · **Added / Toegevoegd** 2026-12-30 · 4 kB · [MIT](../LICENSE)

tile / tegel

> One value of a device on a dial. Eén waarde van een apparaat op een wijzerplaat.

> One value of a device on a dial

> Eén waarde van een apparaat op een wijzerplaat

![Gauge / Meter, light](light.png)
![Gauge / Meter, dark](dark.png)
![Gauge / Meter, on a phone](phone.png)

## What this widget wants / Wat deze widget wil

- Read the values of the devices you choose when you place it (1). / De waarden lezen van de apparaten die je bij het plaatsen kiest (1).
- **Control those devices as a tile does. A lock, door or alarm always asks in the dashboard first.** / **Die apparaten bedienen zoals een tegel. Een slot, deur of alarm vraagt altijd eerst in het dashboard.**

**May not: / Mag niet:**

- No other devices, no key, nothing kept, nothing outside its own tile. The dashboard blocks the internet; a determined maker could find a way around that, so never share anything secret through a widget. / Geen andere apparaten, geen sleutel, niets bewaren, niets buiten zijn eigen tegel. Het dashboard houdt internet tegen; een vastberaden maker kan daar een weg omheen vinden, dus deel nooit iets geheims via een widget.

## What the check found / Wat de controle vond

- The file is right (format 1) and was read by the dashboard’s own code. / Het bestand klopt (formaat 1) en is gelezen door de code van het dashboard.
- Code to read: 37 lines, nothing packed or hidden seen. / Code om te lezen: 37 regels, geen ingepakte of verborgen code gezien.
- No red flags seen: the code does not name fetch, WebSocket, a second frame, a connection or a password field. / Geen rode vlaggen gezien: de code noemt geen fetch, WebSocket, tweede vak, verbinding of wachtwoordveld.
- In ten seconds on the example house, without a network: no second frame and no connection seen. / In tien seconden op het voorbeeldhuis, zonder netwerk: geen tweede vak en geen verbinding gezien.

## Code

Copy the code. In Expressive Home, open Add a widget, and paste it. / Kopieer de code. Open in Expressive Home Widget toevoegen, en plak hem.

```text
EW1.eyJmb3JtYXQiOiJleHByZXNzaXZlLWhvbWUtd2lkZ2V0IiwidmVyc2lvbiI6MSwiaWQiOiJnYXVnZSIsIm5hbWUiOnsiZW4iOiJHYXVnZSIsIm5sIjoiTWV0ZXIifSwiZGVzY3JpcHRpb24iOnsiZW4iOiJPbmUgdmFsdWUgb2YgYSBkZXZpY2Ugb24gYSBkaWFsIiwibmwiOiJFw6luIHdhYXJkZSB2YW4gZWVuIGFwcGFyYWF0IG9wIGVlbiB3aWp6ZXJwbGFhdCJ9LCJpY29uIjoic3BlZWQiLCJ3aWRnZXRWZXJzaW9uIjoiMS4wLjAiLCJzaXplcyI6WyJzaW5nbGUiLCJ3aWRlIl0sInNldHRpbmdzIjpbeyJpZCI6ImRldmljZSIsInR5cGUiOiJkZXZpY2UiLCJ0aXRsZSI6eyJlbiI6IkRldmljZSIsIm5sIjoiQXBwYXJhYXQifX0seyJpZCI6ImNhcGFiaWxpdHkiLCJ0eXBlIjoiY2FwYWJpbGl0eSIsInRpdGxlIjp7ImVuIjoiVmFsdWUiLCJubCI6IldhYXJkZSJ9LCJkZXZpY2UiOiJkZXZpY2UifSx7ImlkIjoibWluIiwidHlwZSI6Im51bWJlciIsInRpdGxlIjp7ImVuIjoiTG93ZXN0IiwibmwiOiJMYWFnc3RlIn0sImRlZmF1bHQiOjB9LHsiaWQiOiJtYXgiLCJ0eXBlIjoibnVtYmVyIiwidGl0bGUiOnsiZW4iOiJIaWdoZXN0IiwibmwiOiJIb29nc3RlIn0sImRlZmF1bHQiOjEwMH1dLCJodG1sIjoiPGRpdiBjbGFzcz1cImdhdWdlXCIgcm9sZT1cImltZ1wiPlxuICA8c3ZnIHZpZXdCb3g9XCIwIDAgMTUwIDg0XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI-PHBhdGggY2xhc3M9XCJ0cmFja1wiIGQ9XCJNMTEgNzYgQTY0IDY0IDAgMCAxIDEzOSA3NlwiLz48cGF0aCBjbGFzcz1cImZpbGxcIiBkPVwiTTExIDc2IEE2NCA2NCAwIDAgMSAxMzkgNzZcIi8-PC9zdmc-XG4gIDxkaXYgY2xhc3M9XCJ2YWx1ZVwiPjxzcGFuIGNsYXNzPVwibnVtYmVyXCI-4oCTPC9zcGFuPjxzcGFuIGNsYXNzPVwidW5pdFwiPjwvc3Bhbj48L2Rpdj5cbiAgPGRpdiBjbGFzcz1cIm5hbWVcIj48L2Rpdj5cbjwvZGl2PiIsImNzcyI6ImJvZHkgeyBtYXJnaW46IDA7IH1cbi5nYXVnZSB7IGJveC1zaXppbmc6IGJvcmRlci1ib3g7IGhlaWdodDogMTAwdmg7IGRpc3BsYXk6IGdyaWQ7IGp1c3RpZnktaXRlbXM6IGNlbnRlcjsgYWxpZ24tY29udGVudDogY2VudGVyOyBwYWRkaW5nOiB2YXIoLS10aWxlLXBhZCwgMTRweCk7IGNvbG9yOiB2YXIoLS10aWxlLWZnKTsgZm9udC1mYW1pbHk6IHZhcigtLWZvbnQtZmFtaWx5KTsgfVxuc3ZnIHsgd2lkdGg6IG1pbigxNTBweCwgMTAwJSk7IGhlaWdodDogYXV0bzsgZGlzcGxheTogYmxvY2s7IH1cbnBhdGggeyBmaWxsOiBub25lOyBzdHJva2Utd2lkdGg6IDE0OyBzdHJva2UtbGluZWNhcDogcm91bmQ7IH1cbi50cmFjayB7IHN0cm9rZTogdmFyKC0tYy1zdXJmYWNlLWNvbnRhaW5lci1sb3cpOyB9XG4uZmlsbCB7IHN0cm9rZTogdmFyKC0tYy1wcmltYXJ5KTsgdHJhbnNpdGlvbjogc3Ryb2tlLWRhc2hvZmZzZXQgdmFyKC0tbW90aW9uLXNwYXRpYWwsIDBzKTsgfVxuLnZhbHVlIHsgbWFyZ2luLXRvcDogLTM0cHg7IGZvbnQtc2l6ZTogMjhweDsgbGluZS1oZWlnaHQ6IDE7IGZvbnQtd2VpZ2h0OiB2YXIoLS13ZWlnaHQtc3Ryb25nLCA2MDApOyBmb250LXZhcmlhbnQtbnVtZXJpYzogdGFidWxhci1udW1zOyB9XG4udW5pdCB7IGZvbnQtc2l6ZTogMTRweDsgZm9udC13ZWlnaHQ6IHZhcigtLXdlaWdodC1tZWRpdW0sIDUwMCk7IG1hcmdpbi1sZWZ0OiAycHg7IH1cbi5uYW1lIHsgbWFyZ2luLXRvcDogNnB4OyBmb250LXNpemU6IHZhcigtLXR5cGUtYm9keS1zLXNpemUsIDEzcHgpOyBjb2xvcjogdmFyKC0tdGlsZS1zdGF0ZS1mZyk7IHRleHQtYWxpZ246IGNlbnRlcjsgfVxuQG1lZGlhIChwcmVmZXJzLXJlZHVjZWQtbW90aW9uOiByZWR1Y2UpIHsgLmZpbGwgeyB0cmFuc2l0aW9uOiBub25lOyB9IH0iLCJqcyI6ImZ1bmN0aW9uIG9uSG9tZXlSZWFkeShIb21leSkge1xuICBjb25zdCBzZXR0aW5ncyA9IEhvbWV5LmdldFNldHRpbmdzKCk7XG4gIGNvbnN0IGZpbGwgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcuZmlsbCcpO1xuICBjb25zdCBsZW5ndGggPSBmaWxsLmdldFRvdGFsTGVuZ3RoID8gZmlsbC5nZXRUb3RhbExlbmd0aCgpIDogMjAxO1xuICBmaWxsLnN0eWxlLnN0cm9rZURhc2hhcnJheSA9IFN0cmluZyhsZW5ndGgpO1xuICBjb25zdCBtaW4gPSBOdW1iZXIoc2V0dGluZ3MubWluKSB8fCAwO1xuICBjb25zdCBtYXggPSBOdW1iZXIoc2V0dGluZ3MubWF4KSA-IG1pbiA_IE51bWJlcihzZXR0aW5ncy5tYXgpIDogbWluICsgMTAwO1xuICBmdW5jdGlvbiBzaG93KCkge1xuICAgIGNvbnN0IGRldmljZSA9IEhvbWV5LmRldmljZXMuZ2V0KHNldHRpbmdzLmRldmljZSk7XG4gICAgY29uc3QgY2FwID0gZGV2aWNlICYmIGRldmljZS5jYXBhYmlsaXRpZXNbc2V0dGluZ3MuY2FwYWJpbGl0eV07XG4gICAgY29uc3QgdmFsdWUgPSBjYXAgJiYgdHlwZW9mIGNhcC52YWx1ZSA9PT0gJ251bWJlcicgPyBjYXAudmFsdWUgOiBudWxsO1xuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy5udW1iZXInKS50ZXh0Q29udGVudCA9IHZhbHVlID09PSBudWxsID8gJ-KAkycgOiB2YWx1ZS50b0xvY2FsZVN0cmluZyhIb21leS5sYW5ndWFnZSgpLCB7IG1heGltdW1GcmFjdGlvbkRpZ2l0czogMSB9KTtcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcudW5pdCcpLnRleHRDb250ZW50ID0gY2FwICYmIGNhcC51bml0cyA_IGNhcC51bml0cyA6ICcnO1xuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy5uYW1lJykudGV4dENvbnRlbnQgPSBkZXZpY2UgPyBkZXZpY2UubmFtZSA6IEhvbWV5Ll9fKCdjaG9vc2UnKTtcbiAgICBjb25zdCBzaGFyZSA9IHZhbHVlID09PSBudWxsID8gMCA6IE1hdGgubWluKDEsIE1hdGgubWF4KDAsICh2YWx1ZSAtIG1pbikgLyAobWF4IC0gbWluKSkpO1xuICAgIGZpbGwuc3R5bGUuc3Ryb2tlRGFzaG9mZnNldCA9IFN0cmluZyhsZW5ndGggKiAoMSAtIHNoYXJlKSk7XG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLmdhdWdlJykuc2V0QXR0cmlidXRlKCdhcmlhLWxhYmVsJywgZGV2aWNlID8gZGV2aWNlLm5hbWUgKyAnLCAnICsgKHZhbHVlID09PSBudWxsID8gSG9tZXkuX18oJ25vbmUnKSA6IHZhbHVlICsgKGNhcC51bml0cyA_ICcgJyArIGNhcC51bml0cyA6ICcnKSkgOiBIb21leS5fXygnY2hvb3NlJykpO1xuICB9XG4gIEhvbWV5Lm9uKCdkZXZpY2UnLCBzaG93KTtcbiAgc2hvdygpO1xuICBIb21leS5yZWFkeSgpO1xufSIsInRleHRzIjp7ImVuIjp7ImNob29zZSI6IkNob29zZSBhIGRldmljZSIsIm5vbmUiOiJubyB2YWx1ZSJ9LCJubCI6eyJjaG9vc2UiOiJLaWVzIGVlbiBhcHBhcmFhdCIsIm5vbmUiOiJnZWVuIHdhYXJkZSJ9fX0.1a62fqx
```

Or download [widget.json](widget.json) and choose it there as a file. / Of download [widget.json](widget.json) en kies het daar als bestand.

## HTML

```html
<div class="gauge" role="img">
  <svg viewBox="0 0 150 84" aria-hidden="true"><path class="track" d="M11 76 A64 64 0 0 1 139 76"/><path class="fill" d="M11 76 A64 64 0 0 1 139 76"/></svg>
  <div class="value"><span class="number">–</span><span class="unit"></span></div>
  <div class="name"></div>
</div>
```

## CSS

```css
body { margin: 0; }
.gauge { box-sizing: border-box; height: 100vh; display: grid; justify-items: center; align-content: center; padding: var(--tile-pad, 14px); color: var(--tile-fg); font-family: var(--font-family); }
svg { width: min(150px, 100%); height: auto; display: block; }
path { fill: none; stroke-width: 14; stroke-linecap: round; }
.track { stroke: var(--c-surface-container-low); }
.fill { stroke: var(--c-primary); transition: stroke-dashoffset var(--motion-spatial, 0s); }
.value { margin-top: -34px; font-size: 28px; line-height: 1; font-weight: var(--weight-strong, 600); font-variant-numeric: tabular-nums; }
.unit { font-size: 14px; font-weight: var(--weight-medium, 500); margin-left: 2px; }
.name { margin-top: 6px; font-size: var(--type-body-s-size, 13px); color: var(--tile-state-fg); text-align: center; }
@media (prefers-reduced-motion: reduce) { .fill { transition: none; } }
```

## JS

```js
function onHomeyReady(Homey) {
  const settings = Homey.getSettings();
  const fill = document.querySelector('.fill');
  const length = fill.getTotalLength ? fill.getTotalLength() : 201;
  fill.style.strokeDasharray = String(length);
  const min = Number(settings.min) || 0;
  const max = Number(settings.max) > min ? Number(settings.max) : min + 100;
  function show() {
    const device = Homey.devices.get(settings.device);
    const cap = device && device.capabilities[settings.capability];
    const value = cap && typeof cap.value === 'number' ? cap.value : null;
    document.querySelector('.number').textContent = value === null ? '–' : value.toLocaleString(Homey.language(), { maximumFractionDigits: 1 });
    document.querySelector('.unit').textContent = cap && cap.units ? cap.units : '';
    document.querySelector('.name').textContent = device ? device.name : Homey.__('choose');
    const share = value === null ? 0 : Math.min(1, Math.max(0, (value - min) / (max - min)));
    fill.style.strokeDashoffset = String(length * (1 - share));
    document.querySelector('.gauge').setAttribute('aria-label', device ? device.name + ', ' + (value === null ? Homey.__('none') : value + (cap.units ? ' ' + cap.units : '')) : Homey.__('choose'));
  }
  Homey.on('device', show);
  show();
  Homey.ready();
}
```
