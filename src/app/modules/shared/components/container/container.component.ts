import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-container',
  host: {
    '[class]': 'mode',
  },
  templateUrl: './container.component.html',
  styleUrls: ['./container.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContainerComponent {

  @Input()
  public mode: 'full' | 'center' | 'h100' | 'full h100' = 'full';

}
