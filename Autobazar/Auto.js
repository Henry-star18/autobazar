export default class Auto {
    constructor(znacka, model, rok, cena, palivo = "", najezd = "") {
      this.znacka = znacka;
      this.model = model;
      this.rok = rok;
      this.cena = cena;
      this.palivo = palivo;
      this.najezd = najezd;
    }
  
    popis() {
      return `${this.znacka} ${this.model} (${this.rok})`;
    }
  
    cenaSCZK() {
      return `${this.cena.toLocaleString("cs-CZ")} Kč`;
    }
    slevaCena(procenta) {
      return Math.round(this.cena * (1 - procenta / 100));
    }
  }
  