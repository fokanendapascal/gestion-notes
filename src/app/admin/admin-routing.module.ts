import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { RelevesMasseComponent } from './releves-masse/releves-masse.component';
import { GestionComptesComponent } from './gestion-comptes/gestion-comptes.component';
import { StatistiquesComponent } from './statistiques/statistiques.component';
import { AdminDashboardComponent } from './dashboard/admin-dashboard.component';
import { AuthGuard } from '../core/guards/auth.guard';
import { RoleGuard } from '../core/guards/role.guard';

// admin-routing.module.ts
const routes: Routes = [
  { path: 'dashboard', component: AdminDashboardComponent, canActivate: [AuthGuard, RoleGuard] },
  { path: 'gestion-comptes', component: GestionComptesComponent, canActivate: [AuthGuard, RoleGuard] },
  { path: 'releves-masse', component: RelevesMasseComponent, canActivate: [AuthGuard, RoleGuard] },
  { path: 'statistiques', component: StatistiquesComponent, canActivate: [AuthGuard, RoleGuard] },

  // 2. ⭐ AJOUT DES ROUTES ENSEIGNANT POUR L'ADMINISTRATEUR ⭐
  {
    path: 'teacher-views', // Exemple de chemin : /admin/teacher-views/saisie-notes
    loadChildren: () => import('../teacher/teacher.module').then(m => m.TeacherModule),
    canLoad: [AuthGuard, RoleGuard],
    canActivateChild: [AuthGuard, RoleGuard],
    // IMPORTANT: Cela garantit que toutes les routes du module Teacher sont accessibles via ce chemin.
  },

  // 3. ⭐ AJOUT DES ROUTES ÉTUDIANT POUR L'ADMINISTRATEUR ⭐
  {
    path: 'student-views', // Exemple de chemin : /admin/student-views/notes
    loadChildren: () => import('../student/student.module').then(m => m.StudentModule),
    canLoad: [AuthGuard, RoleGuard],
    canActivateChild: [AuthGuard, RoleGuard],
  },

  { path: '', redirectTo: 'dashboard', pathMatch: 'full' }

];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class AdminRoutingModule {}
