import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

// Das Coming-soon-Schild für Teile, die es nur in der Vollversion gibt.
// Eine einzige Seite für alle: Titel und Text kommen aus "data" in app.routes.ts.
@Component({
  selector: 'app-bald',
  imports: [RouterLink],
  template: `
    <section class="seite">
      <p class="rubrik">Coming soon</p>
      <h1>{{ titel }}</h1>
      <div class="karte bald-karte">
        <p>{{ text }}</p>
        <p class="leise">
          Diesen Teil bauen wir gerade aus. In dieser Fassung zählt der Kern: scannen, rechnen,
          Kalorien zählen.
        </p>
      </div>
      <a class="knopf" routerLink="/">Zurück zu Heute</a>
    </section>
  `,
})
export class Bald {
  // ActivatedRoute ist die Route, die gerade offen ist. snapshot.data ist ihr "data"-Objekt.
  private readonly route = inject(ActivatedRoute);
  readonly titel = this.route.snapshot.data['titel'];
  readonly text = this.route.snapshot.data['text'];
}
