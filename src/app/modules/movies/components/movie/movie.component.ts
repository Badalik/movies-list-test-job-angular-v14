import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { MovieApiResponse, MovieUpdateApiRequest } from '@core/models';
import { ApiMoviesService } from '@core/services/api-movies.service';

@Component({
  selector: 'app-movie',
  templateUrl: './movie.component.html',
  styleUrls: ['./movie.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MovieComponent implements OnInit {

  @Input()
  public movie!: MovieApiResponse;

  protected isEditing = false;

  protected formGroup!: FormGroup<{ [p: string]: FormControl<string | null | boolean> }>;

  private readonly _apiMoviesService = inject(ApiMoviesService);

  constructor(private readonly _changeDetectorRef: ChangeDetectorRef) {}

  public ngOnInit(): void {
    const formGroup: { [key: string]: FormControl } = {};

    for (const [key, value] of Object.entries(this.movie)) {
      formGroup[key] = new FormControl<string | number | boolean | null>(value);
    }

    this.formGroup = new FormGroup(formGroup);

    this.formGroup.get('name')?.addValidators([Validators.required]);
    this.formGroup.updateValueAndValidity();
  }

  protected deleteMovie(id: number): void {
    this._apiMoviesService.deleteMovie(id);

    this._changeDetectorRef.markForCheck();
  }

  protected saveMovie(): void {
    this.isEditing = false;

    if (this.formGroup.valid) {
      this._apiMoviesService.updateMovie(this.formGroup.value as unknown as MovieUpdateApiRequest);
    }
  }

  protected toggleEditing(): void {
    this.isEditing = true;
  }

}
