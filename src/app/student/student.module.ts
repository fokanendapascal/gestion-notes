import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { StudentRoutingModule } from './student-routing.module';

import { AuthGuard } from '../core/guards/auth.guard';
import { RoleGuard } from '../core/guards/role.guard';

import { StudentDashboardComponent } from './dashboard/student-dashboard.component';
import { RelevesComponent } from './releves/releves.component';
import { ProfileComponent } from './profile/profile.component';
import { ChartsComponent } from './charts/charts.component';

@NgModule({
  declarations: [
    StudentDashboardComponent,
    RelevesComponent,
    ProfileComponent,
    ChartsComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    StudentRoutingModule
  ],
  providers: [
   AuthGuard,
   RoleGuard
  ]
})
export class StudentModule {}
