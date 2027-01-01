import { Injectable, signal } from '@angular/core';
import { IProduct } from '../model/product.model';

@Injectable({
  providedIn: 'root',
})
export class Cart {
  private readonly _cart = signal<IProduct[]>([]);
  readonly cart = this._cart.asReadonly();

  addToCart(product: IProduct): void {
    this._cart.update(cart => [...cart, product]);
  }

  removeFromCart(product: IProduct): void {
    this._cart.update(cart => cart.filter(p => p.id !== product.id));
  }
}
