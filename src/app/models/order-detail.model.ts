// src/app/models/order-detail.model.ts
import { Product } from './product.model';

export interface OrderDetail {
  orderDetailId?: number;
  orderId?: number;
  productId: number;
  quantity: number;
  price: number;
  product?: Product;
  // lineTotal?: number; // Nếu backend có trường này
}
