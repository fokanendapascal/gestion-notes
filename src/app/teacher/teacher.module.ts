import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { TeacherRoutingModule } from './teacher-routing.module';

import { AuthGuard } from '../core/guards/auth.guard';
import { RoleGuard } from '../core/guards/role.guard';

import { TeacherDashboardComponent } from './dashboard/teacher-dashboard.component';
import { SaisieNotesComponent } from './saisie-notes/saisie-notes.component';
import { GestionMatieresComponent } from './gestion-matieres/gestion-matieres.component';

@NgModule({
  declarations: [
    TeacherDashboardComponent,
    SaisieNotesComponent,
    GestionMatieresComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    TeacherRoutingModule
  ],
  providers: [
    AuthGuard,
    RoleGuard
  ]
})
export class TeacherModule {}
