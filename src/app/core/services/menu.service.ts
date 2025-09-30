import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';
import { MenuItem } from '../models/menu.model';
// 💡 Correction: Make sure 'RegisterRequestDto' is imported correctly for the enum to work.
import { RegisterRequestDto } from '../../api/model/register-request-dto';

@Injectable({
  providedIn: 'root'
})
export class MenuService {

  // Les rôles sont basés sur les valeurs de l'enum RegisterRequestDto.RoleEnum
  private menuItems: MenuItem[] = [
    // 🔹 Étudiant
    { label: 'Dashboard Étudiant', path: '/student/dashboard', roles: [RegisterRequestDto.RoleEnum.Student], icon: 'fa-tachometer-alt', section: 'Étudiant' },
    { label: 'Mon profile', path: '/student/profile', roles: [RegisterRequestDto.RoleEnum.Student], icon: 'fa-user-circle', section: 'Étudiant' },
    { label: 'Mon relevé', path: '/student/releves', roles: [RegisterRequestDto.RoleEnum.Student], icon: 'fa-clipboard-list', section: 'Étudiant' },
    { label: 'Charts Étudiant', path: '/student/charts', roles: [RegisterRequestDto.RoleEnum.Student], icon: 'fa-chart-line', section: 'Étudiant' },

    // 🔹 Enseignant
    { label: 'Dashboard Enseignant', path: '/teacher/dashboard', roles: [RegisterRequestDto.RoleEnum.Teacher], icon: 'fa-chalkboard-teacher', section: 'Enseignant' },
    { label: 'Saisie des notes', path: '/teacher/saisie-notes', roles: [RegisterRequestDto.RoleEnum.Teacher], icon: 'fa-marker', section: 'Enseignant' },
    { label: 'Gestion des matières', path: '/teacher/gestion-matieres', roles: [RegisterRequestDto.RoleEnum.Teacher], icon: 'fa-book-open', section: 'Enseignant' },

    // 🔹 Admin
    { label: 'Dashboard Admin', path: '/admin/dashboard', roles: [RegisterRequestDto.RoleEnum.Admin], icon: 'fa-cogs', section: 'Admin' },
    { label: 'Gestion des comptes', path: '/admin/gestion-comptes', roles: [RegisterRequestDto.RoleEnum.Admin], icon: 'fa-users-cog', section: 'Admin' },
    { label: 'Relevés en masse', path: '/admin/releves-masse', roles: [RegisterRequestDto.RoleEnum.Admin], icon: 'fa-file-export', section: 'Admin' },
    { label: 'Statistiques', path: '/admin/statistiques', roles: [RegisterRequestDto.RoleEnum.Admin], icon: 'fa-chart-pie', section: 'Admin' }
  ];

  constructor(private auth: AuthService) {}

  /**
   * Retourne les items accessibles pour l'utilisateur courant.
   * @returns {MenuItem[]} Le menu filtré par les rôles de l'utilisateur.
   */
  getMenu(): MenuItem[] {
    // Récupère les rôles de l'utilisateur (doivent être des chaînes) et les convertit en minuscules
    // 💡 Changement ici : Conversion en minuscules pour comparaison insensible à la casse.
    const userRoles: string[] = (this.auth.getRoles() || []).map(role => String(role).toLowerCase());

    if (userRoles.length === 0) return [];

    // L'Admin voit tout
    const adminRoleString = String(RegisterRequestDto.RoleEnum.Admin).toLowerCase();
    const isAdmin = userRoles.includes(adminRoleString);
    if (isAdmin) {
      return this.menuItems;
    }

    // Filtre les items: l'item est inclus si AU MOINS un de ses rôles requis
    // correspond à un des rôles de l'utilisateur.
    return this.menuItems.filter(item =>
      item.roles.some(requiredRole => {
        // 💡 Assurez-vous que l'énumérateur est traité comme une chaîne et mis en minuscule pour la comparaison.
        const requiredRoleString = String(requiredRole).toLowerCase();
        return userRoles.includes(requiredRoleString);
      })
    );
  }
}






