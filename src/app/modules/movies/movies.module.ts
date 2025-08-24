import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

import { AddMovieComponent } from '@movies/components/add-movie';
import { MovieComponent } from '@movies/components/movie';
import { MoviesListComponent } from '@movies/components/movies-list';

import { SharedModule } from '@shared/shared.module';

import { MoviePageComponent } from './pages/movie-page';
import { MoviesListPageComponent } from './pages/movies-list-page';

@NgModule({
  declarations: [
    MoviesListPageComponent,
    MoviePageComponent,
    MoviesListComponent,
    MovieComponent,
    AddMovieComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    ReactiveFormsModule,
  ],
  exports: [],
})
export class MoviesModule {}
