import { registerLocaleData } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import localeCo from '@angular/common/locales/es-CO';
import { ApplicationConfig, LOCALE_ID } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

registerLocaleData(localeCo);

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes), provideHttpClient(), { provide: LOCALE_ID, useValue: 'es-CO' }],
};
