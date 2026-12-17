 Luovutus: Lapuan Lepakoiden verkkosivusto
 Mikä muuttui suunnitelmasta

Plan.md:ssä oli kolme sivua: etusivu, ottelut ja tulokset. Lopullisessa sivustossa on näiden lisäksi ottelukalenteri (listing.html) ja 404-sivu.
Ottelukalenteri lisättiin, koska ottelut haetaan kurssin rajapinnasta (asiakas 2) ja niitä voi hakea hakukentällä ja "Näytä lisää" -painikkeella. Sivulla on myös asiakkaan viikon 5 muutospyyntönä tullut joukkuesuodatin, ja valinta muistetaan selaimessa.
Etusivulle lisättiin asiakkaiden arvostelut, jotka haetaan rajapinnasta ja jotka voi suodattaa 4–5 tähden arvosteluihin.
Ilmoittautumislomake ei lähetä tietoja eteenpäin, koska taustapalvelinta ei ole. Se validoi kentät, näyttää virheilmoitukset ja muistaa käyttäjän selaimessa.
Yhteystiedot jäivät paikkamerkkeihin, koska asiakkaalta ei saatu oikeaa sähköpostia eikä puhelinnumeroa.

Mitä käyttäjätesti näytti:

Minulle ei ollut tullut käyttäjätestausraportteja omasta sivustostani Moodleen 17.12. mennessä. Tein kuitenkin itse vertaiskäytettävyystestit kolmelle muulle sivustolle (peer/-kansio), ja niiden pohjalta huomasin, mitä asioita käyttäjät yleensä etsivät ja mitkä asiat voivat mennä pieleen.

Omalle sivustolleni tein itse tarkistukset:
- Testasin sivuston puhelimella ja pöytäkoneella.
- Tarkistin, että lomake näyttää virheet ja estää lähetyksen, jos kenttiä puuttuu.
- Tarkistin, että sivusto toimii ilman JavaScriptiä.
- Ajoin axe DevToolsin ja korjasin löytyneet saavutettavuusasiat.

Korjaukset, jotka tein itse havaintojeni perusteella:
- Lisäsin skip-linkin ja fokusreunuksen (commit 047f1bb).
- Lisäsin aria-attribuutit lomakkeeseen ja virhetiloihin (commit 047f1bb).
- Korjasin 404-sivun linkit absoluuttisiksi, jotta ne toimivat syvemmältäkin polulta (commit 047f1bb).
- Lisäsin varasisältöä about- ja listing-sivuille, jotta ne kertovat jotain myös ilman JavaScriptiä (commit 047f1bb).
- Tein asettelusta responsiivisen, jotta se muuttuu puhelimen ja pöytäkoneen välillä (commit 047f1bb).

Miksi jätin ehdotuksen tekemättä: En saanut käyttäjätestiraportteja omasta sivustostani, joten en voinut arvioida käyttäjien ehdotuksia erikseen. Jos raportit tulevat myöhemmin, ne kannattaa lukea ja lisätä tähän tiedostoon.


 Tunnetut ongelmat ja jatko
- Yhteystiedot ovat paikkamerkkejä. Asiakkaan pitää toimittaa oikea sähköposti ja puhelin.
- Ilmoittautumislomake ei lähetä tietoja palvelimelle. Jos halutaan oikea vastaanotto, tarvitaan taustapalvelin tai lomakepalvelu.
- Joukkuesuodatin toimii, mutta jos otteluita tulee paljon, kannattaa harkita palvelinpuolen suodatusta.
- Muut kuvat kannattaa optimoida WebP:hen samalla tavalla kuin etusivun kuva.
- Seuraava askel: oikeiden käyttäjien testaus julkaisun jälkeen ja palautteen kerääminen.
- Jos käyttäjätestausraportit omasta sivustosta tulevat myöhemmin, ne kannattaa lukea ja lisätä tähän tiedostoon.