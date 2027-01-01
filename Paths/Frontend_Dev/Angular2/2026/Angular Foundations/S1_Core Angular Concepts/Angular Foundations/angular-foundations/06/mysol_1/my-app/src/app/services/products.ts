import { computed, Injectable } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { IProduct } from '../model/product.model';

@Injectable({
  providedIn: 'root',
})
export class Products {
  private readonly resource = httpResource<IProduct[]>(() => '/api/products');

  getProducts() {
    return computed(() => this.resource.value() ?? []);
  }
}
