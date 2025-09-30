import { Injectable } from '@angular/core';
import {
  CanActivate,
  CanLoad,
  Route,
  UrlSegment,
  Router,
  CanActivateChild,
  ActivatedRouteSnapshot
} from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate, CanLoad, CanActivateChild {

  constructor(private authService: AuthService, private router: Router) {}

  /**
   * Vérifie si l'utilisateur possède l'un des rôles autorisés pour accéder à la route.
   * - Redirige vers /auth/login si non connecté.
   * - Redirige vers /access-denied si connecté mais sans rôle requis.
   */
  private checkRole(allowedRoles?: string[]): boolean {
    // Vérifie si l'utilisateur est connecté
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/auth/login']);
      return false;
    }

    // Si aucune restriction de rôle n'est définie, accès autorisé
    if (!allowedRoles || allowedRoles.length === 0) return true;

    // 1. Récupère les rôles de l'utilisateur et les normalise en MAJUSCULES
    const userRoles = this.authService.getRoles().map(role => role.toUpperCase());

    // 2. Normalise les rôles requis par la route en MAJUSCULES
    const expectedRoles = allowedRoles.map(role => role.toUpperCase());

    // 3. Vérifie si l'utilisateur possède au moins un des rôles requis
    const hasRole = expectedRoles.some(expectedRole => userRoles.includes(expectedRole));

    if (!hasRole) {
      this.router.navigate(['/access-denied']);
      return false;
    }

    return true;
  }

  canActivate(route: ActivatedRouteSnapshot): boolean {
    return this.checkRole(route.data['roles'] as string[]);
  }

  canLoad(route: Route, segments: UrlSegment[]): boolean {
    return this.checkRole(route.data && route.data['roles'] as string[]);
  }

  canActivateChild(childRoute: ActivatedRouteSnapshot): boolean {
    return this.checkRole(childRoute.data['roles'] as string[]);
  }
}




// import { Injectable } from '@angular/core';
// import { CanActivate, CanLoad, Route, UrlSegment, Router, CanActivateChild, ActivatedRouteSnapshot } from '@angular/router';
// import { AuthService } from '../services/auth.service';
//
// @Injectable({
//   providedIn: 'root'
// })
// export class RoleGuard implements CanActivate, CanLoad, CanActivateChild {
//
//   constructor(private authService: AuthService, private router: Router) {}
//
//   /**
//    * Vérifie si l'utilisateur possède l'un des rôles autorisés pour accéder à la route.
//    * La vérification est rendue insensible à la casse en convertissant tout en MAJUSCULES.
//    * @param allowedRoles Les rôles requis pour la route, généralement tirés de route.data['roles'].
//    * @returns true si l'utilisateur est autorisé, false sinon.
//    */
//   private checkRole(allowedRoles?: string[]): boolean {
//     // Si aucune restriction de rôle n'est définie, l'accès est autorisé
//     if (!allowedRoles || allowedRoles.length === 0) return true;
//
//     // 1. Récupère les rôles de l'utilisateur et les normalise en MAJUSCULES
//     const userRoles = this.authService.getRoles().map(role => role.toUpperCase());
//
//     // 2. Normalise les rôles requis par la route en MAJUSCULES
//     const expectedRoles = allowedRoles.map(role => role.toUpperCase());
//
//     // 3. Vérifie si l'utilisateur possède au moins un des rôles requis
//     const hasRole = expectedRoles.some(expectedRole => userRoles.includes(expectedRole));
//
//     if (!hasRole) {
//       // Si l'utilisateur est authentifié mais n'a pas le bon rôle,
//       // on le redirige vers la racine (ou une page "Accès refusé")
//       this.router.navigate(['/']);
//       return false;
//     }
//
//     return true;
//   }
//
//   canActivate(route: ActivatedRouteSnapshot): boolean {
//     return this.checkRole(route.data['roles'] as string[]);
//   }
//
//   canLoad(route: Route, segments: UrlSegment[]): boolean {
//     return this.checkRole(route.data && route.data['roles'] as string[]);
//   }
//
//   canActivateChild(childRoute: ActivatedRouteSnapshot): boolean {
//     return this.checkRole(childRoute.data['roles'] as string[]);
//   }
// }













