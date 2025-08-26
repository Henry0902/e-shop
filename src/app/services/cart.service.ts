import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem } from '../models/cart.model';

const CART_KEY = 'eshop_cart_v1';

@Injectable({ providedIn: 'root' })
export class CartService {
  private itemsSubject = new BehaviorSubject<CartItem[]>(this.loadCart());
  items$ = this.itemsSubject.asObservable();

  private loadCart(): CartItem[] {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  }

  private save(cart: CartItem[]) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    this.itemsSubject.next(cart);
  }

  addItem(item: CartItem) {
    const cart = this.loadCart();
    const idx = cart.findIndex(ci => ci.product.productId === item.product.productId);
    if (idx > -1) {
      cart[idx].quantity += item.quantity;
    } else {
      cart.push(item);
    }
    this.save(cart);
  }

  updateQuantity(productId: number, quantity: number) {
    const cart = this.loadCart();
    const idx = cart.findIndex(ci => ci.product.productId === productId);
    if (idx > -1) {
      cart[idx].quantity = quantity;
      if (cart[idx].quantity <= 0) cart.splice(idx, 1);
      this.save(cart);
    }
  }

  remove(productId: number) {
    let cart = this.loadCart();
    cart = cart.filter(ci => ci.product.productId !== productId);
    this.save(cart);
  }

  clear() {
    this.save([]);
  }

  getTotal(): number {
    const cart = this.loadCart();
    return cart.reduce((s, c) => s + c.product.price * c.quantity, 0);
  }
}