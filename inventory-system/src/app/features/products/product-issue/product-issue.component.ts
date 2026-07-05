import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ProductService } from '../../../core/services/product/product.service';

interface ProductOption {
  id?: string;
  product_name?: string;
  product_type?: string;
  product_quantity?: number;
  product_unit?: string;
  product_price?: number;
}

@Component({
  selector: 'app-product-issue',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf],
  templateUrl: './product-issue.component.html',
  styleUrls: ['./product-issue.component.css']
})
export class ProductIssueComponent implements OnInit {
  products: ProductOption[] = [];
  selectedProduct: ProductOption | null = null;
  loading = true;
  errorMessage = '';

  issueForm = {
    productName: '',
    quantity: null as number | null,
    notes: ''
  };

  constructor(
    private productService: ProductService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.errorMessage = '';

    this.productService.getProducts().subscribe({
      next: (res) => {
        const items = Array.isArray(res) ? res : res?.products ?? res?.data ?? [];
        this.products = items;
        console.log('Loaded products for issue entry:', this.products);
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load products for issue entry.';
        this.loading = false;
      }
    });
  }

  onProductChange(): void {
    this.selectedProduct = this.products.find((product) => product.product_name === this.issueForm.productName) ?? null;
  }

  issueProduct(form: NgForm): void {
    if (form.invalid || !this.selectedProduct) {
      form.control.markAllAsTouched();
      this.toastr.error('Please select a product and enter a valid quantity.', 'Validation Error');
      return;
    }

    const requestedQty = Number(this.issueForm.quantity);
    const availableQty = Number(this.selectedProduct.product_quantity ?? 0);

    // console.log('requestedQty12', requestedQty, availableQty);

    if (!Number.isFinite(requestedQty) || requestedQty <= 0) {
      this.toastr.error('Issue quantity must be greater than zero.', 'Validation Error');
      return;
    }

    if (requestedQty > availableQty) {
      this.toastr.error('Requested quantity exceeds available stock.', 'Validation Error');
      return;
    }

    const payload = {
      product_id: this.selectedProduct.id,
      product_name: this.selectedProduct.product_name,
      product_type: this.selectedProduct.product_type,
      product_quantity: availableQty,
      issue_quantity: requestedQty,
      notes: this.issueForm.notes,
      issuedAt: new Date().toISOString()
    };
    console.log('Issuing product with payload:', payload);
    // return
    this.productService.issueProduct(payload).subscribe({
      next: () => {
        this.toastr.success('Product issued successfully.', 'Success');
        this.router.navigate(['/products/issue/view'], {
          state: { issued: payload }
        });
      },
      error: () => {
        this.toastr.error('Unable to issue the selected product right now.', 'Request Failed');
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }
}
