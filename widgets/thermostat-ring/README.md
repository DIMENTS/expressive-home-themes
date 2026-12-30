# Thermostat ring / Thermostaatring

**Made by / Gemaakt door** [DIMENTS](https://github.com/DIMENTS) · **Version / Versie** 1.0.0 · **Needs / Nodig** Expressive Home 1.9.0 or newer / of nieuwer · **Added / Toegevoegd** 2026-12-30 · 15 kB · [MIT](../LICENSE)

kind of tile: climate / soort tegel: klimaat

> Draws the climate tiles as a ring: how warm it is, and where it should be. Tekent de klimaattegels als een ring: hoe warm het is, en waar het heen moet.

> Draws what heats and cools as a ring: how warm it is, where it is going, and whether it heats, cools or is done

> Tekent wat verwarmt en koelt als een ring: hoe warm het is, waar het heen gaat, en of het verwarmt, koelt of klaar is

![Thermostat ring / Thermostaatring, light](light.png)
![Thermostat ring / Thermostaatring, dark](dark.png)
![Thermostat ring / Thermostaatring, on a phone](phone.png)

## What this widget wants / Wat deze widget wil

- Only the device of the tile it draws. The name, the state and the values, read only. It is told nothing of an alarm. / Alleen het apparaat van de tegel die hij tekent. De naam, de stand en de waarden, alleen lezen. Van een alarm hoort hij niets.

**May not: / Mag niet:**

- It controls nothing: no devices, no flows. / Hij bedient niets: geen apparaten, geen flows.
- No storage, no other devices, no key, nothing outside its own tile. The dashboard blocks the internet; never share anything secret through a widget. / Geen opslag, geen andere apparaten, geen sleutel, niets buiten zijn eigen tegel. Het dashboard houdt internet tegen; deel nooit iets geheims via een widget.

## What the check found / Wat de controle vond

- The file is right (format 2) and was read by the dashboard’s own code. / Het bestand klopt (formaat 2) en is gelezen door de code van het dashboard.
- Code to read: 220 lines, nothing packed or hidden seen. / Code om te lezen: 220 regels, geen ingepakte of verborgen code gezien.
- No red flags seen: the code does not name fetch, WebSocket, a second frame, a connection or a password field. / Geen rode vlaggen gezien: de code noemt geen fetch, WebSocket, tweede vak, verbinding of wachtwoordveld.
- In ten seconds on the example house, without a network: no second frame and no connection seen. / In tien seconden op het voorbeeldhuis, zonder netwerk: geen tweede vak en geen verbinding gezien.
- Good to know: keeps drawing (requestAnimationFrame). / Om te weten: tekent steeds opnieuw (requestAnimationFrame).

## Code

Copy the code. In Expressive Home, open Add a widget, and paste it. / Kopieer de code. Open in Expressive Home Widget toevoegen, en plak hem.

```text
EW2.q1ZKyy_KTSxRslJKrSgoSi0uzixL1c3Iz03VLc9MSU8tUdJRKkstKs7Mz1OyMtJRykwBqizJSC3KzS8uSSzRLcrMSwcqyUvMTVWyqlZKBapSCoFLK8Ckc5CFE0vAwrU6SimpxclFmQUlYNOhul2KEsuLFcozgLozUhNLihUS81IUkvPzc4AsIAIbaaWQkV-uUJ5YlKuQWaKQWawDVJ9alArhKKTnA5XogPUBhUGOBUmADdOBmpRfBFKYkp-XCnddanZqXgnQzBIFoH9BRpcopOYpZOen5pQoJAK1pAJ5MLtTIXYDDYdYnphYBOZkgBSlAz2oA9KbnwYWhBmnAzUMKJydA9KRWQwKg8xkkOeRwhToIkjQh8HCXclQz0DPACheAFSTWQwSLFayio7VUSrOrEotBgVdMtBXQCFDHROgaFF-OYRjBOQUJOalAj2YBvRDqo5SWmkOjAMKf1BYg7RnZ-algLQoJedkAlNDqlIsULY4taQE6GGoVRkluaBwsknJLFNIzkksLraNUUpOLEpRKC7JzMmJUVJISSxJ1AV5IBUokwcM2hglu5g8BQUUHek5-eVAcRt9oCCmbFF-fi5UF5pMSmZiDlwGKFdclq5Qlpla7pRfAZQ1UDBQMDQAY6BDEosyE3UzMlNSUvOAciVFpalIOkHmpqYVI_GBIjmZeamJRe5FiSmZoESQmQLUlwbxVTpUMDQvswTkkNLi1KLggsTkVP-80GKgwQoVhkBRQxMgqxLEMjcCiRkBWRZmIDEQy9gA5OXikvwCuH_SikA-BaaFNGAog3wQo6SPpqQkXzc1LwVZkSFYkT6qa5F9po_mNZt0hGmZydnF4JBPR1ZQkFiSgVBTlJicDbQQJOiTmpdekgGyFBymoBDxNTLQM1Ywt9QzdzQxUgAiYIADIUgATIBch8voRGD2S6GN0dCIoo7JSAFWWpQHCq_kzKLknFS4cHZefhLQ6GRQsgMZDWJXguIdbJZCEZBpCokmRDjb6AOTK4KHnK5zgck0JxWcPIAZFS6cB80lIEE0qZJ8hcw8JEl4TgLHP4KNbEtiUn5pCYYlQJOSKnFZU55flILDFmSTQQU_an6GsiA0sMxKLgYWIEr6WgqOCnmZ6RklCqCsDPSCArDEU0jKrwCVhyBmSmJxRlI-sEDRAboKyKsEF-BAJliXngKw-lCA1BYKxYmVoBoiMzlDoTgjsSBVIQ2YN60UgEWLjkJxbmJODrBIzkxJBZXyJUCenoKWfkyeHriwqlbQ1QXlPSsF5UTLxKQkM2ugQGkesAgDiiRbJiemGIFEQL4HCRgnmyangQSKM4CZzkoBmEPygAFSBMx31iDfFuQXZ4JqLyuFotScxBJg3WkN8pMusFwGVxVJQHNSi3SBQtbAugDkEStQIVWWYa2QD6wX0oBOBtYn4KLKGlg15eQXAW1NM00zSTMEGgTMjelF-aV5QKdA8rwurDTSMDQ1TUkFVnLKRiZGZkapQIahqaGZYZKCuYGqprVCWn5eiW5aYm5mTqWVQllikQbQ1wghTWAwVRaXpObqlmYCmUAv6QJLtUygR2tj8qyAhXBJNLgwz81PAZXlKYlFwFIhVgEWgsS5K8ko1dgC5K4kwxQjEwVzU5C7aqHxEI1SWYCrZpANSLGTlpZsZpqMHDtpaWZJxilIsQNUYmqRiBQ7RelJGkampgqGRkYKpoYK-gp6xiY4LQU3BNAsNTVNNUtLQ7bUOMU8BSICtdQyLSU5LQ3NUjNgkWJsrACyG2SpBU5Li0rz0O00T0szgCQ6mJ1GaUlplsh2JpqmJqdYoNlpYq5gaAm019QSbCdOK1PANTFa2KakJVqghK1BooW5MZKVKckpxsnoVhqZAAtPMwsFQ0OwPw0JWqoHCmRg8wvJ7mRg0k5LQrbbwizJJA0l1yWlmKWaoNltaGyiYGhhoABM72C7TXHaDawuIf6F5SdYtgYqB2oAtUCAkoicm5hUnJ9TWgLMuTmpaSWw7FKho2BQUAG0BFglw8QqYWLA0qUkw0ohOTEnWQMiBSrUdBTMQNIKWgqggIFld7yKwOUJqAUOLVqAZUiqhq6pgaqOAojUBBcyyPkNlM8ScxD5LTknvzi1uARY4KQACwGINeBQA-ZxpMIKKbCsMos1sGc_HQXsOURTrxjUroWFXGIeqIkIDrqkIqBWYLlsBmweJxan6mbm6QIrGmDhnpYJbC6lAtvNJalFeYmgsAVa75CdWplWBKwwiuEaqxVAyQJI5QObVJklwMIKWO7VAsMcWUjP1BQkCI4-YD0C0gf0VQms4gCmIiAB6i-gVCPA1j3Qorz8EoW81NQUYIkI6gUAW_7leQpJpSUlwCY0pFoAtTlxpAdcJXlKZnFBTiLQZelFmcACKTEnMz1PF-jfXGAllAwM7dQiSHCDa7pqsCpdYDQkWoHrPmustQY0SWEkFERCwiIFtATUEK5GuCgpJz85G24asKpRRal4VJHrnbLM4sykHEjcgFtUwNgAtqWsFECNd2tgu74oPxvcDQQZZaFnChcCFfrJicBsAU6UEL-C245AEyBKEGUxDCOXF-DGIJJaiM_A5YEmpiWg2LJGSg3GFhBTQG5FMqS0KEdDGSQGtQSasEBNal1oSQCtCIESUDWQJjZWVTDXgJSB2nzwwAGWnmnWcFtB1VuykRF6aBmDNQITayKkQQLuOSpkgDuwJcCGSzawUAR5ENzGSVTISSxKB4qkABMrOE0W54BbStBIQTXa0ADiKKgamOOADjfTMy2oQJXMA-fYHGBHDph2i0FBCErLunoGxqm50CAANnOBSuAFkW5-UWZ6JjBpmgKTGJiAqgP1H_DHr5EmejDomeNMM_AUC0lsICvAoaAAtwk9TcPiXEcBnoDAroZmJag9oPyfWFQEbD7qmRcrJJcmZSbrJqVWZaYWaegZA8tvoG5DHQVDTUzfQ82BhwRRBoASE1AEnpBQXQRLVCCjoBED6iwDC39UlaAwUFDMzC3ILypJBDYtwUpTcwtKKhVAxTWKt4EFO9DW1FSIDMgDcBnkQIMHK9AkSCcDRyGXmQfsXFopGGAUa0B2cirQ_cDyLK8EUbBllQL9kFaJrbyDpDZwQxM0MAHLSnmluUmpRcAwMwMXWqCUoAsvk6Bt1XKUQg7C081NTcksBQavqYEBSB9mKjYEpWKw_jJQpx9IA-0CtmSTgdGYmFQKTFAgAWDQAzsLJalgramgoCkvSiyAFkWgnhFqGQ0WslbIBVZm0GSMGTbpoJRsDMobOE0G12EYYQHtnhgaYwkKPWNEHyDFNMUsJYU4z4FsAzWdsNkHCTTgGJWhITYbTTCDVc_AAhSqJakVJbpIzZPSAuDgUzKwkic-wlDKU5ADoXkG1GdEDXKQCHqIY3gF2JDKSQX2Dg1NcYQdbneBygbQkKAZ2F2YPS-wZxHCqTk5mQXFmfjSTWYe1swGK8NQpaEFWC5QDuhFcIPSRBVFPbCbi804SBbPB2ZwUPDpgMtzTStIwYAjr0OqG1irBhzGwIxaAGpYWilAxtEUoMMBCoZpRQqQLrwCpB-vkFgKTLb6EAoYHbmJFRrAAg-oDhKdpbl5uuCkb2gESvvAcUYI1wxWS4BaiPjtRrYIzTlEWw6ulCCtLoziCe4KWM6Gh1JaTmoFWmMtCZieQekImqHh3gCPHuD3hx48_JC9BXQzzEnovsMiBTODCD8Dx1tyCzQMTQqA_RJTYO_A2AicCeAxYIzqdHixBg4vmFxyflFeahEsicDUQEIEGBBpwJQPa85BlUJMg2bYgsSUFGARARzzB-cwExN424BgkkNJbIjoR4t59ADAUdWAcyvY1QgxeECgOgqcgUB26kD9C6ojQTGB0kDGXaUBOy2gMi1RQQM4N5IGLEh1i1JTSpNTU4BjI7AWPIgPNBbUUwN3sHD2luDZFKgQuUYHtR8g1Ti-1gRcdy1wUC0LPKamrwCZLIH1gopBXSJsMyfo8yUK-ZDhtyL4REkiuPEJn0UpzsgvzQGOvqXqxeQBE21xiYKLq3uQq2uwgi0oAMHtQx1QQAJTnqlCrTVMlZ-rYxBQiYGeEVwoOMDR2RUoZmgCF_LxDwcKWFjABZz9g_xcQRpNzaxBgZ5WmpcM8jXQnR7AqajKIGAoVWqAmdCQhugDdjNTgLo0gIk3Nbkkv0hTwdYO6JFkYD2ZV6JXWJpaVBkMlUKosUboBw9o2YKN0VAHR546snRSakk5KC6BNuQA-7cloA52TikwLYEmasB2-QJb6MDmVZ4GSEQHygUmYWTlmshGFmRWpAInk4AmQlIlRAXIKEjSKanMSQUmoJKAonxgfVtSqaGuq6uuoK2ApBrIUy-oQHEoKEcghwNw_BNYXxSDza2GqgFKgUIF5l1EcChkpiloQGX1QCY5Q0spRVtbmDnYpKGS1uDoV1AApkZQKzYlNRmY4IHFXokCJExAqSsvFVi3gpJNabFCVWpRPsLlwMFCYFsWHCCIoNAAhyOwiQoTswGmKANTBXvg4L0VNMiAmcQnH9gkSA0GzyZCEgewOs1LL01MT9UAtpLBGT0ztzTXDdg1BaUmF2DHBjRObKhQqwlOZmBH64IAJNfARxPAA8xgCYgyeHoEtlZSNEBKoMkQ5g2wm0C-8E_KAgarHjB8ijJTi8FK9VJSyzKTU4GuR-IBE1tBYlJmDjBzA_VZKVTXQuITkbKLiktgyQQSKBA79MCxpxGdmRILFs4EJmBgPEGU1dQo4FIFTFrAMZPi8MySDLCZoFSkp64J1hMdqxltGItiP6TNDnIAMFIh9oNiV01NoaSyIBVYzAB5epDkCLJeHaJeHehJhASwzCoFdceRzY1OzASWcLnA7FEKLDljgRZEg72qoV4CagmVxINqjtSiRGCBmKoOjESoJFQDqiyqi0GD1UDjoMlBA2YqfFo1HqRAHexfYGBDnQjkqKtD0lJ5apEzsDmggeZeiLN0QI0_sGshHtUAegPoOigH5h00F0UDEzy4kARrBOpACj4gD1RuoAceTNgKVt7qgc3AojexAqteoDCSXqDVKC4CVifpoEACKbMD5UegNnBxDnYmcIwNrheqrSgV1kNGBIMOOKiB8wYl4AoeTPmnQZI6mANTgKQHGFaJwCYDUh6Hlq2gyh4iqqALcR7Ix5rAxoAGlAd0F7IMqOsN7D-DZnsh5U4tPCejDv9BJ4kg8_8lkIqtWKEYWEwAB2CAgzHAFkdKvjWSikRwzQiqOUHSwE47qOoEMdPyc4B1eTFkqBJkCcR7QBVwkZLyfAWktFmMUmjAQghn4MDKElBBDFYEiVrgQDYwvUKjAMyzRqiD6IfkfVAug6sDtROQFYI65ZiqgFUMsiJkW_PU4Q6CSEarpxRVqusoqKcl5kGp-Py8nEr1WGA_JzmnNAVY0IE8pYkwHjTPATMfYghIAXIZpA4KXXUkLeCGCkIPVBhDGyh-ILkY5DEbaDgC0zFYplgdmIRRjapFScmKONwBzl4Qo3TBJtvZQhoz9pCwAhmbAg_ZWozaA5S84IkM3BJGqj6gaRPc1wO1AbAOXgNHqsHpEn06FNjRBTXsgBUoSqICDQEFAe3RqIYM9upAh3kVakFpKzs1D62GSk1Jh1SzkDYmqGMNWjWTnwPJjtF6enp5qeUKwaklGtEGUBlgU1RPD2yYXhqwNe-bWKABrw6igYxokFnAaQM4E1ipgNggw2NjNYEQ1M4FtqU1NBIh7SWgP4EBawAKbSDTxhbqAr1i4MAXUBFw6heiDBgJSegVR3JRfjFwICMFOIIPLlDBPtJQrwAlSXAQqOtAggJYRkDlwKkWEi7qsACCF9LAgQ9gKQSuZasVgA1ZoK8rwSRsDEIHPnIOK2sUwNMIGhAXgWeuIa7SRBYHd49wyFWCxEE-QBFNygfOR-QipFBynwbEPF0F8KSRBlStrgKwJQwMP5AH9MAOBkqCOdBkAMwgEI1ARRUgHlQjkAvUCeqIAltjqShZFBLToKZaJSKeQdV5BSjSimDGQkTAMQ21GWYFSKQSpBZqF1wIohjqMrALNJGCHhju8ECHexYR-Agfw2MBNU-DTMJSFUBmeWArDcDjVwqQbq0CqPQCTwtB-k7gdiyoQgCWC8AYKgXHHmiyqDwR6LLSPGDPCtHJAmVw0CImeBM2M88ZYiowc1XDvYLIj-BgBIUBwv_Q_g4wF8ADECJkjdbeBA5c-JeWgOtWSJseLVcngkfTQW16WHEAqYbBuRvMhGZfaDaExaoizNFgEU3UrAbquNpCjYZHGqjThtpCBY1B24IV2xOwXhNYekKMg5kA6uuAl5D4ZAKTbEl-enpOKqgoBjkJmFMVQaYCQwdkLMIFhibgggPJW6DaXAPmFTRfgAft4A40AzoB3BNFLVRQogrSGgVZCYkVXQUjYKYCm6OD4hQkCdT2FWQ1CsxOdSAFqjiQjLSzRTEI2I7RA3VrQOVXKlwpwsPmBuD6BzReA66BQGMa6ig2gseRbBEdTyMTaC8UOJIJ7PRWK4AHNOHdVIjRwCEkM03oUhkMSZDvzKCJGOhAAz0TI03Iehos5iCpAplYgmogakbQBQ6_airURoMDKRY9zYHHQW0h_gGGkqGBCWaJGw3pBecDy39gBo2OBgewDsiLoLlraDjpwGIB1JiBCIFlwUGMIgkWAcuVYGgsgesDuwxkC4iG2JMDrVDAjrVRMDcCVnY40jTMxbAOJ7wlDmoiwEceQDxgNwTc-8fpbXArGe7z1DSQC8DppQLih_wCmEAlzMPgOhGR_MDC8OoQKa2BJaDDe6BwAKdsoJ9A7gLbDsoayIMPKHEHLH8zwX0v9PADJl5IArFSgOUocJDpAsdTwDnEENSfNzSCJQXI4IiGOkgRNHjRpaDdHaShFkMDPVNoVACrR0g6sgeNQBkBzQZS5qaI8g1mCiylQF0BUgnrjxgaQaMaKAE11EDPEKwA7EsQF0mJEdgHJnAbgHUPcDoXONkA7pErANuTxZB8BprwhczFAE0CRi5ssXIyuLZJQ3UfZKoD6EBkV2mgJ11Q_QrxAdRt0GAG9Z4QwQMtiEHO0csBr48EyQMDzQTufxNk_yMCE-hvoBojE01k38HqS_BkNrDKTMuEJwDYiCKqX6C-RvKMpQ4s_qEadRWMTeAhjO56kGUoDjc3RQQ_2OmGhugOhMx-J-eDlpqA-2hJqRmgoUJUF0JSbzV42Y8OaJ0PvBUCHvauReRPcILU1APGphOoFgOa4JwDWn4TBBzr0UBPXKAGKchIYFYBm6OvgJHAQe1S0FJfTBXQJg04qrF2NcB9A-CoL6irgNTFgI61hrkDHa2eUVJSYKWvX15erldurJdflK5vZGBgAFqECsm44LIF1PwtLkktAA3XWkNYwGaIMYytbQvqaKM0NsALFmwR46vJoEU8qa6QoUG_YA2g7cDmNkiVuiYRpRjaUBmwIWgIjEtg5FYYWUHcoKpgCk7uoFrQ0AIU02Z6wKqp0hC0OgFIG0FopFlK9aJ8UE9WAzRkqgE2Q0vBEpi-TEw1QSUXUDkQaaoDG2WaYO-AhlodS4AOADYWU1GGZGEegCQA8JoEYApIBLYigQIgrZqw6IFm-oLMVGB7A9p7gwysA5ueGcDkAhwZKskohrQpkUeCU8HtE6RBW0jXrCQf3ERDHaXFNjKMvuIB1NkxUAB5HZzmQf4FceCZCRRU-cDAAC-AAUsDk4W6JnqbE5S6NNCiHtzwtVWADLKCyxNgXtBAynUppeAVLol5wOkk0DQD2lIslGkKUNMaONsEGRqGd5ph_V-gE4E9-SLE2IQiZLwVkjOsUbMurmEp0HATOAMjBmxRdIJLMFsFpGEP8LAJqLUFamhB_BkfDxkX0URutYJWyAFjQQ-qFWIEoWYtaBGkuo4CrjEQRDCWA4VB_Y9E2BApeMgelqIU0kFL2koLQGEEn6opB5bDQAehNkNBq9xsFZCHfkDDz5DxDfBENn4Xg2eYwQ0isEEwI4D1DfrwFH5zQE0MddhYFzHmgMeiwJYqwoeswBkFmAdBU2bq4AU4iSUQRZq4tSGN52CaBJ51U0cyB8yEKEcxE8MEWHEATImw9poeYsGQLUr5gzASWAgZ6ZmDchxwukNTHa0pCO80YPT1oC4BTboALQWVTupItTm6NLgtjBZjwPT8qGEyKElDJ1qgHgYVj2hxBhoSSMzMA9XY4BavJkjzoQ3gfoc6WmsdNB5tiy1aUVIcZjTD8hfMMbDw0QbbhGJFSX45ZHIOOvYNCSVQTEC6VfaITAps-gIjoygVvGBJQ70aYmqtOnjcHNz3zMxFDauSfODIJbgOBlmiiSGZVIlLEhQv6sjRU4tc_xZDZwurYWsrob1_HNkDpBxoGFQtxDyIr_LzgL4CRjSoFQwsO9GlwDpAk0fgTAo0BaIAUnKDmSBBhDNAq9pKUxWgc0ygcgY62g0pfeHD2OCyCbFwNhc46gisxEA7ToDNWHDwgvQXpQJnVotLHGEz226gNb0aGmCf4pNDCwVg4QY0H1SNgTI2rJEJ8WQReMIXJAKa7QaFfTFsg2C1Ukk-aL9cvgIsooEqwGO_QFEPyOg9aNtJPnhHnJIzZBAfKAIakwYK-OcB2eCdf1ZKLpANgMDiE8gJBm92BCZTkCIgWQvZGQi1Lw-0Yw-LjWHQ3X1IVnqDtvkhLHRMRLLRG7TzD26lZx5oQDg1JwVucWhmiVJtbS0A.mha8f7
```

Or download [widget.json](widget.json) and choose it there as a file. / Of download [widget.json](widget.json) en kies het daar als bestand.

## HTML

```html
<div class="card still" data-state="none">
  <div class="glow"></div>
  <div class="room">
    <div class="dial">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <linearGradient id="fill" gradientUnits="userSpaceOnUse" x1="14" y1="72" x2="86" y2="30"><stop class="from" offset="0"/><stop class="to-end" offset="1"/></linearGradient>
        </defs>
        <g class="ticks"></g>
        <path class="track" pathLength="100" d="M20.3 79.7A42 42 0 1 1 79.7 79.7"/>
        <path class="ahead" pathLength="100" d="M20.3 79.7A42 42 0 1 1 79.7 79.7"/>
        <path class="fill" pathLength="100" d="M20.3 79.7A42 42 0 1 1 79.7 79.7"/>
        <g class="turn"><circle class="knob" cx="20.3" cy="79.7" r="5"/></g>
      </svg>
      <div class="middle"><span class="now"></span><span class="to in"></span></div>
    </div>
    <div class="about"><span class="to by"></span><span class="word"></span></div>
    <div class="name"></div>
  </div>
</div>
```

## CSS

```css
/* A night dial in the box of the dashboard, by day and by night. The script says which shape fits: low, small, wide or tall. */
.card { --from: #a9abb6; --until: #c9cad2; --word: #c3c5cf; --shine: transparent;
  position: relative; box-sizing: border-box; height: 100vh; overflow: hidden; color: #f5f4f1; background: linear-gradient(155deg, #24262e, #15161b 70%); font-family: var(--font-family), system-ui, sans-serif; }
:root[data-mode="dark"] .card { background: linear-gradient(155deg, #2b2e38, #1b1d24 75%); }
.card[data-state="heats"] { --from: #ffc65c; --until: #ff6b3d; --word: #ffc58a; --shine: rgb(255 122 51 / .34); }
.card[data-state="cools"] { --from: #55e6ff; --until: #3d7dff; --word: #9fdcff; --shine: rgb(61 133 255 / .38); }
.card[data-state="runs"] { --from: #7ff0d2; --until: #2fbf9f; --word: #a5ecd8; --shine: rgb(47 191 159 / .3); }
.card[data-state="done"] { --from: #ffdfa8; --until: #f0a873; --word: #dcd3c8; --shine: rgb(240 168 115 / .13); }
.card[data-state="done"].cooler { --from: #c4f1fb; --until: #86b4f2; --word: #cbd6e4; --shine: rgb(134 180 242 / .15); }
.card[data-state="off"] { color: #c9cad2; }

.glow { position: absolute; left: var(--x, 0px); top: var(--y, 0px); width: calc(var(--dial, 60px) * 3); height: calc(var(--dial, 60px) * 3); transform: translate(-50%, -50%);
  background: radial-gradient(closest-side, var(--shine), transparent); }
.card:is([data-state="heats"], [data-state="cools"]).seen .glow { animation: breathe 6s ease-in-out infinite alternate; }
@keyframes breathe { from { opacity: 1; } to { opacity: .55; } }

/* the part of the tile that the dashboard does not need for its own buttons */
.room { position: absolute; box-sizing: border-box; display: grid; align-items: center; }
.dial { grid-area: dial; position: relative; width: var(--dial, 60px); height: var(--dial, 60px); }
svg { display: block; width: 100%; height: 100%; overflow: visible; }
path { fill: none; stroke-width: 8.5; stroke-linecap: round; }
.track { stroke: rgb(255 255 255 / .13); }
.ahead { stroke: var(--until); stroke-linecap: butt; opacity: .38; }
.fill { stroke: url(#fill); }
.from { stop-color: var(--from); }
.to-end { stop-color: var(--until); }
.knob { fill: #fff; stroke: #1b1c22; stroke-width: 3; }
/* a small ring has a thicker line and a larger dot */
.slight path { stroke-width: 10; }
.slight .knob { r: 6.5px; }
.slight .now { letter-spacing: -.03em; }
.turn { transform-origin: 50px 50px; }
.ticks { stroke: rgb(255 255 255 / .2); stroke-width: .7; stroke-linecap: round; display: none; }
.large .ticks { display: block; }
.fill, .ahead { transition: stroke-dasharray .7s cubic-bezier(.3, 0, .1, 1); }
.turn { transition: transform .7s cubic-bezier(.3, 0, .1, 1); }
.from, .to-end { transition: stop-color .7s; }
.still * { transition: none !important; }
.empty :is(.fill, .ahead), .free :is(.turn, .ahead) { display: none; }

.middle { position: absolute; inset: 0; display: grid; place-content: center; justify-items: center; }
.now { font-size: var(--number, 16px); line-height: 1; font-weight: var(--weight-medium, 500); letter-spacing: -.01em; font-variant-numeric: tabular-nums; white-space: nowrap; }
.about { grid-area: about; min-width: 0; display: grid; gap: 3px; white-space: nowrap; }
.to { font-size: var(--small, 13px); line-height: 1.3; color: #d5d6dd; font-variant-numeric: tabular-nums; }
.word { font-size: var(--letters, 11px); line-height: 1.4; letter-spacing: .08em; text-transform: uppercase; font-weight: var(--weight-medium, 500); color: var(--word); }
.name { grid-area: name; min-width: 0; font-size: var(--called, 15px); line-height: 1.3; font-weight: var(--weight-strong, 600); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.in { display: none; }
.large .in { display: block; margin-top: 4%; }
.large .by { display: none; }
:is(.to, .word, .now):empty { display: none; }

.small .room { grid-template: "dial about" 1fr "name name" auto / auto minmax(0, 1fr); column-gap: 12px; row-gap: 6px; }
.low .room { grid-template: "dial name" auto "dial about" auto / auto minmax(0, 1fr); column-gap: 10px; align-content: center; }
.low .about { display: flex; align-items: baseline; gap: 6px; }
.wide .room { grid-template: "dial ." 1fr "dial name" max-content "dial about" max-content "dial ." 1fr / auto minmax(0, 1fr); column-gap: clamp(14px, 5%, 32px); row-gap: 3px; }
.wide .about { gap: 1px; }
.corner.small .about { align-self: end; }
.corner.wide .name { padding-right: 44px; }
.tall .room { grid-template: "dial" 1fr "name" auto "about" auto / minmax(0, 1fr); justify-items: center; text-align: center; row-gap: 4px; }
.tall :is(.name, .about) { max-width: 100%; justify-items: center; }

@media (prefers-reduced-motion: reduce) {
  .card.seen .glow { animation: none; }
  .fill, .ahead, .turn, .from, .to-end { transition: none; }
}
```

## JS

```js
// Draws the tiles of what heats and cools: how warm it is on the ring, and a dot where it should be.
const DEGREES = { min: 5, max: 35 };
const NEAR = 0.2;
const SPACE = 14;
const LOW = 88;
const CORNER = 56;

function onHomeyReady(Homey) {
  const find = (selector) => document.querySelector(selector);
  const card = find('.card');
  const between = (least, value, most) => Math.min(most, Math.max(least, value));
  const pixels = (name, value) => card.style.setProperty('--' + name, value + 'px');
  const text = (selector, words) => { const element = find(selector); if (element.textContent !== words) element.textContent = words; };
  // one decimal at most, and never minus zero
  const degrees = (value) => (Math.abs(value) < 0.05 ? 0 : value).toLocaleString(Homey.language(), { maximumFractionDigits: 1 });

  // ----- what the tile says -----

  function read(tile) {
    const values = Object.entries(tile.device ? tile.device.capabilities : {});
    const first = (name) => (values.find(([id]) => id === name) || values.find(([id]) => id.startsWith(name + '.')) || [])[1];
    const number = (one) => (one && typeof one.value === 'number' ? one.value : null);
    const [aim, measured] = [first('target_temperature'), first('measure_temperature')];
    const mode = String((first('thermostat_mode') || {}).value || '').toLowerCase();
    const [target, now] = [number(aim), number(measured)];
    const [min, max] = [aim && typeof aim.min === 'number' ? aim.min : DEGREES.min, aim && typeof aim.max === 'number' ? aim.max : DEGREES.max];
    const range = max > min ? { min, max } : DEGREES;
    return { target, now, mode, state: stateOf(tile.state, mode, target, now), at: (value) => between(0, (value - range.min) / (range.max - range.min), 1) * 100 };
  }

  // the dashboard says whether there is something to do; whether that is heating or cooling follows from the mode, or from the two temperatures
  function stateOf(state, mode, target, now) {
    if (state === 'off') return 'off';
    if (target === null) return 'none';
    if (now === null) return 'set';
    if (state === 'on') {
      if (['dry', 'fan', 'fan_only'].includes(mode)) return 'runs';
      if (mode.startsWith('cool')) return 'cools';
      return mode.startsWith('heat') || now < target ? 'heats' : 'cools';
    }
    return !mode.startsWith('cool') && target - now >= NEAR ? 'set' : 'done';
  }

  // ----- where there is room -----

  // the largest part of the tile that nothing of the dashboard lies over
  function freeRoom({ width, height }, taken) {
    const edges = (from, size, whole) => [...new Set([0, whole, ...taken.flatMap((one) => [one[from], one[from] + one[size]])])].filter((at) => at >= 0 && at <= whole).sort((a, b) => a - b);
    const [across, down] = [edges('x', 'width', width), edges('y', 'height', height)];
    let best = { x: 0, y: 0, width: 0, height: 0 };
    for (const x of across) for (const right of across) for (const y of down) for (const bottom of down) {
      if ((right - x) * (bottom - y) <= best.width * best.height || right <= x || bottom <= y) continue;
      if (taken.every((one) => one.x >= right || one.x + one.width <= x || one.y >= bottom || one.y + one.height <= y)) best = { x, y, width: right - x, height: bottom - y };
    }
    return best;
  }

  // the button in the upper corner only needs the words to stay out of its way, unless the tile is low
  const inCorner = ({ y, width, height }) => y + height <= CORNER && width <= CORNER;

  function layOut(tile, word) {
    const around = freeRoom(tile.size, tile.taken.filter((one) => !inCorner(one)));
    const low = around.height < LOW;
    const free = low ? freeRoom(tile.size, tile.taken) : around;
    card.classList.toggle('corner', !low && free.height < 140 && tile.taken.some(inCorner));
    const space = low ? 6 : SPACE;
    const [width, height] = [free.width - 2 * space, free.height - 2 * space];
    const shape = low ? 'low' : free.width >= free.height * 1.5 ? 'wide' : free.height < 170 ? 'small' : 'tall';
    const dial = Math.max(24, Math.floor({ low: Math.min(height, 56), small: Math.min(height - 26, width * 0.42), wide: Math.min(height, width * 0.46), tall: Math.min(width, height - 60) }[shape]));
    const large = dial >= 104;
    for (const [name, on] of [['low', low], ['small', shape === 'small'], ['wide', shape === 'wide'], ['tall', shape === 'tall'], ['large', large], ['slight', dial < 72]]) card.classList.toggle(name, on);

    const room = find('.room').style;
    for (const [name, value] of [['left', free.x], ['top', free.y], ['width', free.width], ['height', free.height], ['padding', space]]) room[name] = value + 'px';
    const beside = shape === 'tall' ? width : width - dial - (low ? 10 : 12);
    pixels('dial', dial);
    pixels('number', Math.max(10.5, dial * (large ? 0.22 : 0.275)));
    pixels('small', low ? 12 : between(12, large ? dial * 0.1 : beside * 0.2, large ? 20 : 14));
    // a long name gets smaller letters before it is cut off
    pixels('called', between(12, (shape === 'wide' || low ? beside : width) / Math.max(1, tile.name.length) / 0.54, low ? 14 : between(15, dial * 0.14, 24)));
    // the word has to fit beside the ring
    pixels('letters', between(9, (low ? beside - 34 : beside) / Math.max(1, word.length) / 0.75, large ? 14 : 11));
    // the light comes from behind the ring
    const { left, top, width: wide } = find('.dial').getBoundingClientRect();
    pixels('x', left + wide / 2);
    pixels('y', top + wide / 2);
    return shape;
  }

  // ----- the drawing -----

  const SVG = 'http://www.w3.org/2000/svg';
  for (let step = 0; step <= 30; step += 1) {
    const line = document.createElementNS(SVG, 'line');
    for (const [name, value] of Object.entries({ x1: 15, x2: step % 5 === 0 ? 18 : 16.6, y1: 50, y2: 50, transform: 'rotate(' + (step * 9 - 45) + ' 50 50)' })) line.setAttribute(name, value);
    find('.ticks').append(line);
  }
  // a piece of the ring, in hundredths of it
  const piece = (selector, from, to) => find(selector).style.setProperty('stroke-dasharray', '0 ' + from + ' ' + Math.max(0, to - from) + ' 200');

  function draw() {
    const tile = Homey.tile.get();
    // during an alarm the dashboard draws the tile itself, and there is nothing to hear
    if (!tile) return;
    const { target, now, mode, state, at } = read(tile);
    const word = state === 'none' ? '' : Homey.__(state);
    card.dataset.state = state;
    card.classList.toggle('cooler', mode.startsWith('cool'));
    // without a measurement the ring goes up to where it was set
    const shown = now === null ? target : now;
    card.classList.toggle('empty', shown === null || state === 'off');
    card.classList.toggle('free', target === null || state === 'off');
    if (shown !== null) piece('.fill', 0, at(shown));
    if (shown !== null && target !== null) piece('.ahead', at(shown), at(target));
    if (target !== null) find('.turn').style.transform = 'rotate(' + at(target) * 2.7 + 'deg)';

    const shape = layOut(tile, word);
    text('.name', tile.name);
    text('.now', shown === null ? '–' : degrees(shown) + (card.classList.contains('large') ? '°' : ''));
    const aim = target === null || now === null || state === 'off' ? '' : degrees(target) + '°';
    const toward = aim && shape !== 'low' ? Homey.__('to').replace('{target}', aim) : aim;
    text('.to.in', toward);
    text('.to.by', toward);
    text('.word', word);
  }

  const seen = ({ visible }) => card.classList.toggle('seen', visible);
  Homey.on('tile', draw);
  Homey.on('visibility', seen);
  draw();
  seen({ visible: true });
  // what is there from the start does not move into its place
  requestAnimationFrame(() => requestAnimationFrame(() => card.classList.remove('still')));
  Homey.ready();
}
```
