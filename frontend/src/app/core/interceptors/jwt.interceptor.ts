import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  
  // Inyectar el servicio de autenticación
  const authService = inject(AuthService);
  
  // Obtener el token de la sesión actual
  const token = authService.getToken();

  // Si el token existe, clonar la petición y añadir la cabecera de autorización
  if (token) {
    const clonedReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(clonedReq);
  }

  // Si no hay token, dejar pasar la petición original sin modificar
  return next(req);
};