import { Component, Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../../services/auth.service'; // Adjust path as needed

// Note: The component is decorated, but the logic implements CanActivate (via the @Injectable class)
@Component({
  selector: 'app-authguard',
  templateUrl: './authguard.component.html',
  styleUrls: ['./authguard.component.css']
})
@Injectable({
  providedIn: 'root'
})
export class AuthguardComponent implements CanActivate { // Using your provided class name

  constructor(private authService: AuthService, private router: Router) { }

  // The CanActivate function that runs before navigating to a protected route
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {

    const expectedRole = route.data['role'] as string;
    const userRole = this.authService.getAuthenticatedRole();

    // 1. Check if the user is logged in
    if (!this.authService.isLoggedin() || !userRole) {
      // If not logged in, redirect to login page
      return this.router.createUrlTree(['/login']);
    }

    // 2. Check Role Authorization
    if (expectedRole) {
      const expectedRoleUpper = expectedRole.toUpperCase(); 

      if (userRole === expectedRoleUpper) {
        return true; // Logged in and Authorized
      } else {
        // Logged in but unauthorized role, redirect to appropriate home page
        if (userRole === 'ADMIN') {
             return this.router.createUrlTree(['/admin/home']);
        } else if (userRole === 'USER') {
             return this.router.createUrlTree(['/user/home']);
        }
        // Fallback for unknown role
        return this.router.createUrlTree(['/error']);
      }
    }

    // 3. Logged in, and no specific role is expected
    return true;
  }
}
