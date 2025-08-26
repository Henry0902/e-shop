import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../models/product.model';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private base = `${environment.apiUrl}/products`;
  constructor(private http: HttpClient) {}

  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(this.base);
  }
  getById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.base}/${id}`);
  }
  create(product: Product) {
    return this.http.post<Product>(this.base, product);
  }
  update(id: number, product: Product) {
    return this.http.put<Product>(`${this.base}/${id}`, product);
  }
  delete(id: number) {
    return this.http.delete(`${this.base}/${id}`);
  }
}
