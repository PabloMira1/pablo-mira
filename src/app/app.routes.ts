import { Routes } from '@angular/router';
import { CatsPage } from './pages/cats-page/cats-page';
import { GymPage } from './pages/gym-page/gym-page';
import { HomePage } from './pages/home-page/home-page';
import { WalksPage } from './pages/walks-page/walks-page';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: HomePage },
  { path: 'gym', component: GymPage },
  { path: 'walks', component: WalksPage },
  { path: 'cats', component: CatsPage }
];
