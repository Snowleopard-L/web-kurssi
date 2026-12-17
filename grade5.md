
#grade5.md – Container query ja :has()
Valitsin tekniikaksi modernin CSS:n container queryt ja :has()-valitsimen. Kurssin demossa 04 oli tästä esimerkki, ja halusin kokeilla sitä omalla sivustolla.
Missä se on
- style.css (tiedoston lopussa olevat säännöt)
- Commitit: 4807ce2 (container query ja :has() säännöt lisätty)

 Mitä luit
- MDN: :has() – https://developer.mozilla.org/en-US/docs/Web/CSS/:has
- MDN: CSS Container Queries – https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries

Mitä tein
- Lisäsin main-elementtiin container-type: inline-size, jotta @container toimii.
- Tein @container (min-width: 700px) -säännön, joka muuttaa arvostelut kahdeksi sarakkeeksi leveällä näytöllä.
- Käytin :has()-valitsinta kolmeen paikkaan:
  - label:has(input:checked) lihavoi valitun suodattimen tekstin.
  - .arvostelu:has([aria-label="5 / 5 tähteä"]) antaa viiden tähden arvostelulle kultaisen reunuksen.
  - form:has([aria-invalid="true"]) button[type="submit"] näyttää punaisen reunuksen lähetysnapissa, kun lomakkeessa on virhe.

Yksi asia, joka meni pieleen
Aluksi container query ei toiminut ollenkaan, koska olin unohtanut laittaa container-type: inline-size -säännön main-elementtiin. Kun lisäsin sen, alkoi arvostelujen kahden sarakkeen asettelu toimia. Korjasin tämän commitissa 4807ce2.

Tekoälyn käyttö
Tekoälyn käyttö on kirjattu ai-log.md:hen.