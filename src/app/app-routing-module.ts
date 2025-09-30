import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { RoleGuard } from './core/guards/role.guard';
import { SharedModule } from './shared/shared.module';

const routes: Routes = [
    {
        path: 'student',
        loadChildren: () => import('./student/student.module').then(m => m.StudentModule),
        canActivateChild: [AuthGuard, RoleGuard],
        data: { roles: ['STUDENT'] }
    },
    {
        path: 'teacher',
        loadChildren: () => import('./teacher/teacher.module').then(m => m.TeacherModule),
        canActivateChild: [AuthGuard, RoleGuard],
        data: { roles: ['TEACHER'] }
    },
    {
        path: 'admin',
        loadChildren: () => import('./admin/admin.module').then(m => m.AdminModule),
        canLoad: [RoleGuard],
        canActivateChild: [AuthGuard, RoleGuard],
        data: { roles: ['ADMIN'] }
    },
    {
        path: 'auth',
        loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule)
    },
    // Route Access Denied
    {
        path: 'access-denied',
        loadChildren: () => import('./shared/shared.module').then(m => m.SharedModule)
    },

    { path: '', redirectTo: 'auth/login', pathMatch: 'full' },
    { path: '**', redirectTo: 'auth/login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes), SharedModule],
  exports: [RouterModule]
})
export class AppRoutingModule {}









