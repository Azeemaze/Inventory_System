import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AgGridModule } from 'ag-grid-angular';
import { ColDef, ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import { ProductService } from '../../../core/services/product/product.service';

ModuleRegistry.registerModules([AllCommunityModule]);

interface ProductRow {
  product_type?: string;
  product_name?: string;
  product_quantity?: number;
  product_unit?: string;
  product_price?: number;
  createdAt?: string | Date;
}

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [RouterLink, NgIf, NgFor, AgGridModule],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: ProductRow[] = [];
  rowData: ProductRow[] = [];
  loading = true;
  errorMessage = '';

  rowSelection = 'single' as const;
  defaultColDef: ColDef = {
    flex: 1,
    sortable: true,
    filter: true,
    resizable: true,
    minWidth: 140,
     menuTabs: ['generalMenuTab', 'columnsMenuTab'],
    floatingFilter: true,
    filterParams: {
      buttons: ['reset'],
      applyMiniFilterWhileTyping: true,
      showTooltips: true,
    }
  };

  columnDefs: ColDef[] = [
    { field: 'product_type', headerName: 'Type' },
    { field: 'product_name', headerName: 'Name', cellStyle: { fontWeight: '700' } },
    { field: 'product_quantity', headerName: 'Quantity' },
    { field: 'product_unit', headerName: 'Unit' },
    {
      field: 'product_price',
      headerName: 'Price',
      valueFormatter: ({ value }) =>
        value != null
          ? new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 2 }).format(value)
          : '-'
    },
    {
      field: 'createdAt',
      headerName: 'Added',
      valueFormatter: ({ value }) => {
        if (!value) {
          return '-';
        }

        const date = value instanceof Date ? value : new Date(value);
        return isNaN(date.getTime())
          ? '-'
          : date.toLocaleDateString('en-IN', {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            });
      }
    }
  ];

  constructor(private productService: ProductService) {}
    

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.errorMessage = '';

    this.productService.getProducts().subscribe({
      next: (res) => {
        console.log('Loaded products', res);
        const items = Array.isArray(res) ? res : res?.products ?? res?.data ?? [];
        this.products = items;
        this.rowData = items;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading products', err);
        this.errorMessage = 'Unable to load saved products right now.';
        this.loading = false;
      }
    });
  }
}
