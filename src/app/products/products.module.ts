import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { ProductsRoutingModule } from './products-routing.module';
import { RouterModule } from '@angular/router';
import { DecimalPipe } from '@angular/common';

import { ProductListComponent } from './product-list/product-list.component';
import { ProductFormComponent } from './product-form/product-form.component';

@NgModule({
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ProductsRoutingModule,
    RouterModule,
    ProductListComponent,
    ProductFormComponent
  ],
  providers: [DecimalPipe]
})
export class ProductsModule { }