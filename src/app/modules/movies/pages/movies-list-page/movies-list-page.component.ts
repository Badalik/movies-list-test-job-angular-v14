import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { MOVIES_LIST_TOKEN, moviesListPageProviders } from './movies-list-page.providers';

@Component({
  selector: 'app-movies-list-page',
  providers: moviesListPageProviders,
  templateUrl: './movies-list-page.component.html',
  styleUrls: ['./movies-list-page.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MoviesListPageComponent {

  protected moviesList$ = inject(MOVIES_LIST_TOKEN);

}
