import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {

  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: any): boolean {
    const token = localStorage.getItem('token');
    if (!token) {
      this.router.navigate(['/login']);
      return false;
    }

    try {
      const decoded: any = jwtDecode(token);
      const userRole = decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'];

      const allowedRoles = route.data['roles'] as Array<string>;

      if (allowedRoles.includes(userRole)) {
        return true;
      } else {
        this.router.navigate(['/unauthorized']);
        return false;
      }
    } catch (error) {
      console.error('Token decode error', error);
      this.router.navigate(['/login']);
      return false;
    }
  }
}
