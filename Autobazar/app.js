import Auto from "./Auto.js";
import Autobazar from "./Autobazar.js";

const autobazar = new Autobazar();

const form = document.getElementById("form");
const seznam = document.getElementById("seznam");
const souhrn = document.getElementById("souhrn");
const chyba = document.getElementById("chyba");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  chyba.textContent = "";

  const znacka = form.znacka.value.trim();
  const model = form.model.value.trim();
  const rok = Number(form.rok.value);
  const cena = Number(form.cena.value);

  const aktualniRok = new Date().getFullYear();

  if (!znacka || !model) {
    chyba.textContent = "Značka a model nesmí být prázdné.";
    return;
  }

  if (rok < 1980 || rok > aktualniRok) {
    chyba.textContent = "Neplatný rok výroby.";
    return;
  }

  if (cena <= 0) {
    chyba.textContent = "Cena musí být kladné číslo.";
    return;
  }

  const auto = new Auto(znacka, model, rok, cena);
  autobazar.pridatAuto(auto);

  form.reset();
  vykresli();
});

function vykresli() {
  seznam.innerHTML = "";

  autobazar.auta.forEach((auto, index) => {
    const li = document.createElement("li");
    const sleva = 10;

li.innerHTML = `
  ${auto.popis()}<br>
  Cena: ${auto.cenaSCZK()}<br>
  Cena po slevě (${sleva} %): ${auto.slevaCena(sleva).toLocaleString("cs-CZ")} Kč
  <button>Smazat</button>
const sleva = 10;
    `;
    li.querySelector("button").onclick = () => {
      autobazar.smazatAuto(index);
      vykresli();
    };
    seznam.appendChild(li);
  });

  souhrn.textContent = `Počet aut: ${autobazar.auta.length} | Průměrná cena: ${autobazar.prumernaCena()} Kč`;
}
