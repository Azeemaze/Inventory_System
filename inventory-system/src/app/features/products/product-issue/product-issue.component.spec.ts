import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ProductIssueComponent } from './product-issue.component';
import { ProductService } from '../../../core/services/product/product.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

describe('ProductIssueComponent', () => {
  let component: ProductIssueComponent;
  let fixture: ComponentFixture<ProductIssueComponent>;

  const productServiceStub = {
    getProducts: jasmine.createSpy('getProducts').and.returnValue(of([{ product_name: 'Rice', product_quantity: 10 }])),
    issueProduct: jasmine.createSpy('issueProduct').and.returnValue(of({ success: true }))
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductIssueComponent],
      providers: [
        { provide: ProductService, useValue: productServiceStub },
        { provide: Router, useValue: { navigate: jasmine.createSpy('navigate') } },
        { provide: ToastrService, useValue: { success: jasmine.createSpy('success'), error: jasmine.createSpy('error') } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProductIssueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
