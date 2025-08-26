import { Component } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { Order, OrderDetail } from '../../models/order.model';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
})
export class CheckoutComponent {
  loading = false;
  success = false;
  error: string | null = null;

  constructor(
    private cart: CartService,
    private orderService: OrderService,
    private auth: AuthService,
    private router: Router
  ) {}

  placeOrder() {
    const items = JSON.parse(localStorage.getItem('eshop_cart_v1') || '[]');
    if (!items || items.length === 0) {
      this.error = 'Giỏ hàng trống';
      return;
    }
    const payload: Order = {
      totalAmount: items.reduce((s: any, i: any) => s + i.product.price * i.quantity, 0),
      orderDetails: items.map((i: any) => ({
        productId: i.product.productId,
        quantity: i.quantity,
        price: i.product.price,
      })) as OrderDetail[],
      orderId: 0,
      userId: '',
      createdAt: '',
    };
    this.loading = true;
    this.orderService.placeOrder(payload).subscribe({
      next: () => {
        this.loading = false;
        this.success = true;
        this.cart.clear();
        setTimeout(() => this.router.navigate(['/']), 1500);
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || 'Đặt hàng thất bại';
      },
    });
  }
}
