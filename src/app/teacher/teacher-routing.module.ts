import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SaisieNotesComponent } from './saisie-notes/saisie-notes.component';
import { GestionMatieresComponent } from './gestion-matieres/gestion-matieres.component';
import { TeacherDashboardComponent } from './dashboard/teacher-dashboard.component';
import { AuthGuard } from '../core/guards/auth.guard';
import { RoleGuard } from '../core/guards/role.guard';

// teacher-routing.module.ts
const routes: Routes = [
  { path: 'dashboard', component: TeacherDashboardComponent, canActivate: [AuthGuard, RoleGuard] },
  { path: 'saisie-notes', component: SaisieNotesComponent, canActivate: [AuthGuard, RoleGuard] },
  { path: 'gestion-matieres', component: GestionMatieresComponent, canActivate: [AuthGuard, RoleGuard] },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TeacherRoutingModule {}
