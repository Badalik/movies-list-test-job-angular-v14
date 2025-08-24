import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { MoviePageComponent } from '@movies/pages/movie-page';
import { MoviesListPageComponent } from '@movies/pages/movies-list-page';

import { LayoutComponent } from './modules/layout/components/layout';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: 'movies',
        component: MoviesListPageComponent,
      },
      {
        path: 'movies/:id',
        component: MoviePageComponent,
      },
      { path: '', redirectTo: 'movies', pathMatch: 'full' },
    ],
  },
  { path: '**', redirectTo: '', pathMatch: 'full'  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
