import { Component } from '@angular/core';
import { ProductDetails } from '../product-details/product-details';
import allProducts from '../products.json'

@Component({
  selector: 'app-catalog',
  imports: [ProductDetails],
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss',
})
export class Catalog {
  products = allProducts;
}
