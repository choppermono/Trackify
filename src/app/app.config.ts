import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

// Grundeinstellungen der App. main.ts gibt sie beim Start mit.
// provideRouter schaltet den Router ein: Er zeigt je nach Adresse die passende Seite.
export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes)],
};
