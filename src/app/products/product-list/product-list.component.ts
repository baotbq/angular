import { Component, OnInit } from '@angular/core';
import { ProductService } from '../product.service';
import { Product } from '../product.model';
import { CommonModule, DecimalPipe } from '@angular/common';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, DecimalPipe],
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  loading = false;
  error = '';


  constructor(private productService: ProductService) {}


  ngOnInit(): void {
    this.loadProducts();
  }


  loadProducts(): void {
    this.loading = true;
    this.productService.getProducts().subscribe({
      next: data => { this.products = data; this.loading = false; },
      error: err => { this.error = 'Không tải được dữ liệu'; this.loading = false; }
    });
  }


  deleteProduct(id?: number): void {
    if (!id) return;
    if (!confirm('Bạn có chắc muốn xoá sản phẩm này?')) return;
    this.productService.deleteProduct(id).subscribe({
      next: () => this.loadProducts(),
      error: () => alert('Xoá thất bại')
    });
  }
}