// src/app/models/product.model.ts
export interface Product {
  productId: number;
  name: string;
  price: number;
  stock: number;
  imageUrl?: string;
  description?: string;
  createdAt?: string; // hoặc Date nếu muốn parse
}
