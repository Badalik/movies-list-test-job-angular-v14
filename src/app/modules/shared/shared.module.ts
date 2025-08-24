import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { ButtonComponent } from './components/button';
import { CardComponent } from './components/card';
import { CardHeaderComponent } from './components/card-header';
import { ContainerComponent } from './components/container';
import { HeadingComponent } from './components/heading';

@NgModule({
  declarations: [
    ButtonComponent,
    HeadingComponent,
    ContainerComponent,
    CardComponent,
    CardHeaderComponent,
  ],
  imports: [
    CommonModule,
  ],
  exports: [
    ButtonComponent,
    HeadingComponent,
    ContainerComponent,
    CardComponent,
    CardHeaderComponent,
  ],
})
export class SharedModule {}
