import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ProductService } from '../../../core/services/product/product.service';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.css'
})
export class ProductFormComponent {
  productTypes = ['Rice', 'Oil', 'Kerosine', 'Sugar', 'Atta', 'Wheat'];
  units = ['Kg', 'Litre', 'Packet', 'Piece'];

  product = {
    name: '',
    type: '',
    unit: '',
    price: null as number | null,
    quantity: null as number | null,
    createdAt: new Date()
  };

  constructor(
    private productService: ProductService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  saveProduct(form: NgForm) {
    if (form.invalid) {
      form.control.markAllAsTouched();
      this.toastr.error('Please fill in all required fields before saving.', 'Validation Error');
      return;
    }
// console.log('this.product', this.product);
// return
    this.productService.addProduct(this.product)
      .subscribe({
        next: (res) => {
          console.log('Saved', res);
          this.toastr.success('Product saved successfully.', 'Success');
          this.router.navigate(['/products']);
        },
        error: (err) => {
          console.error(err);
        }
      });
  }

  goBack(): void {
    this.router.navigate(['/products']);
}
}
