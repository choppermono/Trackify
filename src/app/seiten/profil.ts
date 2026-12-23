import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { tagesziel } from '../lib/rechnen';
import { Profil as ProfilDaten } from '../lib/typen';
import { TagebuchService } from '../tagebuch.service';

// Die Profilseite: Körperdaten eingeben. Daraus rechnet die App das Tagesziel.
// "Profil as ProfilDaten": Der Typ heisst auch Profil, darum geben wir ihm hier einen anderen Namen.
@Component({
  selector: 'app-profil',
  imports: [FormsModule], // für [(ngModel)] und (ngSubmit) im Formular
  templateUrl: './profil.html',
})
export class Profil {
  private readonly tagebuch = inject(TagebuchService);
  private readonly router = inject(Router);

  // Die Auswahl für die Aktivität. Der Faktor wird mit dem Grundumsatz multipliziert.
  readonly aktivitaeten = [
    { faktor: 1.2, text: 'Sitzend, kaum Bewegung' },
    { faktor: 1.375, text: 'Leicht aktiv, 1–3 Mal Sport pro Woche' },
    { faktor: 1.55, text: 'Aktiv, 3–5 Mal Sport pro Woche' },
    { faktor: 1.725, text: 'Sehr aktiv, 6–7 Mal Sport pro Woche' },
    { faktor: 1.9, text: 'Extrem aktiv, körperliche Arbeit und Sport' },
  ];

  // Die Werte im Formular. Ist schon ein Profil gespeichert, starten wir mit einer Kopie davon
  // ("..." kopiert das Objekt). Sonst starten wir mit Beispielwerten.
  daten: ProfilDaten = { ...(this.tagebuch.profil() ?? this.beispiel()) };

  // Ein "get" wird wie ein Feld gelesen, aber jedes Mal neu ausgerechnet.
  // So zeigt die Seite das Tagesziel schon während des Tippens an.
  get vorschau(): number {
    return tagesziel(this.daten);
  }

  // Speichert das Profil im Service und wechselt auf "Heute".
  speichern() {
    this.tagebuch.profilSpeichern({ ...this.daten });
    this.router.navigateByUrl('/');
  }

  private beispiel(): ProfilDaten {
    return {
      geschlecht: 'm',
      alter: 17,
      gewichtKg: 70,
      groesseCm: 175,
      aktivitaet: 1.55,
      ziel: 'halten',
    };
  }
}
