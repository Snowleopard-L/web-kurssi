const API = "https://vectorsigma.org/briefer/api/v1";
const ASIAKAS = 2;

const lista = document.getElementById("harjoituslista");
const tila = document.getElementById("tila");
const hakukentta = document.getElementById("haku");
const lisaaNappi = document.getElementById("lisaa");
const joukkueSuodatin = document.getElementById("joukkuesuodatin");

function odota(ms) {
    return new Promise(function (valmis) { setTimeout(valmis, ms); });
}

async function haeJSON(url) {
    const res = await fetch(url);
    if (!res.ok) {
        const virhe = new Error("HTTP " + res.status);
        virhe.status = res.status;
        virhe.retryAfter = Number(res.headers.get("Retry-After")) || 3;
        throw virhe;
    }
    return res.json();
}

async function haeUudelleenyrityksella(url, tilaElementti, yritykset = 3) {
    for (let yritys = 1; ; yritys++) {
        try {
            return await haeJSON(url);
        } catch (virhe) {
            if (virhe.status !== 429 || yritys === yritykset) {
                throw virhe;
            }
            tilaElementti.textContent =
                "Palvelin on kiireinen. Yritetään uudelleen " + virhe.retryAfter + " s kuluttua…";
            await odota(virhe.retryAfter * 1000);
        }
    }
}

