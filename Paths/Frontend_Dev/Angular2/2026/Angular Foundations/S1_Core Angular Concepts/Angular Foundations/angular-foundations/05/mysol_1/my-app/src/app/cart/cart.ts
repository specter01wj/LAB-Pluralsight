import { Component } from '@angular/core';
import { CartItem } from "../cart-item/cart-item";
import { IProduct } from '../model/product.model';
import allProducts from '../products.json';

@Component({
  selector: 'app-cart',
  imports: [CartItem],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class Cart {

  cartItems: IProduct[] = [allProducts[2], allProducts[4]];

}
