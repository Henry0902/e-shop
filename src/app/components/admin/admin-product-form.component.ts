import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-admin-product-form',
  standalone: true, // 👈 rất quan trọng
  imports: [CommonModule, ReactiveFormsModule], // 👈 thêm ReactiveFormsModule
  templateUrl: './admin-product-form.component.html',
})
export class AdminProductFormComponent {
  @Input() product?: Product;
  form; // khai báo trước

  constructor(private fb: FormBuilder, private ps: ProductService) {
    // khởi tạo trong constructor
    this.form = this.fb.group({
      name: ['', Validators.required],
      price: [0, Validators.required],
      stock: [0, Validators.required],
      imageUrl: [''],
      description: [''],
    });
  }
  isEdit = false;

  ngOnChanges() {
    if (this.product) {
      this.isEdit = true;
      this.form.patchValue(this.product);
    }
  }

  submit() {
    if (this.form.invalid) return;
    const val = this.form.value as Product;
    if (this.isEdit && this.product?.productId) {
      this.ps.update(this.product.productId, val).subscribe();
    } else {
      this.ps.create(val).subscribe();
    }
  }
}
