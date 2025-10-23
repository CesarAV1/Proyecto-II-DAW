import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  
  // inyectamos el servicio de autenticación y el router
  const authService = inject(AuthService);
  const router = inject(Router);

  // Comprobamos si el usuario ha iniciado sesión
  if (authService.isLoggedIn()) {
    return true; // Si está logueado, permitir el acceso a la ruta
  }

  // Si no está logueado, lo mandamos a la página de login
  router.navigate(['/login']);
  return false; // Bloqueamos el acceso a la ruta solicitada
};