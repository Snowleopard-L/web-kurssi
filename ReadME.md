# Lapuan Lepakot ry
 
Verkkosivusto lapualaiselle salibandyseuralle Lapuan Lepakoille. Tehty kurssilla Web-ohjelmoinnin perusteet.
 
## Sivut
 
- `index.html`: etusivu
- `contact.html` (Ottelut): tulevat ottelut ja ilmoittautumislomake kokeiluharjoitukseen
- `about.html` (Tulokset): viimeisimmät tulokset
- `listing.html` (Ottelukalenteri): ottelut haetaan kurssin rajapinnasta (asiakas 2), hakukenttä ja "Näytä lisää"
 
## Rajapinta
 
Sivu hakee seuran tiedot (`/customer`) ja ottelut (`/items`) osoitteesta
`https://vectorsigma.org/briefer/api/v1` asiakasnumerolla 2. Koodi on tiedostossa `form.js`.
Sivu näyttää lataus-, tyhjä- ja virhetilat, odottaa ja yrittää uudelleen 429-vastauksen jälkeen
ja seuraa `next`-kursoria, kun otteluita on useita sivuja.
 
## Toimii ilman JavaScriptiä
 
Sisältö ja valikko toimivat ilman JS:ää. Ottelukalenterilla on varasisältö (linkki Ottelut-sivulle),
ja hakukenttä sekä ilmoittautumislomake piilotetaan, koska ne eivät toimi ilman JS:ää.
 
## Suorituskyky
 
Mittaukset ja tehdyt muutokset on kirjattu tiedostoon `performance.md`.
 
## Muutospyyntö (Jari Hietala): joukkuesuodatin
 
Joukkuesuodatin ei ole vielä toteutettu. Se on osa lopputyötä (määräaika 20.12.) ja
tulee sivulle `listing.html` (Ottelukalenteri). Valinta muistetaan selaimessa.
Päivitän tämän kohdan, kun suodatin on valmis.
 
## Huomioita
 
- Asiakkaan sähköpostia tai puhelinnumeroa ei löytynyt toimeksiannosta tai rajapinnasta.
  Ilman JS:ää lomakkeen tilalla neuvotaan ottamaan yhteyttä yhteyshenkilöön (Jari Hietala).
  Oikeat yhteystiedot lisätään, kun asiakas antaa ne.
- Tekoälyn käyttö on kirjattu tiedostoon `ai-log.md`.