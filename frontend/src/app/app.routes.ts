import { Routes } from '@angular/router';
import { History } from './history';
import { Simulator } from './simulator';

export const routes: Routes = [
  { path: '', component: Simulator },
  { path: 'historial', component: History },
  { path: '**', redirectTo: '' },
];
