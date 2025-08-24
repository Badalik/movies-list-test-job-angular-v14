import { ChangeDetectionStrategy, Component, ElementRef, inject, Input, OnInit, Renderer2 } from '@angular/core';

@Component({
  selector: 'app-heading',
  host: {
    '[class]': 'mode',
  },
  templateUrl: './heading.component.html',
  styleUrls: ['./heading.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeadingComponent implements OnInit {

  @Input()
  public text = '';

  @Input()
  public h: 1 | 2 | 3 | 4 | 5 | 6 = 2;

  @Input()
  public mode?: string;

  private _elementRef = inject(ElementRef);

  private _renderer = inject(Renderer2);

  public ngOnInit(): void {
    const h = this._renderer.createElement(`h${this.h.toString()}`);
    const text = this._renderer.createText(this.text);

    this._renderer.appendChild(h, text);
    this._renderer.appendChild(this._elementRef.nativeElement, h);
  }

}
