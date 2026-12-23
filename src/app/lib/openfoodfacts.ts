// Holt Produktdaten von Open Food Facts, einer freien Online-Datenbank für Lebensmittel.
// Wir schicken einen Barcode und bekommen Name und Nährwerte zurück.
// Dokumentation: https://openfoodfacts.github.io/openfoodfacts-server/api/
import { Produkt } from './typen';

// "fields" sagt der API, welche Felder wir brauchen. So bleibt die Antwort klein.
const adresse = 'https://world.openfoodfacts.org/api/v2/product/';
const felder = '?fields=product_name,brands,nutriments';

// Gibt das Produkt zurück, oder null, wenn Open Food Facts den Barcode nicht kennt.
// Ist das Internet weg, wirft fetch einen Fehler. Den fängt die Scan-Seite mit try/catch ab.
// "async" heisst: Die Funktion wartet auf das Internet, ohne die Seite einzufrieren.
export async function produktLaden(barcode: string): Promise<Produkt | null> {
  // fetch schickt die Anfrage. "await" wartet, bis die Antwort da ist.
  const antwort = await fetch(adresse + barcode + felder);

  // HTTP-Status 404 heisst: Diesen Barcode gibt es in der Datenbank nicht.
  if (antwort.status === 404) return null;
  // Jeder andere Fehler (z. B. 503 = Server überlastet) wird als Fehler weitergegeben.
  if (!antwort.ok) throw new Error('Open Food Facts antwortet mit HTTP ' + antwort.status);

  // Die Antwort ist Text im JSON-Format. .json() macht daraus ein JavaScript-Objekt.
  const daten = await antwort.json();
  // Open Food Facts schreibt selbst hinein, ob es das Produkt gefunden hat: 1 = ja.
  if (daten.status !== 1) return null;

  // Die Nährwerte stehen unter "nutriments" mit englischen Namen.
  // "?? 0" heisst: Fehlt ein Wert, nehmen wir 0.
  const werte = daten.product.nutriments ?? {};
  return {
    barcode: barcode,
    name: daten.product.product_name || 'Produkt ohne Namen',
    marke: daten.product.brands || '',
    pro100g: {
      kcal: werte['energy-kcal_100g'] ?? 0,
      proteinG: werte['proteins_100g'] ?? 0,
      fettG: werte['fat_100g'] ?? 0,
      kohlenhydrateG: werte['carbohydrates_100g'] ?? 0,
    },
  };
}
