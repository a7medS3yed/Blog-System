import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {

  let _Router = inject(Router);
  let _AuthService = inject(AuthService);

  if(_AuthService.isLoggedIn() === true) {

    return true;
  }
  else {
    _Router.navigate(['/login']);
    return false;
  }
};
