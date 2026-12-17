# Suorituskyky: Lapuan Lepakot

Mittaus: Opera GX, yksityinen ikkuna, DevTools → Network: Disable cache päällä.
Lighthouse: Mobile, Performance.

## Etusivu (index.html)

| | Ennen | Jälkeen |
|---|---|---|
| Siirretty (transferred) | 1,9 MB | 10,4 kB |
| Pyynnöt | 5 | 4 |
| Lighthouse Performance | 99 | 99 |
| LCP | 1,5 s | 1,5 s |
| CLS | 0 | 0 |

Siirretty data väheni 1,9 MB:stä 10,4 kB:hen, ja pyyntöjä on yksi vähemmän.

## Mitä muutin

- Etusivun kuva: snow_leopard_1920x1080.png (1920 × 1080 px PNG, näytetään 50 px leveänä) → snow-leopard-120.webp (120 px leveä WebP)
- width- ja height-attribuutit kuvaan ja `height: auto` CSS:ään, jotta sisältö ei hypi (CLS)
- Sivusto toimii ilman JavaScriptiä: ottelukalenterilla on varasisältö, hakukenttä ja ilmoittautumislomake piilotetaan ilman JS:ää, ja lomakkeen viereen on lisätty ohje ottaa yhteyttä seuran yhteyshenkilöön

## Mikä muutos auttoi eniten

Kuvan pienentäminen. Alkuperäinen kuva oli iso PNG, vaikka sitä näytetään vain 50 px leveänä.
Siirretty data väheni 1,9 MB:sta 10,4 kB:hen, ja pyyntöjä on yksi vähemmän.
