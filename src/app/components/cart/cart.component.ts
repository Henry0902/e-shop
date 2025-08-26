import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/cart.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  standalone: true,
  imports: [CurrencyPipe],
})
export class CartComponent {
  items: CartItem[] = [];
  constructor(private cart: CartService, private router: Router) {
    this.cart.items$.subscribe((i) => (this.items = i));
  }

  remove(productId?: number) {
    if (!productId) return;
    this.cart.remove(productId);
  }

  updateQty(productId: number, qty: number) {
    this.cart.updateQuantity(productId, qty);
  }

  getTotal() {
    return this.cart.getTotal();
  }

  checkout() {
    this.router.navigate(['/checkout']);
  }
}
