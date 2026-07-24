import { TestBed } from '@angular/core/testing';
import { HttpInterceptorFn } from '@angular/common/http';
import { HttpRequest, HttpResponse } from '@angular/common/http';
import { of } from 'rxjs';

import { apiUrlInterceptor } from './api-url.interceptor';

describe('apiUrlInterceptor', () => {
  const interceptor: HttpInterceptorFn = (req, next) => 
    TestBed.runInInjectionContext(() => apiUrlInterceptor(req, next));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(interceptor).toBeTruthy();
  });

  it('adds one slash between the API URL and a relative request URL', (done) => {
    const request = new HttpRequest('GET', 'products/getIssuedProducts');

    interceptor(request, (apiRequest) => {
      expect(apiRequest.url).toBe('/api/products/getIssuedProducts');
      return of(new HttpResponse({ status: 200 }));
    }).subscribe({ complete: done });
  });
});
