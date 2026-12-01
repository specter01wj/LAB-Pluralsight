import { Component, computed, inject } from '@angular/core';
import { ProductsService } from '../products.service';
import { DealListComponent } from '../deal-list/deal-list.component';

@Component({
  imports: [DealListComponent],
  selector: 'bot-deals',
  styleUrl: './deals.component.css',
  templateUrl: './deals.component.html',
})
export class DealsComponent {
  private productsService = inject(ProductsService);
  products = this.productsService.getProducts();

  dealsProducts = computed(() =>
    this.products().filter(product => product.discount > 0)
  );
}
