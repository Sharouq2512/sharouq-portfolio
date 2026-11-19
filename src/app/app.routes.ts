import { Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home';
import { ProjectDetailsComponent } from './pages/project-details/project-details';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'projects/:id',
    component: ProjectDetailsComponent,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
