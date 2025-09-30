import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { StudentDashboardComponent } from './dashboard/student-dashboard.component';
import { RelevesComponent } from './releves/releves.component';
import { ProfileComponent } from './profile/profile.component';
import { ChartsComponent } from './charts/charts.component';

import { AuthGuard } from '../core/guards/auth.guard';
import { RoleGuard } from '../core/guards/role.guard';

// student-routing.module.ts
const routes: Routes = [
  { path: 'dashboard', component: StudentDashboardComponent, canActivate: [AuthGuard, RoleGuard] },
  { path: 'releves', component: RelevesComponent, canActivate: [AuthGuard, RoleGuard] },
  { path: 'profile', component: ProfileComponent, canActivate: [AuthGuard, RoleGuard] },
  { path: 'charts', component: ChartsComponent, canActivate: [AuthGuard, RoleGuard] },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class StudentRoutingModule {}

