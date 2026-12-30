import { Routes } from '@angular/router';
import { Angebote } from './seiten/angebote';
import { Datenschutz } from './seiten/datenschutz';
import { Impressum } from './seiten/impressum';
import { Netzwerk } from './seiten/netzwerk';
import { Start } from './seiten/start';
import { UeberMich } from './seiten/ueber-mich';
import { Unternehmen } from './seiten/unternehmen';

export const routes: Routes = [
  { path: '', component: Start, title: 'Heike Krauß | Ganzheitliche Begleitung' },
  { path: 'ueber-mich', component: UeberMich, title: 'Über mich | Heike Krauß' },
  { path: 'angebote', component: Angebote, title: 'Begleitung für Frauen | Heike Krauß' },
  { path: 'unternehmen', component: Unternehmen, title: 'Für Unternehmen | Heike Krauß' },
  { path: 'netzwerk', component: Netzwerk, title: 'Netzwerk | Heike Krauß' },
  { path: 'impressum', component: Impressum, title: 'Impressum | Heike Krauß' },
  { path: 'datenschutz', component: Datenschutz, title: 'Datenschutzinformation | Heike Krauß' },
  { path: '**', redirectTo: '' },
];
