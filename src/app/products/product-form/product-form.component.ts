import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../product.service';
import { CommonModule } from '@angular/common';


@Component({
selector: 'app-product-form',
templateUrl: './product-form.component.html',
styleUrls: [],
standalone: true,
imports: [CommonModule, ReactiveFormsModule]
})
export class ProductFormComponent implements OnInit {
form!: FormGroup;
id?: number;
loading = false;


constructor(
private fb: FormBuilder,
private productService: ProductService,
private route: ActivatedRoute,
private router: Router
) {}


ngOnInit(): void {
this.form = this.fb.group({
name: ['', [Validators.required, Validators.minLength(2)]],
price: [0, [Validators.required, Validators.min(1)]],
description: ['']
});


this.route.params.subscribe(params => {
if (params['id']) {
this.id = +params['id'];
this.loadProduct(this.id);
}
});
}


loadProduct(id: number): void {
this.loading = true;
this.productService.getProduct(id).subscribe({
next: p => { this.form.patchValue(p); this.loading = false; },
error: () => { alert('Không tải được sản phẩm'); this.loading = false; }
});
}


save(): void {
if (this.form.invalid) { this.form.markAllAsTouched(); return; }


const payload = this.form.value;
if (this.id) {
this.productService.updateProduct(this.id, payload).subscribe({
next: () => this.router.navigate(['/products']),
error: () => alert('Cập nhật thất bại')
});
} else {
this.productService.addProduct(payload).subscribe({
next: () => this.router.navigate(['/products']),
error: () => alert('Tạo thất bại')
});
}
}


cancel(): void {
this.router.navigate(['/products']);
}
}