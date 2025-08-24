import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged, filter, map, switchMap } from 'rxjs';

import { MovieApiCreateRequest, MovieApiResponse } from '@core/models';
import { ApiMoviesService } from '@core/services/api-movies.service';

@Component({
  selector: 'app-movies-list',
  templateUrl: './movies-list.component.html',
  styleUrls: ['./movies-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MoviesListComponent implements OnInit {

  @Input()
  public list: MovieApiResponse[] | null = [];

  protected isAdding = false;

  protected searchControl = new FormControl<string | null>(null);

  constructor(
    private readonly _apiMoviesService: ApiMoviesService,
    private readonly _changeDetectorRef: ChangeDetectorRef,
  ) {}

  public ngOnInit(): void {
    this.searchControl.valueChanges
      .pipe(
        filter((value) => {
          return value === null || !value.trim().length || value.trim().length > 2;
        }),
        debounceTime(500),
        distinctUntilChanged(),
        map((value) => value === null ? value : value.toLowerCase()),
        switchMap((value) => this._apiMoviesService.getMovies(value)),
      )
      .subscribe((items) => {
        this.list = [...items];

        this._changeDetectorRef.markForCheck();
      });
  }

  protected toggleAdding(): void {
    this.isAdding = true;
  }

  protected addMovie(movie: MovieApiCreateRequest): void {
    this._apiMoviesService.addMovie(movie);

    this.isAdding = false;
  }

  protected trackByFn(i: number, item: MovieApiResponse): number {
    return item.id;
  }

}
