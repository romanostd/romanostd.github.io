import { Routes } from '@angular/router';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: Home, data: { lang: 'en' } },
  { path: 'pt', component: Home, data: { lang: 'pt' } },
  { path: '**', redirectTo: '' },
];
