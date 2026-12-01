import { Component, inject, Signal } from '@angular/core';
import { CartItemComponent } from "../cart-item/cart-item.component";
import { IProduct } from '../product.model';
import { CartService } from '../cart.service';

@Component({
  selector: 'bot-cart',
  imports: [CartItemComponent],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
  private cartService = inject(CartService);
  cartItems: Signal<IProduct[]> = this.cartService.cart;

}
