# My list / Mijn lijst

**Made by / Gemaakt door** [DIMENTS](https://github.com/DIMENTS) · **Version / Versie** 1.0.0 · **Needs / Nodig** Expressive Home 1.9.0 or newer / of nieuwer · **Added / Toegevoegd** 2026-12-30 · 12 kB · [MIT](../LICENSE)

tile / tegel

> A list to tick off that is the same on every device. Een afvinklijstje dat op elk apparaat hetzelfde is.

> A list to tick off, the same on every device

> Een lijst om af te vinken, op elk apparaat gelijk

![My list / Mijn lijst, light](light.png)
![My list / Mijn lijst, dark](dark.png)
![My list / Mijn lijst, on a phone](phone.png)

## What this widget wants / Wat deze widget wil

- A store of its own on your Homey. 64 kB at most, the same on every device. / Een eigen opslag op je Homey. Hooguit 64 kB, op elk apparaat gelijk.
- Can be updated away from home too. A paired phone may write in it. That is allowed because it controls nothing. / Ook onderweg bij te werken. Een gekoppelde telefoon mag erin schrijven. Dat mag, omdat hij niets bedient.

**May not: / Mag niet:**

- It controls nothing: no devices, no flows. / Hij bedient niets: geen apparaten, geen flows.
- No other rooms or devices, no key, nothing outside its own tile. The dashboard blocks the internet; never share anything secret through a widget. / Geen andere kamers of apparaten, geen sleutel, niets buiten zijn eigen tegel. Het dashboard houdt internet tegen; deel nooit iets geheims via een widget.

## What the check found / Wat de controle vond

- The file is right (format 2) and was read by the dashboard’s own code. / Het bestand klopt (formaat 2) en is gelezen door de code van het dashboard.
- Code to read: 210 lines, nothing packed or hidden seen. / Code om te lezen: 210 regels, geen ingepakte of verborgen code gezien.
- No red flags seen: the code does not name fetch, WebSocket, a second frame, a connection or a password field. / Geen rode vlaggen gezien: de code noemt geen fetch, WebSocket, tweede vak, verbinding of wachtwoordveld.
- In ten seconds on the example house, without a network: no second frame and no connection seen. / In tien seconden op het voorbeeldhuis, zonder netwerk: geen tweede vak en geen verbinding gezien.

## Code

Copy the code. In Expressive Home, open Add a widget, and paste it. / Kopieer de code. Open in Expressive Home Widget toevoegen, en plak hem.

```text
EW2.q1ZKyy_KTSxRslJKrSgoSi0uzixL1c3Iz03VLc9MSU8tUdJRKkstKs7Mz1OyMtJRykwBqszJLAaJ5yXmpipZVSulAqWUfCsVYMI5IG5mVh5QIAsoUqujlJJanFyUWVACNgWqwRGsXqEkX6EkMzlbIT8tTUehJCNVoRhoqkJ-nkIq0NpKhZTUsszkVJiprqlQQxXycxUS0xRKUhXKMvOyU_N0FPILFFJzshUSCwoSixITSxTSU4EKs0GWZyaDbFVKzkhNzoY6EeK1MJi_lAz1DPQMgOIFqUW5mcUgwWIlq2il4pL8osR0kO1Qlm5ieWKlUiyQn1mVWgzySnJ-DkipkY4JULQovxzCMQZyChLzUoFuLikqTdVRSivNAbLTEnOKU4EuKk4tKcnMSweprYaEaElmSQ7InpLKglQQN7UC5EyIKCzAQqBqwCEB5ABNBwdtWmJpDij-gDyoaSDXIpkG56IY552aWqCQWaKQmQcz0ym1PLEIGMJAkdpaoA8ySnJBwja5iZl5djF5Cgo2GYYKJYlJmXkpqRW2MUq6hjFKdjb6GYYQyZTMMoXknMTiYqBUUmIRSC4zr6C0BC6Yl1oeo6QAchSQA_IikJebWJGTmpdekgEUMjIwAIoklpbkJ-fnFuSkloDUAdMFyKSk0pISYKKAGZWYkoIwCiIHdguECWQAHQNxVQFcT3FiJVBPUX4OSE9xSWJJaTFYTwFEYWkOkA0kwBw065JzUkEeQrdQISWzODEpJzUFYXNMno0-OLyAgZpcDIxhpaT8lEqFaqBHi9Iz86wUDKwVamPyMgx1FAp0FEpzUGUKgP4CJgyYKpBBQAVJ-RW6wAQHlkjKL0pJLdIFClkrZKRmpmeUWCkYGhiUZSBpLkss0tDVLcnMSdUFiukoGJoUVGhagxxbkJNYaaWQlpMK1A0idVMyi1KTQdnSSgGYkktz86wV0hMLrBTMCoAq8oE5MC0nv1wXqAcUK9YgNflFKBakpQNNTsvPK9FNS8zNzKmESSIJwRSA8gxcLzAgdXMSk1JzdHPAEkBXmoJdCQ4coKfzS0tyMvOAGvLy81JJMgGkTRcWNlgUg-R1FIwMwIrB5pajKIbwdItLivLz0nUUzAwMIM7SAyZqoMPQghEcXBag4AIpASZxoJLEnBwrhdI8YDa3xhl5IN3AqLNWyM3MAxW1JRngWAfxYG43ARuLSBMKhuBogZpSlJiSWVpspWBkAhZMTM5OL8ovzUuBeSNZt7i0KC0xOVUXWP6VAFMSUE8G0ODU4hJNtJhM1s3Pg6nWhHvEygroz-TUjPwcoHVAX-HUogsUykzMAxmbX5CYnFlSCfYY0BhoNiIlRCDRjRQokFAgN1ySS4uKQa4uyM_MK0ktQsoF6UWZKUBTQF7UBRamuUAtyalgNaASAHe6yE0Fmp-ro2AKThdYwz0VGOIpiUWViJDHHuJY1ZUUJeYVZ0LyJDQ4FfQMTYuRAtQKVu7oKIAjCsYFRRLUv9BqASlG9EwhMQsuy8BRkpkOckNOGiQpAxN8YlEJWI2-FqgCTlQA5n0FUC4HVxPFoNq5CFQ1J4MFMhKLFYqB7YSSDGAsgKrxlHwFLf2YPAdQACUqaABLdniMAUt2YG4DWgqxHdnB8PiARHwt2I3AohoohT3Pg8pT3WJYljfGm-WhaiE5HpRKNLGVYaC6AFqSQS23Ss0tKKnE4rqYPHCRDWpGALVV5iDKJ0h2BiZGSEkJVAkubzALDEi4o6Y4SCliaIQ9pWOkYXjBXF4E0peYV1kOihokWyEVbzVKnoLmJ0i-gMcMmIdUBSUmg9yki5ZaC4oygWoqNRFWWAHjXwNsjRW4ZZWaoqlQDGzzoBcU6CEMqvd1U4ApvygRksbBcVeSAcxD6RmIsictP7m0WLcsszgTmE50FKDpHk0U4RBUGU3k-gNWH4HkwUGgowBKNMC0m5OZgiILdrcOKLiBraASZxAPVKRBDNIFNkSAxZeVgq4xzsIGNfhR3YRZpdUi8gqw4Z0GbIzqFqWmlCanpujm5kPCBsIHeQdekiIXD_AsA2xsZIHaGvr6Cq7gZjPIHnAOTVTITq0ENq6BObZYIb8c2FAuBja4y_OhDWtQpgY2loFFKVJeBgrAG-K5QNG8EoU8UGscWB4UpyqUZ0Dl80HlAUhraopeTB6wCAM2ywOCXN08IxRsFdRBCdxKHViWAt2UmpicAXFSJshFhaXAOgjoARRnJealAKUgDXNgeqxUKE4FigALDoVcYKcE2PYuVgC2zhUgZSbMOl__4BCgZcAGkDVMKNzRM8TTzz3eNxgoYWagoAWSBUnH5KWV5iVD7M3zAHqrMig1MaVSA8wEBjGo1IcYAWueAw0AS-oBnRQMFdPQtEYoTAO2hIGKNICFKLAVBUwtCrZ2wGIwuRQUZnpAbxZVBkOlEGqQ9IM7QLZgYzTUS3PUIXLAAAOHMTCsslMLSoCJvxIcTMCItAIlAGAG0gHaAirSilJBqQvoo1pkQ_NSQU4HNUV8EwvADkY2Nhncv0oDRyGweQuKy0xQOye_CJIWIKU80PK8fEhyABqfWQIyAdgiB5kKMlxd3RomkpYIqoZBFgL7OEieA_ZPckCBAw6UaqgnQYWruqYeyA_OwNIdlLRggRwfrwE2vKZGQQPsBz1QEa9ga2sLLFTtFdTBRbK6ghXQbk1QOQSppmFRCjRXIxsejwowdwKFrCEC4IonJDM3FZgLNSBu1oRKAUMG5leQo4uB4ZQKqv6SMxLz0lMhoVKeCEzQKZAsVVQE7COnQHJSBjCgUvJTwaGlACzmKiFGZqYpgJwDdr06SC_QcHVNRFgBkxjMLZAAArkf6DEdpPQLcx7ITdBkhxTNQa6Owf5-oEQODNtSUPNKHUSp6yiol-Tn6yZlpqsjCQFdpwtsg-WXp6aAhJG5Ogrp-aBCSR1EAXlA49NyMpOBJZ06JABASkrzEssSM3NAlTZEu19-OVA4D6IzOSMfWDKoQ-ME4r7yjEpQ7BelJhbn58G9CHV1NEQ4FhTZ6mlAg4GWIKVTXRAAJm5IaIF5ELnE4sq8ZESkg1T4AJMKSsxDrC9KLcgBOSARFPjQFAbuB4MyM1i9NSKmFMGq9fKzNYH6SkqL8kCu14AIQj1gjWx4NbDayClFyX9AqyDqwTJIZoP5Cmpq4L4jMNuB-eAMAEkcwG4GJG1A0zzEdTrQjG6FpB6S6WEiIDbYBPAAA5JLYE5NBY41QA1NSQV1phG-roWHNHiQBV7q5-aDRlZA7TtEUQtsXiiAAw6SD8CFPigPpAKrpGJgwQQMq_zSHFDOKEuFZAdoGQ4uv4FJUSG3NDkDVliACxxghoaXHuDQhpcdOOLYEZQBiI1foC-LNSD1EHlxDHWjC7DJopeXX66BGvcg41EjW68YmF1SNXRBlRFMLXBQTUEDrgFU3Ebr6elBYgPsQM1YTYizQDy9zLzknFLgIBk4ijRxxJoC1LMBRfnAQapUPWAG1gDrzgWW8rCsoAlTW5wBd3otzoAF64eHLLTQKtaDjMgo2AGrX7ikAiyqwBQw32IUYdUokYmIOGBZrQOsiUoygA6t0DDQgQSwNrheVtBFCme42xWgUQTl1lLD9_BiBVyogTuOIEV5oHQPSvLAajY1ObG0OBVcMQLbWOXALJAMbM-WJGanQvMCsA8GzgTAkqwYtTIFOgypmIKHcQmw7wxJYyiBjJQWMRMhJOOClCGnMWgdogmpKOA1CtS70BQNMxZPrAOba-hZKS0zNScF3gwBtb7VUZM8qOSCKAAqRCngYDU9qDCDKNMDFme5GsgZD1HUqWuixitIFqmmt7MFt-fg-RPsU3AFhlRRQ9qz4FhISgVGI6i4ASZVUJyVAFOjArDdXQxp2oCbQcDiCdxQh7ahgJ1dtLwMdDe0zaqNlBL1SvKDweWyhrGZJlAGnHqBDe-U_Fw0SWjmN9JRsIDnfUQwIVpKCtjLd1iZDh4ZRpTioEENeEEObRpgpmxo-ILSGGYxiM8ioNnAUgaiB6UORa464PkeV2kEjg_Q-Aeo818OaTWCGkrFkJQA7rSBm0Wg7ioku8Aloa3MYmDBlwozDeQZlLCDphnU8ARrRy0YsGZ2ePMW2ooDZtJESB-kBNq4BrdrgekH1DVHyvNAzwBzPbCxmJMJ5IFqWXB2h7UQgZ1tYD1ZlIpo6UAswNbkRst7oHkOSJyA4gItF4KdZgsNbGxtFJAMWgZCth_cEIQ0GUAqkVoM0GaZAsyhiKQBEdDElUChNRbMFCLSIzDc8_OA9TK4AZ2XDx76BicmaEsS0kAAezU3NTGvPAPY8rMGeQ_U-QSrTslM0UGODVCDG9IbKoH0Scqhjk3F1wYoLUhJhCRWHUhowDIWup-BDgZ2RYEdFXiHFxKEYF9AChVg-gb1WvPALR9wNwkpeSASF6QnAO5Uw3oIegohoHAAN6hASUZHIQ1YecE7d5AsAPcRKJJhMQSLf3AegNoBbEIiVxSQ7AFrrKsjpOENTuTqA14Iw9OGJpHBB7MTe_hhdbQi3NHo6RWqErMsQaooUdo62Eongi0bcFcPvZaDtJcxm2F6aZk5wEE1DWh426HlQHA7G3erDiUj4ysqcXu9lphcBUqK0CEgUI6AFUY5qWklkKFXaG80VQE86ATs0qWCCzhwggOn4_wCWO0EquUzDIG9cLBS1LwLy6k6CkAHgMd8ckEFHrQyBSVbpBIJR82TlFiSnKEBChlw2wwesBrVwOjMBVYGVuDQA9VBKLWQBiKo0dtsoOAAN9mQi3BQb7sYmpFgs8ap0HCAFBjZwCnOYqRQwdZEA87Z-qdh60ACx75tEYM5yUAXlqS65qSCeBrqOZlobSTIuB8eDSB5ND3AWQ88OsBjiHAdQLV6oKoP1KIAj7cCBdSR5IDtOuDIX16JD3BIKRU4kaAB7bwDO-mQ1jmi8gEphw3ZIvo8QOfpASfPgZ02DaACHZzOAo3xqsP1AUNJD1hWJAJrDT1Iawox4gKSg5oINh69sZpfjhzXiJEccNJHjQxopwsz8wLHxUuALbIiUFItTtXAklFB8QjvfhUDvQOsc1KA47uw_hfEPNAYMppfgGkTJAJJsnCTwV0OoPGuwCFNDUh4JpZAuj_I7RhFFLuiE0vAQx0YgihhByo2wekQrAzYtE0tKnFKBdqVqoFIpDoKWE0GdbmQChvoKAVyGwBX20IBi6tQRy5hKRGWaMBpNi-VeP2QJIM26AfiwUpARMsZ3AMBl99ADfBZIlsFSDcZ1EogqqBGHTJDKUpApUEBcDgZpTBAlImojoSNBOuBl06AAho-VqkOFoLmT-Sukx7yrCnS4KY6omOFohxoh2MJsD8BLN5TNdRBM6mQmWpgzkXTi6IZmOFxD6Sqg2WRlcPCFJcGqDymDVgKFmCDIxvoOqAMVitw6wCrgA9yJ4KyaS50pBk0XFQCq66AQmlFwAIdXJi7gua8QKoygJpTEB05a7A28EQErEYAFjWg-YVyYJcP0aIErSUBjk4WYwQ8pjuB6SgFOCQAKjNTQTLQYQ1Qhgbz9eBDumBHgRtdihCZzGJnsD3gPjq4k20NSdcga8ElAjwtgWtJeAGH4iSkFA8a1kPNFpD4wK4E3HqADsPCMgEkcovAkxyoZS9iLBkYDeAwTwKXM5CqMrMIWHjA5misIG15cPACQxI0YQQc0gM1fysh7XTwQDu4h4Q6e4AyNQxyBKylC3FWfh6wXAAFBCiwq8HFKmiiA9TeBLdua5HLVNjUBfLwIqxHAUkM4NoeaAEw-nPAPkY0U5KgUQZyGCTGYGPSGIMRMAnIoAzycAxq6wyhFlxoQ0bONRGjMNCBNYymZTa4jQScZS8OBw5awAYpNVE7YNDWK5bGLoSCj6vpAcM6Dzr2hhLXIHWgKUFQXi-Grfeqhi3_Ql6pl1oO5PsBe60gq4ECwCQGWpkHJHUga56AvCBwBYjotWSC6gCgPHg-BqQdeZpIoRK8YhCSEoGSzmAGdHQAmBCyIYvOdEADM-BmG2yqDdaDgi86hMwxgIxIzANl9KRUeCoCLeCDDIABpSPzS4sg3gf1HcFlArTrCB3YswZbBO1EQefUwLONQHtgnTB4oQJ2OzhhgdbYwTuroHGLrNJiRKoDJQqwp5Rga_uAqlMhE3qg0gskBPYDbJoFZhy0hwia4AQ5FT7FlAqLE1BaAioOhw2XgJ0LLiOB069AtUUQJ4PsBc-bgA0GqoV5Hlj4ZYMWkVQqJKaDlo9lgmayILO4oOWCoIV-SEkBsUoTnhoyU0vLQWGdnpoDTxEh-all-UCRPKR04ZiWngpafFkCDJ7U9IzEHLAsLFW4FoHa54mgAaB0hbxMUFDnFyCnDO_MVNDYS2IR0OWg2AUxU8BFN2jGMzMLGFJAtxeDanJgRAOLoDJgtzslFThOiJlE_ErBVoCWg-YAVeShJBCvVGjySE9MgygDFkypoAm-POA8ONA-a5BV5ZlZVZmgYWFQWMNcA1SUnZ8LrFeKQLZXoacPF5BrwAEFjqBUkEKgS0GDBSmgSRJgmxTMSkEkEpdU6PpVoIayfMw04gIMC_gS1tzEdJDTIBrALoeZCPYiLKUkIgVfIrAUBRoNdDDUp6lFyCkFOMKpkFMKijKQtLVCQVF-UipolAWotiofHFfAkClWqq2tBQA.5uzhu0
```

Or download [widget.json](widget.json) and choose it there as a file. / Of download [widget.json](widget.json) en kies het daar als bestand.

## HTML

```html
<main>
  <h1 tabindex="-1"></h1>
  <div class="bar"><input class="new" type="text" maxlength="200" autocomplete="off"><button class="add" type="button"></button></div>
  <p class="say" role="status"></p>
  <ul></ul>
  <button class="clear" type="button" disabled></button>
</main>
```

## CSS

```css
body { margin: 0; }
h1, p, ul { margin: 0; padding: 0; }
main { box-sizing: border-box; height: 100vh; padding: var(--tile-pad, 14px); display: flex; flex-direction: column; gap: 6px; overflow-y: auto; color: var(--tile-fg); font-family: var(--font-family); font-size: var(--type-label-l-size, 15px); }
h1 { outline: none; font-size: var(--type-label-l-size, 15px); line-height: var(--type-label-l-line, 20px); font-weight: var(--weight-strong, 600); }
.bar { display: flex; gap: 8px; }
.new { all: unset; box-sizing: border-box; flex: 1; min-width: 0; min-height: 48px; padding: 0 16px; border-radius: 24px; background: var(--c-surface-container-highest); color: var(--c-on-surface); }
.new::placeholder { color: var(--c-on-surface-variant); opacity: 1; }
button { all: unset; box-sizing: border-box; flex: none; min-width: 48px; min-height: 48px; padding: 0 16px; border-radius: 24px; cursor: pointer; display: grid; place-items: center;
  font-weight: var(--weight-medium, 500); background: var(--c-secondary-container); color: var(--c-on-secondary-container); transition: opacity .15s; }
button:disabled, .new:disabled { cursor: default; opacity: .5; }
.clear { align-self: flex-start; }
/* on a low tile it is there once it has something to do */
@media (max-height: 200px) { .clear:disabled { display: none; } }
.say { font-size: var(--type-body-s-size, 13px); line-height: var(--type-body-s-line, 16px); color: var(--tile-state-fg); }
.say:empty { display: none; }
ul { list-style: none; flex: 1 0 auto; }
label { display: flex; align-items: center; gap: 12px; min-height: 48px; cursor: pointer; overflow-wrap: anywhere; }
label input { flex: none; width: 24px; height: 24px; margin: 0; accent-color: var(--c-primary); }
label:has(input:checked) span { color: var(--tile-state-fg); text-decoration: line-through; }
.new:focus-visible, button:focus-visible, label:has(:focus-visible) { outline: var(--focus-width, 3px) solid var(--focus-color, currentColor); outline-offset: -3px; border-radius: 24px; }
label input:focus-visible { outline: none; }
@media (prefers-reduced-motion: reduce) { button { transition: none; } }
```

## JS

```js
// Every line has a key of its own, so two devices that add something at the same moment never lose what the other added.
const PREFIX = 'item:';
// each line is a question of its own, and a widget may send 200 messages per second
const MOST = 100;
const WAITING_MS = 60 * 1000;

function onHomeyReady(Homey) {
  const settings = Homey.getSettings();
  const find = (selector) => document.querySelector(selector);
  const list = find('ul');
  // what is kept, by its key: { text, done, revision }
  const lines = new Map();

  // what came of the last thing, or that there is nothing on it
  let news = '';
  let fading = null;
  const tell = () => { find('.say').textContent = Homey.__(news || (lines.size === 0 ? 'empty' : '')); };
  function say(key) {
    news = key;
    clearTimeout(fading);
    // nothing tells when a change that waited has arrived, so this does not stay
    if (key === 'waiting') fading = setTimeout(() => say(''), WAITING_MS);
    tell();
  }
  const REASONS = { full: 'full', 'too-big': 'full', 'not-allowed': 'not-allowed', gone: 'gone', conflict: 'changed', unavailable: 'notNow', none: 'choose' };
  const why = (reason) => say(REASONS[reason] || 'failed');

  // ----- reading -----

  async function readLine(key) {
    const reply = await Homey.store.get(key);
    if (!reply.ok) return why(reply.reason);
    const { value, revision } = reply.value;
    if (value && typeof value.text === 'string') lines.set(key, { text: value.text, done: value.done === true, revision });
    else lines.delete(key);
  }

  // everything at most once per second: a store that others are busy in would have this widget send too much
  let last = 0;
  let turn = null;

  async function readAll() {
    const reply = await Homey.store.keys(PREFIX);
    if (!reply.ok) return why(reply.reason);
    last = Date.now();
    const keys = reply.value.slice(-MOST);
    for (const key of [...lines.keys()]) if (!keys.includes(key)) lines.delete(key);
    await Promise.all(keys.map(readLine));
    show();
  }

  async function read(keys) {
    if (keys.length > 20) {
      turn = turn || setTimeout(() => { turn = null; readAll(); }, Math.max(0, last + 1000 - Date.now()));
      return;
    }
    await Promise.all(keys.map(readLine));
    show();
  }

  // ----- changing: shown at once, because the answer can take seconds; that says what came of it -----

  function told(reply) {
    if (!reply.ok) why(reply.reason); else if (reply.value.waiting) say('waiting');
    return reply.ok;
  }

  async function add() {
    const field = find('.new');
    const typed = field.value;
    const text = typed.trim();
    if (text === '') return;
    if (lines.size >= MOST) return say('full');
    // a key that begins with the time puts the lines in order by itself
    const key = PREFIX + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    field.value = '';
    lines.set(key, { text, done: false, revision: 0 });
    say('');
    show();
    if (told(await Homey.store.set(key, { text, done: false }))) await readLine(key);
    else {
      lines.delete(key);
      // back to where it was typed, but not over what was typed there since
      if (field.value === '') field.value = typed;
    }
    show();
  }

  // the last change of a line that is on its way: the answer to an earlier one says nothing any more
  const changes = new Map();

  async function tick(key, done) {
    const line = lines.get(key);
    if (!line) return;
    const change = { text: line.text, done };
    changes.set(key, change);
    lines.set(key, { ...line, done });
    say('');
    show();
    // only when nobody else changed this line meanwhile; if somebody did, the answer has what it is now
    let reply = await Homey.store.update(key, line.revision, change);
    // still the same text: only the tick is another, or an earlier change of this device arrived. Then once more, from what is there now
    if (changes.get(key) === change && reply.reason === 'conflict' && reply.value && reply.value.text === line.text) reply = await Homey.store.update(key, reply.revision, change);
    if (changes.get(key) !== change) return;
    changes.delete(key);
    told(reply);
    await readLine(key);
    show();
  }

  async function clear() {
    const done = [...lines.keys()].filter((key) => lines.get(key).done);
    for (const key of done) {
      lines.delete(key);
      changes.delete(key);
    }
    say('');
    show();
    // the button has nothing left to do, so the focus goes on from the top
    find('h1').focus();
    // one change, however many lines it is
    if (!told(await Homey.store.batch(done.map((key) => ({ remove: key }))))) await read(done);
  }

  // ----- showing: a line that stays is the same one, so that it keeps the focus -----

  function rowOf(key) {
    const row = document.createElement('li');
    const label = document.createElement('label');
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.addEventListener('change', () => tick(key, box.checked));
    label.append(box, document.createElement('span'));
    row.dataset.key = key;
    row.append(label);
    return row;
  }

  function show() {
    const keys = [...lines.keys()].sort().reverse();
    for (const row of [...list.children]) if (!lines.has(row.dataset.key)) row.remove();
    keys.forEach((key, at) => {
      if (!list.children[at] || list.children[at].dataset.key !== key) list.insertBefore(rowOf(key), list.children[at] || null);
      const { text, done } = lines.get(key);
      list.children[at].querySelector('input').checked = done;
      list.children[at].querySelector('span').textContent = text;
    });
    find('.clear').disabled = !keys.some((key) => lines.get(key).done);
    tell();
  }

  // ----- the page -----

  find('h1').textContent = settings.title || Homey.__('title');
  find('.new').placeholder = Homey.__('new');
  find('.new').setAttribute('aria-label', Homey.__('new'));
  find('.add').textContent = Homey.__('add');
  find('.clear').textContent = Homey.__('clear');
  find('.add').addEventListener('click', add);
  find('.clear').addEventListener('click', clear);
  // a form is not sent from this frame, so Enter is heard by itself; not the one that ends a word somebody composes
  find('.new').addEventListener('keydown', (event) => { if (event.key === 'Enter' && !event.isComposing) add(); });

  if (!settings.store) {
    find('.new').disabled = true;
    find('.add').disabled = true;
    say('choose');
    Homey.ready();
    return;
  }
  // from before the first question: when that comes too early, the news says that there is something to read now
  Homey.on('store', ({ keys, by, reason }) => {
    // what this widget changed itself it knows already
    if (by === 'here' && !reason) return;
    if (reason) why(reason); else say('');
    if (reason !== 'gone') return read(keys.filter((key) => key.startsWith(PREFIX)));
    lines.clear();
    show();
  });
  readAll().then(() => Homey.ready());
}
```
