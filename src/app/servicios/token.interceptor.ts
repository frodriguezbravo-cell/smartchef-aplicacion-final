import { HttpInterceptorFn } from '@angular/common/http';

/** Añade «Authorization: Bearer <token>» a todas las peticiones.
 *  Así no hay que tocar ningún servicio. */
export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');
  if (token) {
    // las peticiones no se pueden modificar: se hace una copia con la cabecera
    req = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
  }
  return next(req);   // en el login todavía no hay token: sale sin él
};
