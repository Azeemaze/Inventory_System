import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { ProductService } from '../../../core/services/product/product.service';

interface IssuedDetails {
  product_id?: string;
  product_name?: string;
  product_type?: string;
  balance_quantity?: number;
  issued_quantity?: number;
  notes?: string;
  issued_at?: string;
}

@Component({
  selector: 'app-product-issue-view',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './product-issue-view.component.html',
  styleUrls: ['./product-issue-view.component.css']
})
export class ProductIssueViewComponent implements OnInit {
  issuedHistory: IssuedDetails[] = [];
  loading = true;
  errorMessage = '';

  constructor(
    private router: Router,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.loadIssuedHistory();
  }

  loadIssuedHistory(): void {
    this.loading = true;
    this.errorMessage = '';

    this.productService.getIssuedProducts().subscribe({
      next: (res) => {
        console.log('Issued product history:', res);
        const items = Array.isArray(res) ? res : res?.issued ?? res?.data ?? [];
        this.issuedHistory = items;
        this.loading = false;
      },
      error: (err) => {
        console.error('Unable to load issued product history', err);
        this.errorMessage = 'Unable to load issued product history right now.';
        this.loading = false;
      }
    });
  }

formattedIssueDate(dateString?: string): string {
  //  console.log("formattedIssueDate",dateString);
  if (!dateString) {
    return '-';
  }

  const date = new Date(dateString);

  return isNaN(date.getTime())
    ? dateString
    : date.toLocaleString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
}

  goBack(): void {
    this.router.navigate(['/products']);
  }
}
