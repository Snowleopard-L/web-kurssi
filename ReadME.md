# Lapuan Lepakot ry

Verkkosivusto lapualaiselle salibandyseuralle Lapuan Lepakoille. Tehty kurssilla Web-ohjelmoinnin perusteet.

## Sivut

- index.html: etusivu ja asiakkaiden arvostelut (rajapinnasta)
- contact.html (Ottelut): tulevat ottelut ja ilmoittautumislomake kokeiluharjoitukseen
- about.html (Tulokset): viimeisimmät tulokset
- listing.html (Ottelukalenteri): ottelut haetaan kurssin rajapinnasta (asiakas 2), hakukenttä, joukkuesuodatin ja "Näytä lisää"

## Rajapinta

Sivu hakee seuran tiedot (/customer), ottelut (/items) ja arvostelut (/reviews) osoitteesta
"https://vectorsigma.org/briefer/api/v1" asiakasnumerolla 2. Koodi on tiedostoissa form.js (ottelut ja asiakastiedot) ja reviews.js (arvostelut).

Ottelukalenteri näyttää lataus-, tyhjä- ja virhetilat, odottaa ja yrittää uudelleen 429-vastauksen jälkeen
ja seuraa next-kursoria, kun otteluita on useita sivuja. Arvostelut voi suodattaa 4–5 tähden arvosteluihin.

## Joukkuesuodatin (Jari Hietalan muutospyyntö)

Joukkuesuodatin on toteutettu sivulle listing.html. Suodattimen vaihtoehdot rakennetaan rajapinnasta
ladatuista otteluista, ja käyttäjän valinta muistetaan selaimessa (localStorage, avain joukkueSuodatin).
Suodatin toimii yhdessä hakukentän kanssa.

## Toimii ilman JavaScriptiä

Sisältö ja valikko toimivat ilman JS:ää. Ottelukalenterilla on varasisältö (linkki Ottelut-sivulle),
ja hakukenttä, joukkuesuodatin sekä ilmoittautumislomake piilotetaan, koska ne eivät toimi ilman JS:ää.

## Suorituskyky

Mittaukset ja tehdyt muutokset on kirjattu tiedostoon performance.md.

## Huomioita

- Asiakkaan sähköpostia tai puhelinnumeroa ei löytynyt toimeksiannosta tai rajapinnasta.
  Ilman JS:ää lomakkeen tilalla neuvotaan ottamaan yhteyttä yhteyshenkilöön (Jari Hietala).
  Oikeat yhteystiedot lisätään, kun asiakas antaa ne.
- Ilmoittautumislomake ei lähetä tietoja palvelimelle (kurssilla ei ole taustapalvelinta).
  Lomake validoi kentät, näyttää virheilmoitukset ja muistaa käyttäjän selaimessa.
- Tekoälyn käyttö on kirjattu tiedostoon ai-log.md.
