import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { barcodeAusFoto } from '../lib/barcode';
import { produktLaden } from '../lib/openfoodfacts';
import { fuerMenge } from '../lib/rechnen';
import { Produkt } from '../lib/typen';
import { TagebuchService } from '../tagebuch.service';

// Die Scan-Seite: Foto aufnehmen oder Barcode eintippen, Produkt suchen, Menge eingeben, hinzufügen.
@Component({
  selector: 'app-scan',
  imports: [FormsModule], // FormsModule brauchen wir für [(ngModel)] in den Eingabefeldern
  templateUrl: './scan.html',
})
export class Scan {
  private readonly tagebuch = inject(TagebuchService);
  private readonly router = inject(Router);

  // In welchem Zustand ist die Seite gerade? Danach richtet sich, was das HTML anzeigt.
  readonly zustand = signal<
    'bereit' | 'sucht' | 'gefunden' | 'unbekannt' | 'kein_barcode' | 'fehler'
  >('bereit');
  readonly barcode = signal(''); // was im Barcode-Feld steht
  readonly produkt = signal<Produkt | null>(null); // das gefundene Produkt
  readonly gramm = signal(100); // die Menge, vorausgefüllt mit 100 g

  // Die Nährwerte für die eingegebene Menge. Rechnet sich neu, sobald man die Gramm ändert.
  readonly vorschau = computed(() => {
    const produkt = this.produkt();
    return produkt ? fuerMenge(produkt.pro100g, this.gramm()) : null;
  });

  // Wird aufgerufen, wenn man ein Foto aufgenommen oder ausgewählt hat.
  async fotoGewaehlt(ereignis: Event) {
    // Das Foto steckt im Eingabefeld, das das Ereignis ausgelöst hat.
    const feld = ereignis.target as HTMLInputElement;
    const foto = feld.files?.[0];
    if (!foto) return; // abgebrochen, kein Foto
    this.zustand.set('sucht');
    const code = await barcodeAusFoto(foto);
    if (code) {
      this.barcode.set(code); // den erkannten Code ins Feld schreiben
      await this.suchen();
    } else {
      this.zustand.set('kein_barcode');
    }
  }

  // Sucht den Barcode bei Open Food Facts.
  async suchen() {
    this.produkt.set(null);
    this.zustand.set('sucht');
    // try/catch: Geht beim Laden etwas schief (z. B. kein Internet), landen wir in catch.
    try {
      const produkt = await produktLaden(this.barcode());
      if (produkt) {
        this.produkt.set(produkt);
        this.zustand.set('gefunden');
      } else {
        this.zustand.set('unbekannt');
      }
    } catch {
      this.zustand.set('fehler');
    }
  }

  // Speichert das Produkt mit der Menge im Tagebuch und wechselt zurück auf "Heute".
  hinzufuegen() {
    const produkt = this.produkt();
    if (!produkt || this.gramm() <= 0) return;
    this.tagebuch.eintragHinzufuegen(produkt, this.gramm());
    this.router.navigateByUrl('/');
  }
}
