import { Router } from '@angular/router';
import { AuthResponse } from '../../api/model/auth-response';

/**
 * Redirige l'utilisateur vers la page principale correspondant à son rôle.
 * L'admin est redirigé vers le dashboard admin mais a accès à tous les composants.
 *
 * @param router Angular Router
 * @param roles Tableau de rôles de l'utilisateur
 */
export function redirectByRoles(router: Router, roles: string[]): void {
    if (!roles || roles.length === 0) {
        console.warn('⚠️ Aucun rôle trouvé, redirection vers /auth/login');
        router.navigate(['/auth/login']);
        return;
    }

    const role = roles[0]; // on prend le premier rôle si plusieurs

    switch (role) {
        case AuthResponse.RoleEnum.Student:
            router.navigate(['/student/dashboard']);
            break;

        case AuthResponse.RoleEnum.Teacher:
            router.navigate(['/teacher/dashboard']);
            break;

        case AuthResponse.RoleEnum.Admin:
            router.navigate(['/admin/dashboard']);
            break;

        default:
            console.warn(`⚠️ Rôle inconnu: ${role}, redirection vers /auth/login`);
            router.navigate(['/auth/login']);
            break;
    }
}

/**
 * Renvoie l'ensemble des routes accessibles pour un rôle donné.
 * Utilisé pour filtrer dynamiquement les menus ou vérifier les accès.
 *
 * @param role rôle de l'utilisateur
 */
export function getAccessibleRoutes(role: string): string[] {
    switch (role) {
        case AuthResponse.RoleEnum.Student:
            return [
                '/student/dashboard',
                '/student/releves',
                '/student/profile',
                '/student/charts'
            ];

        case AuthResponse.RoleEnum.Teacher:
            return [
                '/teacher/dashboard',
                '/teacher/gestion-matieres',
                '/teacher/saisie-notes'
            ];

        case AuthResponse.RoleEnum.Admin:
            // 🔹 Admin a accès à tous les chemins
            return [
                '/student/dashboard',
                '/student/releves',
                '/student/profile',
                '/student/charts',
                '/teacher/dashboard',
                '/teacher/gestion-matieres',
                '/teacher/saisie-notes',
                '/admin/dashboard',
                '/admin/gestion-comptes',
                '/admin/releves-masse',
                '/admin/statistiques'
            ];

        default:
            return [];
    }
}


