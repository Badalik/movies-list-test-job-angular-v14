import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { SharedModule } from '@shared/shared.module';

import { HeaderComponent } from './components/header';
import { LayoutComponent } from './components/layout';
import { LogoComponent } from './components/logo';

@NgModule({
  declarations: [
    HeaderComponent,
    LayoutComponent,
    LogoComponent,
  ],
  imports: [
    CommonModule,
    RouterOutlet,
    SharedModule,
  ],
})
export class LayoutModule {}
