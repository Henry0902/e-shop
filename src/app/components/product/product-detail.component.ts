import { Component, OnInit } from '@angular/core';
import { CurrencyPipe, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  standalone: true,
  imports: [CurrencyPipe, NgIf, FormsModule],
})
export class ProductDetailComponent implements OnInit {
  product?: Product;
  loading = false;
  qty = 1;

  constructor(
    private ps: ProductService,
    private route: ActivatedRoute,
    private cart: CartService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.loading = true;
      this.ps.getById(id).subscribe({
        next: (p) => {
          this.product = p;
          this.loading = false;
        },
        error: () => (this.loading = false),
      });
    }
  }

  addToCart() {
    if (!this.product) return;
    this.cart.addItem({ product: this.product, quantity: this.qty });
  }
}
