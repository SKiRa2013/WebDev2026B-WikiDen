import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const token = auth.getToken();

  const isPublicAuthEndpoint =
    req.url.endsWith('/api/auth/login/') || req.url.endsWith('/api/auth/register/');

  const clonedReq =
    token && !isPublicAuthEndpoint
      ? req.clone({ setHeaders: { Authorization: `Token ${token}` } })
      : req;

  return next(clonedReq).pipe(
    catchError((err: unknown) => {
      if (err instanceof HttpErrorResponse && err.status === 401 && token) {
        auth.clearLocalSession();
      }
      return throwError(() => err);
    }),
  );
};