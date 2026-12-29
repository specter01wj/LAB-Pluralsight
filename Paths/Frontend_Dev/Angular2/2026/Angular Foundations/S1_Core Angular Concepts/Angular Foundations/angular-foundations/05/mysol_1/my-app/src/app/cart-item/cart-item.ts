import { Component, signal, input } from '@angular/core';
import { IProduct } from '../model/product.model';
import { CurrencyPipe, NgClass } from '@angular/common';

@Component({
  selector: 'app-cart-item',
  imports: [CurrencyPipe, NgClass],
  templateUrl: './cart-item.html',
  styleUrl: './cart-item.scss',
})
export class CartItem {

  product = input.required<IProduct>();

  getImageUrl(product: IProduct) {
    return '/images/robot-parts/' + product.imageName;
  }

  removeFromCart() {

  }

  getPriceClasses() {
    return { strikethrough: this.product().discount > 0 }
  }

}
