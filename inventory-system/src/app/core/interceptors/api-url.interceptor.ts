import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export const apiUrlInterceptor: HttpInterceptorFn = (req, next) => {
  if (
    req.url.startsWith('http://') ||
    req.url.startsWith('https://')
  ) {
    return next(req);
  }

  const apiUrl = environment.apiUrl.replace(/\/+$/, '');
  const requestPath = req.url.replace(/^\/+/, '');

  const apiReq = req.clone({
    url: `${apiUrl}/${requestPath}`
  });

  return next(apiReq);
};
