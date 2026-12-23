import { computed, Injectable, signal } from '@angular/core';
import { fuerMenge, summe, tagesziel } from './lib/rechnen';
import { Eintrag, Produkt, Profil } from './lib/typen';

// Unter diesem Namen liegen unsere Daten im Browser (localStorage).
const schluessel = 'trackify-barebones';

// Das heutige Datum als Text, z. B. "Fri Dec 18 2026". Damit erkennen wir heutige Einträge.
function heute(): string {
  return new Date().toDateString();
}

// Der Service hält alle Daten der App: das Profil und die Einträge.
// "providedIn: 'root'" heisst: Es gibt ihn nur einmal, und alle Seiten teilen ihn.
// Darum sieht die Seite "Heute" sofort, was die Seite "Scannen" hinzugefügt hat.
@Injectable({ providedIn: 'root' })
export class TagebuchService {
  // Ein signal ist ein Wert, den Angular beobachtet.
  // Ändert er sich, aktualisiert Angular automatisch alles, was ihn anzeigt.
  readonly profil = signal<Profil | null>(null);
  readonly eintraege = signal<Eintrag[]>([]);

  // computed = ein Wert, der aus anderen Signals berechnet wird.
  // Er rechnet sich selbst neu, sobald sich profil oder eintraege ändern.
  readonly heutigeEintraege = computed(() =>
    this.eintraege().filter((eintrag) => eintrag.datum === heute()),
  );
  readonly gegessen = computed(() => summe(this.heutigeEintraege()));
  readonly ziel = computed(() => {
    const profil = this.profil();
    return profil ? tagesziel(profil) : null; // ohne Profil gibt es noch kein Ziel
  });

  // Der constructor läuft einmal beim Start der App: gespeicherte Daten laden.
  constructor() {
    const text = localStorage.getItem(schluessel);
    if (!text) return; // noch nie gespeichert: mit leeren Daten starten
    try {
      // JSON.parse macht aus dem gespeicherten Text wieder ein Objekt.
      const daten = JSON.parse(text);
      this.profil.set(daten.profil ?? null);
      this.eintraege.set(daten.eintraege ?? []);
    } catch {
      // Ist der gespeicherte Text kaputt, starten wir einfach mit leeren Daten.
    }
  }

  profilSpeichern(profil: Profil) {
    this.profil.set(profil);
    this.speichern();
  }

  // Rechnet die Nährwerte für die gegessene Menge aus und hängt den Eintrag an die Liste.
  eintragHinzufuegen(produkt: Produkt, gramm: number) {
    const eintrag: Eintrag = {
      id: Date.now(), // die aktuelle Zeit in Millisekunden ist praktisch immer eindeutig
      datum: heute(),
      name: produkt.name,
      gramm: gramm,
      ...fuerMenge(produkt.pro100g, gramm), // "..." kopiert kcal, proteinG usw. hier hinein
    };
    // update bekommt die alte Liste und gibt eine neue zurück: alte Einträge plus der neue.
    this.eintraege.update((liste) => [...liste, eintrag]);
    this.speichern();
  }

  // filter behält alle Einträge ausser dem mit dieser id.
  eintragLoeschen(id: number) {
    this.eintraege.update((liste) => liste.filter((eintrag) => eintrag.id !== id));
    this.speichern();
  }

  // Schreibt alles als JSON-Text in den localStorage. Der bleibt auch nach dem Neuladen erhalten.
  private speichern() {
    const daten = { profil: this.profil(), eintraege: this.eintraege() };
    localStorage.setItem(schluessel, JSON.stringify(daten));
  }
}
