import { ChangeDetectionStrategy, Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { MovieApiCreateRequest } from '@core/models';

interface CreateMovieForm {
  name: FormControl<string | null>;
  isOnline: FormControl<boolean>;
}

@Component({
  selector: 'app-add-movie',
  templateUrl: './add-movie.component.html',
  styleUrls: ['./add-movie.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddMovieComponent {

  @Output()
  public valueChanged = new EventEmitter<MovieApiCreateRequest>();

  protected formGroup = new FormGroup<CreateMovieForm>({
    name: new FormControl(null, { validators: [Validators.required] }),
    isOnline: new FormControl(false, { nonNullable: true }),
  });

  protected saveMovie(): void {
    if (this.formGroup.valid) {
      this.valueChanged.emit(this.formGroup.value as MovieApiCreateRequest);
    }
  }

}
