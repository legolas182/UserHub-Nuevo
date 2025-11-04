import { HttpInterceptorFn } from '@angular/common/http';
import { tap, catchError, throwError } from 'rxjs';

export const customInterceptor: HttpInterceptorFn = (req, next) => {
  console.log('⏳ Enviando solicitud HTTP...');

  const modifiedReq = req.clone({
    headers: req.headers.set('X-App-Name', 'UserHub')
  });

  return next(modifiedReq).pipe(
    tap(() => {
      console.log('✅ Respuesta recibida');
    }),
    catchError((error) => {
      if (error.status === 404) {
        console.error('❌ Error 404: Recurso no encontrado');
      } else if (error.status === 500) {
        console.error('❌ Error 500: Error interno del servidor');
      } else {
        console.error('❌ Error HTTP:', error.message);
      }
      return throwError(() => error);
    })
  );
};