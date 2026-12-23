import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

// Die Hauptkomponente: der Rahmen um jede Seite, mit Kopf oben und Navigation unten.
// @Component macht aus der Klasse einen Baustein der Oberfläche.
// "imports" listet die Angular-Bausteine, die im HTML dieser Komponente vorkommen.
@Component({
  selector: 'app-root', // ersetzt <app-root> in index.html
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
})
export class App {
  // Die Links der unteren Leiste. "bald" markiert Seiten, die erst ein Coming-soon-Schild zeigen.
  readonly links = [
    { name: 'Heute', pfad: '/', bald: false },
    { name: 'Scannen', pfad: '/scan', bald: false },
    { name: 'Profil', pfad: '/profil', bald: false },
    { name: 'Training', pfad: '/training', bald: true },
    { name: 'Rang', pfad: '/rang', bald: true },
  ];
}
