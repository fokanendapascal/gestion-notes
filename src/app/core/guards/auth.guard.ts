import { Injectable } from '@angular/core';
import { CanActivate, CanLoad, Route, UrlSegment, Router, CanActivateChild, ActivatedRouteSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate, CanLoad, CanActivateChild {

  constructor(private authService: AuthService, private router: Router) {}

  /**
   * Vérifie si l'utilisateur est connecté.
   * Ce Guard ne gère QUE l'authentification (logged in).
   * La vérification des rôles est déléguée au RoleGuard.
   * @returns true si l'utilisateur est connecté, false sinon (avec redirection vers /auth/login).
   */
  private checkAuthentication(): boolean {
    if (this.authService.isLoggedIn()) {
      return true;
    }

    // Redirige vers la page de connexion si non authentifié
    this.router.navigate(['/auth/login']);
    return false;
  }

  canActivate(route: ActivatedRouteSnapshot): boolean {
    return this.checkAuthentication();
  }

  canLoad(route: Route, segments: UrlSegment[]): boolean {
    return this.checkAuthentication();
  }

  canActivateChild(childRoute: ActivatedRouteSnapshot): boolean {
    return this.checkAuthentication();
  }
}


// import { Injectable } from '@angular/core';
// import { CanActivate, CanLoad, Route, UrlSegment, Router, CanActivateChild, ActivatedRouteSnapshot } from '@angular/router';
// import { AuthService } from '../services/auth.service';
//
// @Injectable({
//   providedIn: 'root'
// })
// export class AuthGuard implements CanActivate, CanLoad, CanActivateChild {
//
//   constructor(private authService: AuthService, private router: Router) {}
//
//   private checkAuth(allowedRoles?: string[]): boolean {
//     if (!this.authService.isLoggedIn()) {
//       this.router.navigate(['/auth/login']);
//       return false;
//     }
//
//     if (allowedRoles && allowedRoles.length > 0) {
//       const userRoles = this.authService.getRoles();
//       const hasAccess = userRoles.some(role => allowedRoles.includes(role));
//       if (!hasAccess) {
//         this.router.navigate(['/auth/login']); // ou une page "Accès refusé"
//         return false;
//       }
//     }
//
//     return true;
//   }
//
//   canActivate(route: ActivatedRouteSnapshot): boolean {
//     const allowedRoles = route.data['roles'] as string[] | undefined;
//     return this.checkAuth(allowedRoles);
//   }
//
//   canLoad(route: Route, segments: UrlSegment[]): boolean {
//     const allowedRoles = route.data && route.data['roles'] as string[] | undefined;
//     return this.checkAuth(allowedRoles);
//   }
//
//   canActivateChild(childRoute: ActivatedRouteSnapshot): boolean {
//     const allowedRoles = childRoute.data['roles'] as string[] | undefined;
//     return this.checkAuth(allowedRoles);
//   }
// }




