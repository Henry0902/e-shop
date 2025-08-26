import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Order } from '../models/order.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private base = `${environment.apiUrl}/orders`;
  constructor(private http: HttpClient) {}

  placeOrder(payload: Order) {
    return this.http.post(this.base, payload);
  }

  getOrders() {
    return this.http.get<Order[]>(this.base);
  }
}