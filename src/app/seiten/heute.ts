import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TagebuchService } from '../tagebuch.service';

// Startseite: zeigt das Tagesziel, was man heute gegessen hat und was noch übrig ist.
@Component({
  selector: 'app-heute',
  imports: [RouterLink],
  templateUrl: './heute.html',
})
export class Heute {
  // inject holt den TagebuchService. Alle Daten kommen von dort.
  readonly tagebuch = inject(TagebuchService);

  // Wie viele Kalorien sind heute noch übrig? Ziel minus gegessen.
  readonly uebrig = computed(() => (this.tagebuch.ziel() ?? 0) - this.tagebuch.gegessen().kcal);

  // Wie viel Prozent des Ziels sind gegessen? Für die Breite des roten Balkens.
  // Math.min sorgt dafür, dass der Balken nie über 100 % hinausläuft.
  readonly prozent = computed(() => {
    const ziel = this.tagebuch.ziel();
    if (!ziel) return 0;
    return Math.min(100, (this.tagebuch.gegessen().kcal / ziel) * 100);
  });
}
