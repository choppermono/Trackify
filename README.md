# Trackify Barebones (Angular)

Fitness-Webapp für das Modul **IPT 4.1 Webentwicklung II** am BBZW Luzern.
Diese Fassung ist bewusst klein: **Barcode scannen, Produkt bei Open Food Facts
holen, Kalorien rechnen und zählen.** Alles andere (Training, Rang, Verlauf,
Live-Kamera, Makro-Ziele) zeigt ein Coming-soon-Schild. Die Vollversion liegt
auf dem Branch `main`.

## Starten

```bash
npm install
npm start
```

## Ablauf in der App

1. **Profil**: Körperdaten eingeben → die App rechnet das Tagesziel in kcal.
2. **Scannen**: Foto vom Barcode aufnehmen oder Ziffern eintippen → Open Food
   Facts liefert Name und Nährwerte pro 100 g → Menge in Gramm eingeben →
   hinzufügen.
3. **Heute**: Ziel, gegessen, übrig, Liste der Einträge mit Löschen.

## Lese-Reihenfolge für das Gespräch

| #   | Datei                                         | Was drinsteht                                               |
| --- | --------------------------------------------- | ----------------------------------------------------------- |
| 1   | `src/app/lib/typen.ts`                        | Wie unsere Daten aussehen: Profil, Produkt, Eintrag         |
| 2   | `src/app/lib/rechnen.ts`                      | Grundumsatz (Mifflin-St Jeor), Tagesziel, Dreisatz, Summe   |
| 3   | `src/app/lib/openfoodfacts.ts`                | `fetch` an die API, Antwort prüfen, in unser Format bringen |
| 4   | `src/app/lib/barcode.ts`                      | Barcode aus einem Foto lesen                                |
| 5   | `src/app/tagebuch.service.ts`                 | Signals, computed, Speichern im `localStorage`              |
| 6   | `src/app/seiten/scan.ts` + `.html`            | Zustände der Scan-Seite, try/catch, `@switch`               |
| 7   | `src/app/seiten/heute.ts` + `.html`           | Anzeige, `@if`, `@for`, Balken                              |
| 8   | `src/app/seiten/profil.ts` + `.html`          | Formular mit `ngModel` und Validierung                      |
| 9   | `src/app/app.routes.ts`, `app.ts`, `app.html` | Router, Navigation, Coming-soon-Seiten                      |

`lib/` enthält nur TypeScript ohne Angular. Angular kommt erst im Service und
in den Seiten dazu.

## Technik

| Thema     | Lösung                                                                 |
| --------- | ---------------------------------------------------------------------- |
| Framework | Angular, Standalone-Komponenten                                        |
| Zustand   | Signals im `TagebuchService`                                           |
| Formulare | `ngModel` aus `FormsModule`                                            |
| Daten     | `localStorage`, Schlüssel `trackify-barebones`                         |
| API       | Open Food Facts über `fetch`                                           |
| Barcode   | `barcode-detector` (zxing-wasm), liest EAN-13 und EAN-8 aus einem Foto |
| Aussehen  | eine Datei: `src/style.css`                                            |
