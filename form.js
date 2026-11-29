const harjoitukset = [
    {
        joukkue: "Juniorit",
        paiva: "Tiistai",
        aika: "17:00–18:30"
    },
    {
        joukkue: "Miehet",
        paiva: "Keskiviikko",
        aika: "19:00–20:30"
    },
    {
        joukkue: "Naiset",
        paiva: "Torstai",
        aika: "18:00–19:30"
    }
];
const lista = document.getElementById("harjoituslista");
const tila = document.getElementById("tila");

function naytaLista(taulukko) {
    lista.innerHTML = "";   
    tila.textContent = "Näytetään " + taulukko.length + " / " + harjoitukset.length;

    if (taulukko.length === 0) {
        const p = document.createElement("p");
        p.textContent = "Ei tuloksia.";
        lista.appendChild(p);
    }
    


    taulukko.forEach(function (harjoitus) {
        const p = document.createElement("p");
        p.textContent = harjoitus.joukkue + " - " + harjoitus.paiva + " " + harjoitus.aika;
        lista.appendChild(p);

    });
}
if (lista) {
    naytaLista(harjoitukset);
}

const hakukentta = document.getElementById("haku");


if (hakukentta){
hakukentta.addEventListener("input", function () {
    const hakusana = hakukentta.value.toLowerCase();

    const tulokset = harjoitukset.filter(function (harjoitus) {

        return harjoitus.joukkue.toLowerCase().includes(hakusana);
    });

    naytaLista(tulokset)
});
}


const lomake = document.getElementById("ilmoittautumislomake");
const msg = document.getElementById("message");
const etunimi = document.getElementById("fname");
const puuttuvaEtunimi = document.getElementById("fname-virhe");
const sukunimi = document.getElementById("lname");
const puuttuvaSukunimi = document.getElementById("lname-virhe");
const sahkoposti = document.getElementById("email");
const puuttuvaSahkoposti = document.getElementById("email-virhe")
const joukkue = document.getElementById("joukkue");
const puuttuvaJoukkue = document.getElementById("joukkue-virhe")

if (lomake){
lomake.addEventListener("submit", function (event) {
    event.preventDefault();
    msg.textContent = "";
    puuttuvaEtunimi.textContent = "";
    puuttuvaSukunimi.textContent = "";
    puuttuvaSahkoposti.textContent ="";
    puuttuvaJoukkue.textContent = "";

    etunimi.removeAttribute('aria-invalid');
    sukunimi.removeAttribute('aria-invalid');
    sahkoposti.removeAttribute('aria-invalid');
    joukkue.removeAttribute('aria-invalid');


    if (etunimi.value.trim() === "") {
    puuttuvaEtunimi.textContent = "Etunimi puuttuu";
    etunimi.setAttribute('aria-invalid', 'true');
    etunimi.focus();
    msg.className = "virhe";
    return;
}
    if (sukunimi.value.trim() === "") {
    puuttuvaSukunimi.textContent = "Sukunimi puuttuu";
    sukunimi.setAttribute('aria-invalid', 'true');
    sukunimi.focus();
    msg.className = "virhe"
    return;
    }
    if (sahkoposti.value.trim() === "") {
        puuttuvaSahkoposti.textContent = "Sähköposti puuttuu";
        sahkoposti.setAttribute('aria-invalid', 'true');
        sahkoposti.focus();
        msg.className = "virhe"
        return;

    }
    if (!sahkoposti.value.includes("@",) || !sahkoposti.value.includes(".")) {
        puuttuvaSahkoposti.textContent = "Sähköposti osoitteesta puuttuu @ tai . ";
        sahkoposti.setAttribute('aria-invalid', 'true');
        sahkoposti.focus();
        msg.className = "virhe"
        return;
    }
    if (joukkue.value.trim() === "") {
        puuttuvaJoukkue.textContent = "Joukkue pitää valita";
        joukkue.setAttribute('aria-invalid', 'true');
        joukkue.focus();
        msg.className = "virhe"
        return;
    }
    msg.textContent = `Kiitos ${etunimi.value.trim()} ${sukunimi.value.trim()} ilmoittautumisestasi!`;
    msg.className = "onnistui"
    localStorage.setItem("ilmoittautunut", etunimi.value.trim());
});
}

const tallennettu = localStorage.getItem("ilmoittautunut");

if (tallennettu && msg) {
    msg.textContent = "Tervetuloa takaisin, " + tallennettu;
    msg.className = "onnistui"
}