if (lista) {
    let kaikki = [];
    let seuraava = null;
    let kokonaismaara = 0;
    let virhe = false;

    function rakennaOsoite(cursor) {
        const url = new URL(API + "/items");
        url.searchParams.set("customer", ASIAKAS);
        url.searchParams.set("lang", "fi");
        if (cursor) {
            url.searchParams.set("cursor", cursor);
        }
        return url;
    }

    function luoKortti(ottelu) {
        const kortti = document.createElement("article");
        kortti.className = "kortti";

        const otsikko = document.createElement("h3");
        otsikko.textContent = (ottelu.team ?? "Joukkue") + " – " + (ottelu.opponent ?? "vastustaja avoin");

        const aika = document.createElement("p");
        const paiva = ottelu.date
            ? new Date(ottelu.date + "T12:00").toLocaleDateString("fi-FI")
            : "Päivämäärä avoin";
        aika.textContent = paiva + (ottelu.time ? " klo " + ottelu.time : "");

        const paikka = document.createElement("p");
        let paikkaTeksti = ottelu.venue ?? "Paikka avoin";
        if (ottelu.home != null) {
            paikkaTeksti += ottelu.home ? " (kotiottelu)" : " (vierasottelu)";
        }
        paikka.textContent = paikkaTeksti;

        const tulos = document.createElement("p");
        if (ottelu.result == null) {
            tulos.textContent = "Tulosta ei vielä ilmoitettu";
        } else {
            let teksti = "Tulos: " + ottelu.result;
            if (ottelu.periods && ottelu.periods.length > 0) {
                teksti += " (" + ottelu.periods.join(", ") + ")";
            }
            tulos.textContent = teksti;
        }

        kortti.append(otsikko, aika, paikka, tulos);
        return kortti;
    }

    function paivitaJoukkueet() {
        if (!joukkueSuodatin) return;
        const joukkueet = [...new Set(kaikki.map(function (o) { return o.team; }).filter(Boolean))].sort();
        const nykyiset = Array.from(joukkueSuodatin.options).slice(1).map(function (o) { return o.value; });
        const sama = joukkueet.length === nykyiset.length &&
            joukkueet.every(function (j, i) { return j === nykyiset[i]; });

        if (!sama) {
            const tallennettu = localStorage.getItem("joukkueSuodatin") || "";
            const valittu = joukkueSuodatin.value || tallennettu;

            joukkueSuodatin.textContent = "";

            const kaikkiOpt = document.createElement("option");
            kaikkiOpt.value = "";
            kaikkiOpt.textContent = "Kaikki joukkueet";
            joukkueSuodatin.appendChild(kaikkiOpt);

            joukkueet.forEach(function (j) {
                const opt = document.createElement("option");
                opt.value = j;
                opt.textContent = j;
                joukkueSuodatin.appendChild(opt);
            });

            joukkueSuodatin.value = joukkueet.includes(valittu) ? valittu : "";
        }
    }

    function paivita() {
        if (virhe && kaikki.length === 0) return;

        paivitaJoukkueet();

        const hakusana = hakukentta ? hakukentta.value.toLowerCase() : "";
        const valittuJoukkue = joukkueSuodatin ? joukkueSuodatin.value : "";

        const naytettavat = kaikki.filter(function (ottelu) {
            const teksti = [ottelu.team, ottelu.opponent, ottelu.venue].join(" ").toLowerCase();
            const hakusanaOsuu = teksti.includes(hakusana);
            const joukkueOsuu = !valittuJoukkue || ottelu.team === valittuJoukkue;
            return hakusanaOsuu && joukkueOsuu;
        });

        lista.textContent = "";
        naytettavat.forEach(function (ottelu) {
            lista.appendChild(luoKortti(ottelu));
        });

        if (kaikki.length === 0 && !seuraava) {
            tila.textContent = "Otteluita ei löytynyt.";
        } else if (naytettavat.length === 0) {
            tila.textContent = "Haulla ei löytynyt mitään ladatuista otteluista.";
        } else {
            tila.textContent = "Näytetään " + naytettavat.length + " / " + kokonaismaara + ".";
        }

        tila.className = "";
        lisaaNappi.textContent = "Näytä lisää";
        lisaaNappi.hidden = seuraava === null;
    }

    async function lataa(cursor) {
        lista.setAttribute("aria-busy", "true");
        lisaaNappi.setAttribute("aria-disabled", "true");
        tila.textContent = "Ladataan otteluita…";
        tila.className = "";
        try {
            const sivu = await haeUudelleenyrityksella(rakennaOsoite(cursor), tila);
            kaikki = kaikki.concat(sivu.items ?? []);
            seuraava = sivu.next ?? null;
            kokonaismaara = sivu.total ?? kaikki.length;
            virhe = false;
            paivita();
        } catch (virheObj) {
            virhe = true;
            tila.textContent = "Otteluita ei voitu ladata. Tarkista yhteys ja yritä uudelleen.";
            tila.className = "virhe";
            lisaaNappi.textContent = "Yritä uudelleen";
            lisaaNappi.hidden = false;
        } finally {
            lista.removeAttribute("aria-busy");
            lisaaNappi.removeAttribute("aria-disabled");
        }
    }

    lisaaNappi.addEventListener("click", async function () {
        if (lisaaNappi.getAttribute("aria-disabled") === "true") return;
        const ennen = lista.querySelectorAll("article").length;
        await lataa(seuraava);
        const uusi = lista.querySelectorAll("article")[ennen];
        if (lisaaNappi.hidden && uusi) {
            uusi.tabIndex = -1;
            uusi.focus();
        }
    });

    if (hakukentta) {
        hakukentta.addEventListener("input", paivita);
    }

    if (joukkueSuodatin) {
        joukkueSuodatin.addEventListener("change", function () {
            localStorage.setItem("joukkueSuodatin", joukkueSuodatin.value);
            paivita();
        });
    }

    lataa(null);
}

const asiakasTiedot = document.getElementById("asiakas-tiedot");

