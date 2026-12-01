import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IProduct } from '../product.model';

@Component({
  selector: 'app-deal-list',
  templateUrl: './deal-list.component.html',
  styleUrl: './deal-list.component.css',
  imports: [CommonModule],
})
export class DealListComponent {
  products = input<IProduct[]>([]);

  getDiscountedPrice(product: IProduct): number {
    return product.price * (1 - product.discount);
  }
}
