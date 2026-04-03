import { inject } from '@angular/core';
import { CanActivateFn, Router, ActivatedRouteSnapshot } from '@angular/router';
import { TokenService } from '../services/token.service';
import { UserRole } from '../models/jwt-payload.model';

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot, _state) => {
  const router = inject(Router);
  const tokenService = inject(TokenService);

  const allowedRoles: UserRole[] = route.data['roles'] as UserRole[];
  const userRole = tokenService.getRole();

  if (userRole && allowedRoles.includes(userRole)) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};
