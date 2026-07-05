import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { ProductService } from '../../../core/services/product/product.service';


@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, MatListModule],
  templateUrl: './dashboard-home.component.html',
  styleUrls: ['./dashboard-home.component.css']
})
export class DashboardHomeComponent {
  constructor(private productService: ProductService) {}

    ngOnInit(): void {
    this.loadProductCount();
  }
  
  productCount = 0;

 loadProductCount(): void {
    this.productService.getProductcount().subscribe({
      next: (res) => {
        this.productCount = res.count;
      },
      error: (err) => {
        console.error('Error loading product count', err);
      }
    });
  }

}
