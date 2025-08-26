// file: src/app/app.routes.ts
import { Routes } from '@angular/router';

import { LoginComponent } from './components/auth/login.component';
import { RegisterComponent } from './components/auth/register.component';
import { ProductListComponent } from './components/product/product-list.component';
import { ProductDetailComponent } from './components/product/product-detail.component';
import { CartComponent } from './components/cart/cart.component';
import { CheckoutComponent } from './components/cart/checkout.component';
import { AdminDashboardComponent } from './components/admin/admin-dashboard.component';
import { AdminProductFormComponent } from './components/admin/admin-product-form.component';

export const routes: Routes = [
  { path: '', component: ProductListComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'products/:id', component: ProductDetailComponent },
  { path: 'cart', component: CartComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'admin', component: AdminDashboardComponent },
  { path: 'admin/products/new', component: AdminProductFormComponent },
];
