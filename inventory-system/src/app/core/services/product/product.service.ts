import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http: HttpClient) {}

  addProduct(product: any): Observable<any> {
    return this.http.post(`products/registerproduct/`,product);
  }

  getProducts(): Observable<any> {
    return this.http.get('products/getProducts');
  }

  issueProduct(payload: any): Observable<any> {
    return this.http.post('products/issueproduct/', payload);
  }

  getIssuedProducts(): Observable<any> {
    return this.http.get('products/getIssuedProducts');
  }

 getProductcount(): Observable<any> {
  return this.http.get('products/getproductcount');
}
  
}
