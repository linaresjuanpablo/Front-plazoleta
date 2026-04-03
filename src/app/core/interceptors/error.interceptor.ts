import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { throwError, catchError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage = '';

      switch (error.status) {
        case 400:
          errorMessage =
            error.error?.message || error.error?.error || 'Solicitud inválida.';
          break;
        case 401:
          errorMessage =
            'Tu sesión ha expirado. Por favor inicia sesión nuevamente.';
          localStorage.removeItem('auth_token');
          router.navigate(['/login']);
          break;
        case 403:
          errorMessage = 'No tienes permisos para realizar esta acción.';
          break;
        case 404:
          errorMessage = 'El recurso solicitado no existe.';
          break;
        case 409:
          errorMessage =
            error.error?.message || error.error?.error || 'Conflicto con el estado actual del recurso.';
          break;
        case 500:
        default:
          errorMessage = 'Ocurrió un error inesperado. Intenta de nuevo más tarde.';
          break;
      }

      return throwError(() => new Error(errorMessage));
    })
  );
};
