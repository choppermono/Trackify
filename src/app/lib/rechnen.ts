// Der Rechenkern der App. Hier steht nur Mathematik, kein Angular.
// Jede Funktion bekommt Werte hinein und gibt ein Resultat zurück.
import { Eintrag, Naehrwerte, Profil } from './typen';

// Grundumsatz: So viele Kalorien verbraucht der Körper in völliger Ruhe.
// Formel nach Mifflin-St Jeor (1990), die heute meistverwendete Formel dafür.
export function grundumsatz(profil: Profil): number {
  const basis = 10 * profil.gewichtKg + 6.25 * profil.groesseCm - 5 * profil.alter;
  // Männer bekommen +5, Frauen -161. So steht es in der Formel.
  return profil.geschlecht === 'm' ? basis + 5 : basis - 161;
}

// Tagesziel: Grundumsatz mal Aktivität ergibt den Tagesverbrauch.
// Wer abnehmen will, isst 500 kcal weniger. Wer aufbauen will, 500 kcal mehr.
export function tagesziel(profil: Profil): number {
  const verbrauch = grundumsatz(profil) * profil.aktivitaet;
  let anpassung = 0;
  if (profil.ziel === 'abnehmen') anpassung = -500;
  if (profil.ziel === 'aufbauen') anpassung = 500;
  // Math.round rundet auf eine ganze Zahl.
  return Math.round(verbrauch + anpassung);
}

// Rechnet die Werte pro 100 g auf die gegessene Menge um (Dreisatz).
// Beispiel: 50 g eines Produkts mit 400 kcal pro 100 g → 400 * 50 / 100 = 200 kcal.
export function fuerMenge(pro100g: Naehrwerte, gramm: number): Naehrwerte {
  const faktor = gramm / 100;
  return {
    kcal: Math.round(pro100g.kcal * faktor),
    proteinG: Math.round(pro100g.proteinG * faktor),
    fettG: Math.round(pro100g.fettG * faktor),
    kohlenhydrateG: Math.round(pro100g.kohlenhydrateG * faktor),
  };
}

// Zählt alle Einträge eines Tages zusammen.
// Startwert ist überall 0. Die Schleife addiert jeden Eintrag dazu.
export function summe(eintraege: Eintrag[]): Naehrwerte {
  const total = { kcal: 0, proteinG: 0, fettG: 0, kohlenhydrateG: 0 };
  for (const eintrag of eintraege) {
    total.kcal += eintrag.kcal;
    total.proteinG += eintrag.proteinG;
    total.fettG += eintrag.fettG;
    total.kohlenhydrateG += eintrag.kohlenhydrateG;
  }
  return total;
}
