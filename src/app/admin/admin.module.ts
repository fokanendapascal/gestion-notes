import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { NgChartsModule } from 'ng2-charts';

import { AdminRoutingModule } from './admin-routing.module';

import { AuthGuard } from '../core/guards/auth.guard';
import { RoleGuard } from '../core/guards/role.guard';

import { RelevesMasseComponent } from './releves-masse/releves-masse.component';
import { GestionComptesComponent } from './gestion-comptes/gestion-comptes.component';
import { StatistiquesComponent } from './statistiques/statistiques.component';
import { AdminDashboardComponent } from './dashboard/admin-dashboard.component';

@NgModule({
    declarations: [
        RelevesMasseComponent,
        GestionComptesComponent,
        StatistiquesComponent,
        AdminDashboardComponent
    ],
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        HttpClientModule,
        RouterModule,
        NgChartsModule,
        AdminRoutingModule,
    ],
    providers: [
        AuthGuard,
        RoleGuard
    ]
})
export class AdminModule {}
