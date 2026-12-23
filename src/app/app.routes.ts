import { Routes } from '@angular/router';
import { Bald } from './seiten/bald';
import { Heute } from './seiten/heute';
import { Profil } from './seiten/profil';
import { Scan } from './seiten/scan';

// Welche Adresse zeigt welche Seite? Jede Route ist ein Bildschirm der App.
// "title" steht oben im Browser-Tab.
export const routes: Routes = [
  { path: '', component: Heute, title: 'Heute · Trackify' },
  { path: 'scan', component: Scan, title: 'Scannen · Trackify' },
  { path: 'profil', component: Profil, title: 'Profil · Trackify' },

  // Diese Teile gibt es in der Vollversion. Hier zeigen sie ein Coming-soon-Schild.
  // "data" gibt der Seite Bald den Titel und den Text mit.
  {
    path: 'training',
    component: Bald,
    title: 'Training · Trackify',
    data: { titel: 'Training', text: 'Eigenes Lifting-Programm mit Sätzen und Gewichten.' },
  },
  {
    path: 'rang',
    component: Bald,
    title: 'Rang · Trackify',
    data: { titel: 'Rang', text: 'Ein Rang pro Übung, berechnet aus deinen besten Sätzen.' },
  },
  {
    path: 'verlauf',
    component: Bald,
    title: 'Verlauf · Trackify',
    data: { titel: 'Verlauf', text: 'Frühere Tage ansehen und vergleichen.' },
  },

  // Jede unbekannte Adresse führt zurück auf die Startseite.
  { path: '**', redirectTo: '' },
];
