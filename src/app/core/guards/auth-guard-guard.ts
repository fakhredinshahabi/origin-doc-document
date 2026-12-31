import { CanActivateFn, createUrlTreeFromSnapshot, Router } from '@angular/router';
import { inject } from '@angular/core';
import { TokenService } from '../services/tokens/token-service';

export const authGuardGuard: CanActivateFn = (route, state) => {
  const tokenService = inject(TokenService);
  const router = inject(Router);
  return tokenService.hasToken() ? true: router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } })
};