// import { Injectable } from '@angular/core';
// import { AuthService } from './auth.service';
// import { MenuItem } from '../models/menu.model';
// // 💡 Correction: Make sure 'RegisterRequestDto' is imported correctly for the enum to work.
// import { RegisterRequestDto } from '../../api/model/register-request-dto';
//
// @Injectable({
//   providedIn: 'root'
// })
// export class MenuService {
//
//   // Les rôles sont basés sur les valeurs de l'enum RegisterRequestDto.RoleEnum
//   private menuItems: MenuItem[] = [
//     // 🔹 Étudiant
//     { label: 'Charts', path: '/student/charts', roles: [RegisterRequestDto.RoleEnum.Student], icon: 'fa-chart-line', section: 'Étudiant' },
//     { label: 'Dashboard Étudiant', path: '/student/dashboard', roles: [RegisterRequestDto.RoleEnum.Student], icon: 'fa-tachometer-alt', section: 'Étudiant' },
//     { label: 'Mon profile', path: '/student/profile', roles: [RegisterRequestDto.RoleEnum.Student], icon: 'fa-user-circle', section: 'Étudiant' },
//     { label: 'Mon relevé', path: '/student/releves', roles: [RegisterRequestDto.RoleEnum.Student], icon: 'fa-clipboard-list', section: 'Étudiant' },
//
//     // 🔹 Enseignant
//     { label: 'Dashboard Enseignant', path: '/teacher/dashboard', roles: [RegisterRequestDto.RoleEnum.Teacher], icon: 'fa-chalkboard-teacher', section: 'Enseignant' },
//     { label: 'Saisie des notes', path: '/teacher/saisie-notes', roles: [RegisterRequestDto.RoleEnum.Teacher], icon: 'fa-marker', section: 'Enseignant' },
//     { label: 'Gestion des matières', path: '/teacher/gestion-matieres', roles: [RegisterRequestDto.RoleEnum.Teacher], icon: 'fa-book-open', section: 'Enseignant' },
//
//     // 🔹 Admin
//     { label: 'Dashboard Admin', path: '/admin/dashboard', roles: [RegisterRequestDto.RoleEnum.Admin], icon: 'fa-cogs', section: 'Admin' },
//     { label: 'Gestion des comptes', path: '/admin/gestion-comptes', roles: [RegisterRequestDto.RoleEnum.Admin], icon: 'fa-users-cog', section: 'Admin' },
//     { label: 'Relevés en masse', path: '/admin/releves-masse', roles: [RegisterRequestDto.RoleEnum.Admin], icon: 'fa-file-export', section: 'Admin' },
//     { label: 'Statistiques', path: '/admin/statistiques', roles: [RegisterRequestDto.RoleEnum.Admin], icon: 'fa-chart-pie', section: 'Admin' }
//   ];
//
//   constructor(private auth: AuthService) {}
//
//   /**
//    * Retourne les items accessibles pour l'utilisateur courant.
//    * @returns {MenuItem[]} Le menu filtré par les rôles de l'utilisateur.
//    */
//   getMenu(): MenuItem[] {
//     // Récupère les rôles de l'utilisateur (doivent être des chaînes)
//     const userRoles: string[] = this.auth.getRoles() || [];
//     console.log('🟦 MenuService - Rôles de l’utilisateur:', userRoles);
//     if (userRoles.length === 0) return [];
//
//     // L'Admin voit tout
//     const isAdmin = userRoles.includes(RegisterRequestDto.RoleEnum.Admin as unknown as string);
//     if (isAdmin) {
//       return this.menuItems;
//     }
//
//     // Filtre les items: l'item est inclus si AU MOINS un de ses rôles requis
//     // correspond à un des rôles de l'utilisateur.
//     return this.menuItems.filter(item =>
//       item.roles.some(requiredRole => {
//         // 💡 Assurez-vous que l'énumérateur est traité comme une chaîne pour la comparaison.
//         const requiredRoleString = String(requiredRole);
//         return userRoles.includes(requiredRoleString);
//       })
//     );
//   }
// }






