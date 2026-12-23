// Die Datentypen der App. Ein "interface" beschreibt, welche Felder ein Objekt hat.
// TypeScript prüft damit schon beim Programmieren, ob wir ein Feld vergessen oder falsch schreiben.

// Die Körperdaten, die man auf der Profilseite eingibt.
export interface Profil {
  geschlecht: 'm' | 'w'; // nur diese zwei Werte sind erlaubt
  alter: number; // in Jahren
  gewichtKg: number;
  groesseCm: number;
  aktivitaet: number; // Faktor von 1.2 (sitzend) bis 1.9 (sehr aktiv)
  ziel: 'abnehmen' | 'halten' | 'aufbauen';
}

// Die vier Nährwerte, mit denen wir rechnen.
export interface Naehrwerte {
  kcal: number;
  proteinG: number;
  fettG: number;
  kohlenhydrateG: number;
}

// Ein Produkt, wie es von Open Food Facts zurückkommt. Die Werte gelten pro 100 g.
export interface Produkt {
  barcode: string;
  name: string;
  marke: string;
  pro100g: Naehrwerte;
}

// Ein Eintrag im Tagebuch: ein Produkt, das man gegessen hat.
// "extends Naehrwerte" heisst: Ein Eintrag hat alle Felder von Naehrwerte und dazu noch diese.
// Die Nährwerte sind hier schon für die gegessene Menge ausgerechnet, nicht pro 100 g.
export interface Eintrag extends Naehrwerte {
  id: number; // eindeutige Nummer, damit man genau diesen Eintrag löschen kann
  datum: string; // z. B. "Fri Dec 18 2026"
  name: string;
  gramm: number;
}
