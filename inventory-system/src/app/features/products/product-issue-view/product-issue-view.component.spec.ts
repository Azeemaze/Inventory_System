import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { ProductIssueViewComponent } from './product-issue-view.component';

describe('ProductIssueViewComponent', () => {
  let component: ProductIssueViewComponent;
  let fixture: ComponentFixture<ProductIssueViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductIssueViewComponent],
      providers: [{ provide: Router, useValue: { navigate: jasmine.createSpy('navigate') } }]
    }).compileComponents();

    fixture = TestBed.createComponent(ProductIssueViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
