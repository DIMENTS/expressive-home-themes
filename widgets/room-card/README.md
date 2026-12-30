# Room card / Kamerkaart

**Made by / Gemaakt door** [DIMENTS](https://github.com/DIMENTS) · **Version / Versie** 1.0.0 · **Needs / Nodig** Expressive Home 1.9.0 or newer / of nieuwer · **Added / Toegevoegd** 2026-12-30 · 14 kB · [MIT](../LICENSE)

tile / tegel

> One room: its values, the last day, the weather and a photo. Eén kamer: de waarden, de laatste dag, het weer en een foto.

> One room: what is measured there, its last day, the weather outside and a photo

> Eén kamer: wat er gemeten wordt, de laatste dag, het weer buiten en een foto

![Room card / Kamerkaart, light](light.png)
![Room card / Kamerkaart, dark](dark.png)
![Room card / Kamerkaart, on a phone](phone.png)

## What this widget wants / Wat deze widget wil

- One room you choose. Its name and everything in it, and what comes later. Reading only. / Eén kamer die jij kiest. De naam en alles wat erin staat, ook wat er later bij komt. Alleen lezen.
- Knows the names of your rooms. All rooms, and which is inside which. / Kent de namen van je kamers. Alle kamers, en welke in welke ligt.
- The history of those devices. As a chart does: up to 31 days back. / De geschiedenis van die apparaten. Zoals een grafiek: tot 31 dagen terug.
- The weather. Reading only, as the Weather widget does. / Het weer. Alleen lezen, zoals de widget Weer.
- A photo from Files you choose. It gets only that one file. / Een foto uit Bestanden die je kiest. Hij krijgt alleen dat ene bestand.

**May not: / Mag niet:**

- It controls nothing: no devices, no flows. / Hij bedient niets: geen apparaten, geen flows.
- No other rooms or devices, no key, nothing outside its own tile. The dashboard blocks the internet; never share anything secret through a widget. / Geen andere kamers of apparaten, geen sleutel, niets buiten zijn eigen tegel. Het dashboard houdt internet tegen; deel nooit iets geheims via een widget.

## What the check found / Wat de controle vond

- The file is right (format 2) and was read by the dashboard’s own code. / Het bestand klopt (formaat 2) en is gelezen door de code van het dashboard.
- Code to read: 210 lines, nothing packed or hidden seen. / Code om te lezen: 210 regels, geen ingepakte of verborgen code gezien.
- No red flags seen: the code does not name fetch, WebSocket, a second frame, a connection or a password field. / Geen rode vlaggen gezien: de code noemt geen fetch, WebSocket, tweede vak, verbinding of wachtwoordveld.
- In ten seconds on the example house, without a network: no second frame and no connection seen. / In tien seconden op het voorbeeldhuis, zonder netwerk: geen tweede vak en geen verbinding gezien.
- Good to know: updates by itself with a timer (setInterval). / Om te weten: werkt vanzelf bij met een klok (setInterval).

## Code

Copy the code. In Expressive Home, open Add a widget, and paste it. / Kopieer de code. Open in Expressive Home Widget toevoegen, en plak hem.

```text
EW2.q1ZKyy_KTSxRslJKrSgoSi0uzixL1c3Iz03VLc9MSU8tUdJRKkstKs7Mz1OyMtJRykwBqizKz8_VTU4sSgFK5iXmpipZVSulAuWVgoASCjCJHKCAN1C2KDsxsahEqVZHKSW1OLkos6AEbBhUi39eqgLIPCuF8ozEEoXMYoXc1MTi0qLUFIWSjNSiVB2FzJJihZzE4hKFlMRKHZCgQnlqIkhOIb-0pDgzJVUhMS9FIVGhICO_JB9msevhlXkK2SDbgQYDzQWqTk_NTS1JzVMozy9KKdFRAOrLSUwsKS5JBRqcrqOQkVoCNBioLqk0E6QMhIA4DWQo0O2ZySBHK-WmppZk5qXHg5wMtAsSRmGwAFIy1DPQMwCKF6QW5WYWgwSLlayigR4vy0xOLQZKVOXngemMzOKS_KJKkBEQzwBZicXFqSXFSrE6SsWZVUBVwCBKzs8BGWCoYwIULcovh3CMgZyCxLxUoEdLikpTdZTSSnOA7LTEnOJUoFOBpoDcCFJbjYgwoAUllQXAuAK7AcTLLMlBjTqUWFOqrdWBaoeFLFQ_2J0YBgQgB78bNNTSMkEqlDJzE9NTlWqBzs4oyQXJ2wBTRGZyTqpCMjBmi21jlECJJkYJGBMlibrFGYkFqUCx4tzEnJwYJbuYPAUFm8zcdLhisHuAqhNzSoA8ICMjMyUlNQ-iMCWzDK4wIzURaKqdTYYhXAiUXkFC-hmGdjYFcOHEJGBiAosXADHQDIhhCAVliTmlqVAFGPaAJYuBDinKzwG5PL0ov7QArBhuUlpmOjBRI1wGiX-o74DyxWXpCmWZqeVO-RVAaQMFAwVDAwMFEwOgoaBsmVpUlupYXJCaXBKUCMw_II8AYxEUBkWZiboQ_wMFQckBZG8BME3B7crJBKtMAYeVPtBRQLtg1gKdlZwIzpFAcSQO2M36EEcDOTb60AizA8ZwcjEwaSnpaymEAPMiOLIUkoEFRrFCWhEw-4MyKCSbWymAY1BHoRyUSTXywTm9XFNHITczRSG_SKEEKKmnoKUfk5eUn1KpUK2Qm1iUnplnpWBgrVAbk5dhqKNQoKMADTh02WiIn2OBEimZxQU5iZVWCqAgUVDMzC3ILypJzCsBq9MDpSygIl1dUDBYAUunnGSNssQiDV1dUHLWBVmtW6wLynE6CobGBRWaCloKmPIgzUB5PWNTTU1rhaT8CpAOYCazArKLUlKLgOoqrIFlSGZ6BtDfwKgry7BWKEhMSQGrgZoHzAy6QDGgOSZAe6wV8oEla1pOfrkVNAFbA8MxJ78IRX1aOlBhWn5eiW5aYm5mTiVMEklI0xoUW_BQSC_KTLEGk7olqblAsZJUXaC5pbl5xVYKiaUl-cDwz8tNrNAwADokrUgTLIauIbEIWApbKUDzmgIoIylAs4ACLL0roFBgCWiyVkCjY5TATkS1AlScQR2ExVXWoLSim55YAArNAmDYJuZkpufpAovmXKCu5NS8ktQiSARDXFgNMR3kbitIVWANTTG6RdBIMQIZA0yLJRlWCiYWBUjxBeHlJ2UB85duWiZQJBkUN9awyC1KTMksLYYFPTjJ6-aC4tEIHI8gV4BDCMURIBFrkK90oXZCEq4eqAQCqgRHICjZWSEnt5zEpNQc3RxYejQFmw9KfLowt2JRDEmcRgZgxWBzy1EUQ3i6xSVF-XnAms7MwADqaHCph5yD0nJSgQEBInXLi0BhDyIR4YSUeUB2FgNdiMguIBFNrKkau1cxcx5Wn4KNxZYziktAqQicPxB-KQbWi0APlWcAE4oukJMMtBNYfqKEPKYDS1IrSnQRwqk5OZkFxZnF1qjm5OVDQgNkFDjNo8Y3WAie6HJS0-BpDrv_wdUn1PvQuEPxvqGeEfGxCVZXBqoMgHReKbD-zky2ApawSaU5iUUgAYKeKcbiG6AmtKQBzpCQ3AINLt0KK2gJAiz183NykoD2QRM8qDwG25BUWlKSD4oXYIlvpVCaB2w_4C5EQRbB9CLlHkgeBQmg5lp4IQusMc1AAmh51sgEJJhcWlQMSj8F-ZmQkgOtuASyk1PRShdQkYUvl-aipl3cUZWbCnRKro6CKTiqkhKTs0ENhLwUmLJk3eJUYPMyJbGoElhS55UkApNBEXqaT9bNz8OhrqQoMa84E1RvWyGZrgvWrqBnaFqMFAnR4AYDuKWfmgJvMYCqUWzuKigCNt2KKrG6BSEHN9wqLT-5tFi3LLM4MykHnNVKSyDVLqzSAkmDI1RHAVzXFufnZKagyIIt0gFFWBEwGpxBPFChAjFINz8tDZh4rBR0TUGxCi54oVUNatkLEYTVGsWpOWnA1khJUWpJcgZqIjKwxl9zQmop7DUmKC-YQN0Bar8hFaRJOfnJ2fDaBtgeUEVpHahiOALkFZAPQTVDJiiXQDIAKJdnp2KLEIgMLHcYg5wBFQIZkwxyGzgyUYSz8kEtKKh4GbC2yy_STU1LAzLAFuoWA0t4YGbShWgBuwrRKMRZaVG3JAe27bB1A2LBxQcoNkFJH5g0EK0Aopsu1jibIJA2JXZ7rTKLNSCtDB0FaFkJZECTGLA5i6oN2LgFaYLJo0uD2sJgeXihi9J8xeIOqIGU-x5nw80af8sMi5tgvqhG1YlmLyxrwuxHy0X6WFujWLMaTgcgZX8sFS9ubbCWD7QhA6wmwKodQEV1ooIG0AXwxGsBqpvB2RIpI6BHGrpmWKVlBNEMqkpwuKQ4uxJrIsCpARzAVnn5JRqwPpCmQh1yQFDBLKTGLKTrAAwgYHyZgE3D7lUjE7BXQWMxKMFnZGgJCT9UJ5RAMxfufACyCtjJzEssKgI1ykD9yhyQkcVgO5DHgYCVcX65QmpicoZCPlgA1Kck5ESk4hdYIMNjCdZfhPc-wG0KjFQOSd_g4QVYtlKADUugZTNsHSNsmQFXwldQgLc2UZK4AUwW1gFC6iDDagUz5F4OhAfRk5JfgiOl6EEDuRrSDUhKBDaEYXVWLTyEIGkGW4xqYisU8AUXPp9jL1rxFJ21pEU8NHviKA8USEvplpYYqQhrQIBGbUAFH3xQCcLVx90Dhkc1RocNOeJwpRISeppoIYjU-sYRgsZIBRw8IUL1WKD0sSE8PB3qHGBnBtSC14T5B29HmVDvCUMptJOMbAEswJBsMDGA5hGkYAA2ltOAI7y6wDHp0uTUFN3cfEhTG8IHJR94_wa5JQ4vxoBDZlngETN9Bdhot45Cfl5OpQIwtHLy87MVEoEOzixRSCzOBg6iAdvsefkK4EELkAJQfQ_sVwGDvrIkA9g204vJAwoBh8ODPfzD_RRsFaLVoSPm8aCEllqUWAJkq-sowIUzSoEZJ7OkElksOd8ImQss4jPzEvOSUfQV5JenFqnHWsMsDHAN8vR3AdqoDhqONzLxyAd2qtTh0h6ewSH-QZHxju6uQDWGBsCBATMQASw6DOCKwl0dQzxcg6CKzGBqkBUCm5ylecngejY_zwM4sFgZBMw0lRpgJjSpQQyDDXQDTQJL6gHH4oOhYhqQUTGIwrRMYLq1VdAApShNBVs7hRRgVyMX2H7SKyxNLaoMTs0BN4U11PXUFbQVwKqQdIPzsi3YEA11EEcdWbY4sRJkdHYqsKkHmloAuaa6FmyLP3hASQ9oT1FmarEGWFZTD5JsNDRAgw7A1iHINojOWLAmkDBQDbhDqqFeDXMQkFKvVYcoBLY5If6NjwfZqwlxDjB55aUCO-WgYqS0WKEqtSgf4crEXGCbvwTkUHCi1wF2wjNLwPZp-AIrUWDBUgyR0VSwUQDOYZgq2AM71NBhAE29knyffGDXIDUY6JO8dEhU6OUk5qWXAgf2NYDuAZU6FZm5pbluRYnguHPJTAdO3ACLWAVgWGgraIDsA5qprgDyEJhjpaAODkiQI3OAky9gXwITl7o1TARWv9sq5AEnOODCsO6lrQKo8wrzO6hBAMnQwIQD4oBiyhrMglW--WmQRgI0CECFWXkGcI4H6JjyxGJQ9gPOOgHzH8yi5Iz8YqC0LSSrRRvEIkU7cDIKFNN5qeUKvokFGjCPAB2iCwLw2axMiGNAmR4iA1EHNQQyLwSKFnBcwFOxC1jCM6VYQx2kU11TLxdoiUZmCpIyqGaQcpAEkgtA_gQmhEqFbFC6B_Ig4QJyR1pmEdxeoADQjRlAn2eWgMc6YNkOUr_65ZdrQLMbPBXl5ADdCrVYQ1MvDVitgXyvARFCTvQQM6ASwOqwIDEpMwdYMqYWQ_0CFIKkv2qogVZQWi8TOLIKlAUmHGjKVgAWtcBCLQ8SDyhBAZpCAGdMoDEQPSBRIAtoioKtra0CkFJTUwDVA8BwAIlDwgIkpQ4cFksClnCaQI9k5gD7UhqgOQqwAeCJBKASYD85FWh8agrEIbWQIIYHFLg6xhJO-XmowQQ1HSmUYOECmqKBOAbc7FIHORZLmOnl5wFHPvBKInkMlC009XJS89JLMqyR3ZUGHPbJADoNlrGA5mlA2XrApADSC8ppCjU1Ci7ABoteHthrugpIamyQi3BNFNOhDUdbsPeBRhmA8rs6MJ9D-YZAPrzcgvpXEygNLEGh3GJ1UEmSB9ZRi2o4qNwDFcJgHwDdDXNSNtCNecgGwyRAE7aa4EIGag4oYwCjtTyzJAPUiALnyPT8VFC-B84el2cAp-5QEhta6Q2NYAWoN4ETyPnAWhvqZ6CDIC4DlXCHtiuogy3WgWmBTlRbwRWBvQwVBfsZaBSkiIYUx-ARGrhXkOp1YFELE4WU4LUQP-ooAPuRVpBQAjoGVI0Dy1kQF-qIWkQyjNYBVzKI6gaaI6PBqdEPXB-BhJ0hIw2xyNkaqAA4CKEBrz-TgcMNJamuOakgnoY6aPhdHVwdYDcLlKex5qTiDMxcBG3m2yKXRyhpAhj1cFn8pQCkJNcEJWyIclhhrgCt1kGVD7CURXaqLbx9oQdOK_DcgZyKgQYDTQYnY5ARKGaCSwd1TVhl7pyRmZMCHNPU0NPT08BpdDRwvAmpXIGXgBAjwY7HcCcoHOxh6QfI0YOXczoKMC4otRSj5AdQkDuBG67Qqr8YrFoTSdoDUnFqwIVr4XVMIqzRC65EgCN4wOoQWN2BZ39BFXk-aNQXWLFmp6YWQITBw7sYkY7NBajJADyZDm9_QdSpoxUOwFmP1BREWoAUfQp24CIHmoysgEELC0tgE1sDohPqCWDdEA2MFrBVesnQiAIm_Mw0BQ1FiOl6xcBIx5nAIObogbqrwKjVA9XHMLGi1FzgXAk86UJNA7rBFdgWgRsIbI5A2mOIciYV7jxbbK6DpnikKgvJekiqB7sPZrECxDcQIzUR9iggbMGVrSEK1BEmwfTogSpWUKMNqgJTAbKToA7CVAScwnEtA9rkA0xvqcA5DWC-yslMzgaWYpB2UTWiKQY1AlpgWCOqCRCAhFAmcH6pqMQpFRjEqRoQG3QUUAMvOrEkFlQYgDIdwoBaGAPmOZRcBrIZ3JW0RlMG9J5jCbCSAHKBLXbk-RWgB6AtZqSkAsuR0DYbpHBGy12QNiR4yAu68gm58QjOfuCZLHhtlght42WC6jLwmAFkvAxY4SWlAkcDgMLpwOkihcQ0YBWA3t4DKfNPA6ZEYDYuAvZJUvOALTCw-cWghAkcXNMBtqHTM-CJBpQ0C8DRoe6rjtpEg2iDVCjAIWugaRCH1aImblBSRDRYwNEAjGWEmTDjgKUVIlogWbYC1FzWABY6uhD3gsbOwJUmaOzEEOx6uJQmpFtpjWoCqMMG8g_Y7hxw4WkE6uwYWwA1akDdpQuSAZmtAVYK4YLMMzZDMw6YZkHlE8jx2goVwL6SW2ZFaoqGEajfA-nvVCIJwjVDPeuDyDRQP4PMs0avtZ3yge2TxDxNPdAUjgbQWIwCGdZ7gQwtACd7gV2k4tTUPEhHBzheB00CoCQD6pUArQf1FEtSMQtl5HIftTAGGQgqZ6FdMFADEtTPgmdzyHIgcIMWNMisDspkuBSABgzVUes3aE8NWMNBhqOBVikCHQFVAy6_QJUd0FBFkEs0oUGGUhkAe8SQOhHaQ4LHAiLjoahPAXfgQf05cFcK1KFGtg8kjd4eBoqB2sJ2yGMeSCUqtLMEjhBb0MQNsHWH0K-jAGoQABtrIJPtwWaBBUBNCFAboBaeHsBuKoa4SQdiHiL5QNog0AADuxzhZR0kv-pAx22AjQZgX1dDA2wXtFQFGwm13RbiLCwlay1yaFVDlAHHtbCHGTQOwK1yqJGgVAJm6AGHuuyhTHAm00MtLZBLCujAA6zNCh2bgEmAO2eQUgOpXofYHQ0vr2JBFSekaMgEN7vAzgJGALy4gIuhtgZBBSIwDaIW7KDSHKwY0bwA9XCghSeSr1BKTNgoBzg-cYw6IWaWMJp2ipAQBHWkYBFvhc0V4A4FMD7AnQnwIhZocxDsFHVQmxzkHrgwiKODEhWw7gSiNrVCtHPh0QfMCRA2aJoR2q9TB410qoPcmJcPLTnA_R9gkQNsw6pjr9vA4yNoywZTEoszkvJBo21IlR28YErLLEHvIUCHmnWgg8zgRAlxM2g0F9FbwFIAwbTYAfulFuCeKrg4UrBCljAyAUkAR09B4mCrQMLAMW-QMKR8A_oTPFGM3KrWQPFyYnFlXjLCG8CASwH1ixB-ARUz2PsDWMs3WHZNLE8Etq8h3gUvKwZnRRSDkAsyWBRqwgbakCMfqe-C6QGIFfnAWgdSuoA6mxmwHgG6ZDFSow1WkoCsh1gKSi3qmkhhAC9mEOaAok4dtO6zBF0GXOuABj1AyVwDOPRWDLUIMSIIEtSDcjGKMoRJ0D40yBjk8hAx4Ii9vIIW0RgGAwPdEzQZD1SkAZLSQakYoANzKNEMniqBpwCIwyDrv8GxqA6WV8dSZsOyJ6SggilD1JYwh6M0-hFxj6qtuCgZNSFgbY-idrywNXfBc0nqSKPScNUQg8BZF8xCxDzUa0gDmkXgYX6wFtCcCaggLIYtL69WgvS0gdMozmAGsJkLXdUOHoIBrb2HDMYAmz8wQdCkS3VeLWyQBiwBHXQB7TyA7h6oLgHZBiw7gWI-oNY2MNdngKY2rBSqgaVnLWgSphpUXoKUQfwFVBkOKr9gw8zg9ABa1g8vAIEq_PKRB56BbS7ohDBYGahkBKoJQRqdTk7MAzXSklLBgQSqwYEqi0vz8kCGQWgdpWRgI7AoPg_qZTAPtN0A2NbNqYxPzskvTamMh3gFIqYAEcNQAzMBXRWYATYZKlAEbDKCjAPRiN0K8cVA54HdBXFmSQZopLQI5JFcoCiUC5RIy09PB6kD0qD9AKDNAUhR6Q0cWAPvsgDv1ECNy8TcAoXERMy4BIoDNUBkEJHpBNm0gRqXkN0dwOgsLS1CRGYJtthMBA2KK4B3qgCVAKtftMh0B7kyPbUY2IFMBeY0cFzmAbVUAQcUgZpSUGLVJRVVKRDllSrkZQJ7TUD35AA15SFFLbDsBsYGRtxmpOZAghBb5GYk5qQBU0p5fk52Cc64RVMEi1qECDxuU9NTsUduamoplujNzwNtlEGK3VxgOCnV1tYCAA.1ha7pun
```

Or download [widget.json](widget.json) and choose it there as a file. / Of download [widget.json](widget.json) en kies het daar als bestand.

## HTML

```html
<article class="card" data-shape="small">
  <img class="photo" alt="" hidden>
  <div class="head"><h1 class="name"></h1><p class="about"></p></div>
  <p class="value"></p>
  <div class="values" role="group"></div>
  <figure class="history">
    <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path class="line" d=""/></svg>
    <figcaption></figcaption>
  </figure>
</article>
```

## CSS

```css
/* The shape comes from the script: small, wide (one row), mid or tall. */
body { margin: 0; }
h1, p, figure { margin: 0; }
[hidden] { display: none !important; }
.card { --line: calc(var(--type-body-s-size, 13px) * var(--type-body-s-line, 1.35)); box-sizing: border-box; height: 100vh; padding: var(--tile-pad, 14px); overflow: hidden; color: var(--tile-fg); font-family: var(--font-family);
  display: grid; grid-template-columns: auto minmax(0, 1fr) auto; grid-template-areas: "photo head value" "values values values" "history history history";
  grid-template-rows: auto auto minmax(0, 1fr); row-gap: 10px; align-items: center; }
.photo { grid-area: photo; margin-right: 12px; width: 48px; height: 48px; object-fit: cover; border-radius: var(--shape-md, 12px); }
.head { grid-area: head; min-width: 0; }
.name { font-size: var(--type-label-l-size, 15px); line-height: var(--type-label-l-line, 20px); font-weight: var(--weight-strong, 600); }
.about { display: flex; flex-wrap: wrap; height: calc(var(--lines, 1) * var(--line)); overflow: hidden; font-size: var(--type-body-s-size, 13px); line-height: var(--line); color: var(--tile-state-fg); }
.about span { white-space: pre; }
.name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.value { grid-area: value; margin-left: 12px; font-size: var(--type-title-size, 20px); line-height: 1.2; font-weight: var(--weight-strong, 600); font-variant-numeric: tabular-nums; white-space: nowrap; }
.values { grid-area: values; display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; }
button { all: unset; box-sizing: border-box; flex: none; min-width: 48px; min-height: 48px; padding: 0 16px; border-radius: 24px; cursor: pointer; display: grid; place-items: center;
  font-size: var(--type-label-m-size, 13px); font-weight: var(--weight-medium, 500); background: var(--c-secondary-container); color: var(--c-on-secondary-container); transition: background-color .15s; }
button[aria-pressed="true"] { background: var(--c-primary); color: var(--c-on-primary); }
button:focus-visible { outline: var(--focus-width, 3px) solid var(--focus-color, currentColor); outline-offset: -5px; }
.history { grid-area: history; align-self: stretch; min-height: 0; display: grid; grid-template-rows: minmax(0, 1fr) auto; gap: 4px; }
svg { display: block; width: 100%; height: 100%; min-height: 0; }
.line { fill: none; stroke: var(--c-primary); stroke-width: 3px; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
figcaption { font-size: var(--type-body-s-size, 13px); line-height: var(--line); color: var(--tile-state-fg); }

[data-shape="small"] { align-content: center; grid-template-areas: "photo head value"; grid-template-rows: auto; }
[data-shape="small"] :is(.photo, .values, .history), [data-shape="mid"] .history, [data-shape="wide"] .values { display: none; }
[data-shape="mid"] { align-content: center; grid-template-areas: "photo head value" "values values values"; grid-template-rows: auto auto; }
[data-shape="wide"] { grid-template: "photo head history value" minmax(0, 1fr) / auto minmax(0, 1fr) minmax(0, 1fr) auto; }
[data-shape="wide"] .history { margin-left: 12px; }
[data-shape="wide"] .about { --lines: 2; }
@media (max-height: 80px) { figcaption { display: none; } }
@media (max-width: 420px) {
  [data-shape="wide"] .sky { display: none; }
  [data-shape="wide"] .photo:not([hidden]) ~ .history { display: none; }
  [data-shape="wide"] .photo:not([hidden]) ~ .head { grid-column: 2 / 4; }
}
@media (max-width: 240px) and (max-height: 219px) { [data-shape="tall"] .values { display: none; } }
/* narrow: the lights and the weather below each other */
@media (max-width: 240px) and (min-height: 100px) {
  .card { row-gap: 6px; grid-template: "head head" "value photo" "values values" "history history" minmax(0, 1fr) / minmax(0, 1fr) auto; }
  .value { margin-left: 0; }
  .photo { margin: 0; width: 36px; height: 36px; }
  .dot { display: none; }
  .lights { flex-basis: 100%; }
  .card:not([data-shape="tall"]) { grid-template: "head head" "value photo" / minmax(0, 1fr) auto; }
  [data-shape="mid"] .values { display: none; }
}
@media (max-width: 240px) and (min-height: 120px) { .about { --lines: 2; } }
@media (max-width: 240px) and (max-height: 99px) {
  .card { grid-template: "head" auto "value" auto / minmax(0, 1fr); row-gap: 0; }
  .about { display: none; }
  .value { margin-left: 0; font-size: var(--type-label-l-size, 15px); }
}
@media (min-width: 440px) and (min-height: 320px) {
  .photo { width: 88px; height: 88px; border-radius: var(--shape-lg, 16px); }
  .name { font-size: var(--type-title-size, 20px); line-height: var(--type-title-line, 26px); }
  .value { font-size: 40px; }
}
@media (prefers-reduced-motion: reduce) { button { transition: none; } }
```

## JS

```js
// One room, only to look at: it asks for no right to control anything.
const SHOWN = ['measure_temperature', 'measure_humidity', 'measure_co2', 'measure_luminance', 'measure_power'];
const PERIOD = 'last24Hours';
const HISTORY_AGE = 10 * 60 * 1000;
const WEATHER_AGE = 6 * 60 * 60 * 1000;

function onHomeyReady(Homey) {
  const settings = Homey.getSettings();
  const find = (name) => document.querySelector('.' + name);
  const card = find('card');
  const say = (key, words = {}) => Object.entries(words).reduce((text, [name, word]) => text.replace('{' + name + '}', word), Homey.__(key));
  // never minus zero
  const amount = (value, unit) => (Math.abs(value) < 0.05 ? 0 : value).toLocaleString(Homey.language(), { maximumFractionDigits: 1 }) + (unit ? ' ' + unit : '');

  let name = '';
  let weather = null;
  let visible = true;
  // the value on the card; the history of each value, and when it was asked for
  let chosen = SHOWN[0];
  const days = new Map();

  // ----- what is in the room -----

  const devices = () => Homey.getDeviceIds('room').map((id) => Homey.devices.get(id));

  // of every kind of value the first device that has it
  function valuesNow() {
    const all = devices().flatMap((device) => Object.values(device.capabilities).map((cap) => ({ device: device.id, cap })));
    return SHOWN.map((id) => all.find(({ cap }) => cap.id === id && typeof cap.value === 'number')).filter((one) => one !== undefined);
  }

  function aboutNow() {
    const on = devices().filter((device) => device.class === 'light' && device.capabilities.onoff && device.capabilities.onoff.value === true).length;
    const fresh = weather && (weather.at === null || Date.now() - weather.at < WEATHER_AGE);
    const lights = on === 0 ? '' : on === 1 ? Homey.__('light') : say('lights', { n: on });
    const word = fresh && weather.known ? Homey.__(weather.icon) : '';
    // one without room goes as a whole
    return Object.entries({
      lights, dot: lights && fresh ? ' · ' : '',
      outside: fresh ? say('outside', { t: amount(Math.round(weather.temperature), weather.unit) }) : '', sky: word && ', ' + word,
    }).filter(([, text]) => text).map(([className, textContent]) => Object.assign(document.createElement('span'), { className, textContent }));
  }

  function show() {
    const values = valuesNow();
    const now = values.find(({ cap }) => cap.id === chosen) || values[0];
    find('name').textContent = settings.room === null ? Homey.__('choose') : name;
    find('about').replaceChildren(...(settings.room === null ? [] : aboutNow()));
    find('value').textContent = now ? amount(now.cap.value, now.cap.units) : '';
    showButtons(values, now);
    showHistory(now);
  }

  // a button that stays is the same one: it keeps the focus
  function showButtons(values, now) {
    const group = find('values');
    const wanted = values.length > 1 ? values : [];
    for (const button of [...group.children]) if (!wanted.some(({ cap }) => cap.id === button.dataset.id)) button.remove();
    wanted.forEach(({ cap }, at) => {
      let button = [...group.children].find((one) => one.dataset.id === cap.id);
      if (!button) {
        button = document.createElement('button');
        button.type = 'button';
        button.dataset.id = cap.id;
        button.addEventListener('click', () => { chosen = cap.id; show(); });
        group.insertBefore(button, group.children[at] || null);
      }
      button.textContent = cap.title;
      button.setAttribute('aria-pressed', String(cap.id === now.cap.id));
    });
  }

  // ----- the last day -----

  // a point without a value is a gap: the line begins again after it
  function lineOf({ start, end, points }, low, high) {
    let pen = 'M';
    return points.map(({ at, value }) => {
      if (value === null) { pen = 'M'; return ''; }
      const x = ((at - start) / Math.max(1, end - start)) * 100;
      const y = high === low ? 20 : 38 - ((value - low) / (high - low)) * 36;
      const step = pen + x.toFixed(2) + ' ' + y.toFixed(2);
      pen = 'L';
      return step;
    }).filter(Boolean).join(' ');
  }

  // asked for only while seen, and not again within ten minutes
  function showHistory(now) {
    const seen = visible && (card.dataset.shape === 'wide' || card.dataset.shape === 'tall');
    find('history').hidden = !now;
    if (!now || !seen) return;
    const key = now.device + ' ' + now.cap.id;
    const day = days.get(key);
    if (!day || Date.now() - day.at > HISTORY_AGE) {
      const asked = { at: Date.now(), reply: day ? day.reply : null };
      days.set(key, asked);
      Homey.history.get(now.device, now.cap.id, PERIOD).then((reply) => { asked.reply = reply; show(); });
    }
    const { reply } = days.get(key);
    const known = reply && reply.ok ? reply.value.points.map(({ value }) => value).filter((value) => value !== null) : [];
    const [low, high] = [Math.min(...known), Math.max(...known)];
    find('line').setAttribute('d', known.length > 0 ? lineOf(reply.value, low, high) : '');
    document.querySelector('figcaption').textContent = !reply ? ''
      : known.length > 0 ? say('day', { low: amount(low, ''), high: amount(high, reply.value.unit) })
        : Homey.__(reply.ok || reply.reason === 'none' ? 'noHistory' : 'notNow');
  }

  // ----- what comes from the dashboard -----

  function fit() {
    const { width, height } = Homey.size();
    card.dataset.shape = height >= 180 ? 'tall' : height >= 124 ? 'mid' : width >= 320 ? 'wide' : 'small';
    show();
  }

  async function readName() {
    if (settings.room === null) return;
    const reply = await Homey.zones.get(settings.room);
    if (reply.ok) name = reply.value.name;
    show();
  }

  Homey.on('device', show);
  Homey.on('devices', () => { show(); if (name === '') readName(); });
  Homey.on('size', fit);
  Homey.on('visibility', (news) => { visible = news.visible; show(); });
  Homey.on('weather', (reply) => { weather = reply.ok ? reply.value : null; show(); });
  setInterval(show, HISTORY_AGE);

  if (settings.photo) {
    Homey.assets.get('photo').then((reply) => {
      find('photo').hidden = !reply.ok;
      if (reply.ok) find('photo').src = reply.value;
    });
  }

  find('values').setAttribute('aria-label', Homey.__('values'));
  fit();
  readName().then(() => Homey.ready());
}
```