async function lataaAsiakas() {
    asiakasTiedot.className = "";
    asiakasTiedot.textContent = "Ladataan seuran tietoja…";
    const url = new URL(API + "/customer");
    url.searchParams.set("customer", ASIAKAS);
    url.searchParams.set("lang", "fi");
    try {
        const data = await haeUudelleenyrityksella(url, asiakasTiedot);
        document.getElementById("asiakas-otsikko").textContent = data.company ?? "Seura";
        const rivit = [];
        if (data.town) rivit.push(data.town);
        (data.hours ?? []).forEach(function (h) {
            rivit.push(h.days + " " + h.open + "–" + h.close);
        });
        asiakasTiedot.textContent = rivit.join(" · ") || "Seuran tietoja ei ole saatavilla.";
    } catch (virheObj) {
        asiakasTiedot.className = "virhe";
        asiakasTiedot.textContent = "Seuran tietoja ei voitu ladata. ";
        const nappi = document.createElement("button");
        nappi.type = "button";
        nappi.textContent = "Yritä uudelleen";
        nappi.addEventListener("click", lataaAsiakas);
        asiakasTiedot.appendChild(nappi);
    }
}

if (asiakasTiedot) {
    lataaAsiakas();
}

const lomake = document.getElementById("ilmoittautumislomake");
const msg = document.getElementById("message");
const etunimi = document.getElementById("fname");
const puuttuvaEtunimi = document.getElementById("fname-virhe");
const sukunimi = document.getElementById("lname");
const puuttuvaSukunimi = document.getElementById("lname-virhe");
const sahkoposti = document.getElementById("email");
const puuttuvaSahkoposti = document.getElementById("email-virhe");
const joukkue = document.getElementById("joukkue");
const puuttuvaJoukkue = document.getElementById("joukkue-virhe");

if (lomake) {
    lomake.addEventListener("submit", function (event) {
        event.preventDefault();
        msg.textContent = "";
        puuttuvaEtunimi.textContent = "";
        puuttuvaSukunimi.textContent = "";
        puuttuvaSahkoposti.textContent = "";
        puuttuvaJoukkue.textContent = "";

        etunimi.removeAttribute("aria-invalid");
        sukunimi.removeAttribute("aria-invalid");
        sahkoposti.removeAttribute("aria-invalid");
        joukkue.removeAttribute("aria-invalid");

        if (etunimi.value.trim() === "") {
            puuttuvaEtunimi.textContent = "Etunimi puuttuu";
            etunimi.setAttribute("aria-invalid", "true");
            etunimi.focus();
            msg.className = "virhe";
            return;
        }
        if (sukunimi.value.trim() === "") {
            puuttuvaSukunimi.textContent = "Sukunimi puuttuu";
            sukunimi.setAttribute("aria-invalid", "true");
            sukunimi.focus();
            msg.className = "virhe";
            return;
        }
        if (sahkoposti.value.trim() === "") {
            puuttuvaSahkoposti.textContent = "Sähköposti puuttuu";
            sahkoposti.setAttribute("aria-invalid", "true");
            sahkoposti.focus();
            msg.className = "virhe";
            return;
        }
        if (!sahkoposti.value.includes("@") || !sahkoposti.value.includes(".")) {
            puuttuvaSahkoposti.textContent = "Sähköposti osoitteesta puuttuu @ tai . ";
            sahkoposti.setAttribute("aria-invalid", "true");
            sahkoposti.focus();
            msg.className = "virhe";
            return;
        }
        if (joukkue.value.trim() === "") {
            puuttuvaJoukkue.textContent = "Joukkue pitää valita";
            joukkue.setAttribute("aria-invalid", "true");
            joukkue.focus();
            msg.className = "virhe";
            return;
        }
        msg.textContent = `Pyyntö on valmis, ${etunimi.value.trim()} ${sukunimi.value.trim()}. Huomaa: tietoja ei vielä lähetetä eteenpäin.`;
        msg.className = "onnistui";
        localStorage.setItem("ilmoittautunut", etunimi.value.trim());
    });
}

const tallennettu = localStorage.getItem("ilmoittautunut");

if (tallennettu && msg) {
    msg.textContent = "Tervetuloa takaisin, " + tallennettu;
    msg.className = "onnistui";
}