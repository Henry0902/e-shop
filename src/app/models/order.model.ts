// src/app/models/order.model.ts
import { OrderDetail } from './order-detail.model';

export interface Order {
  orderId: number;
  userId: string; // hoặc number nếu backend trả int
  totalAmount: number;
  createdAt: string; // hoặc Date nếu muốn parse
  orderDetails: OrderDetail[];
  // status?: 'Pending' | 'Processing' | 'Completed' | 'Cancelled';
}

export type {
  OrderDetail, // status?: 'Pending' | 'Processing' | 'Completed' | 'Cancelled';
};
