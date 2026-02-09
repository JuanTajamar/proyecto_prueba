import { HttpInterceptorFn } from '@angular/common/http';
import { tap } from 'rxjs/operators';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');

  let clonedReq = req;
  if (token) {
    clonedReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  console.log('HTTP Request:', clonedReq.method, clonedReq.url);

  return next(clonedReq).pipe(
    tap({
      next: (event: any) => {
        if (event.type === 4) { // HttpResponse
          console.log('HTTP Response:', clonedReq.url, event.status);
        }
      },
      error: (error) => {
        console.error('HTTP Error:', clonedReq.url, error);
      }
    })
  );
};
