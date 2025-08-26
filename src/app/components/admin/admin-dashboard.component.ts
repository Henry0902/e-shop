import { Component, OnInit } from '@angular/core';
import { CurrencyPipe, NgFor } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { UserService } from '../../services/user.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  standalone: true,
  imports: [CurrencyPipe, RouterModule, NgFor],
})
export class AdminDashboardComponent implements OnInit {
  products: any[] = [];
  users: any[] = [];
  loading = false;

  constructor(private ps: ProductService, private us: UserService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading = true;
    this.ps.getAll().subscribe((p) => {
      this.products = p;
      this.loading = false;
    });
    this.us.getAll().subscribe((u) => (this.users = u));
  }

  deleteProduct(id?: number) {
    if (!id || !confirm('Xóa sản phẩm?')) return;
    this.ps.delete(id).subscribe(() => this.load());
  }
}
