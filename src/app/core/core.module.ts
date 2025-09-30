import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { HTTP_INTERCEPTORS } from '@angular/common/http';

import { HeaderComponent } from './components/header/header.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { FooterComponent } from './components/footer/footer.component';

import { JwtInterceptor } from './services/jwt.interceptor';
import { MenuComponent } from './components/menu/menu.component';

@NgModule({
    declarations: [HeaderComponent, SidebarComponent, FooterComponent, MenuComponent],
    imports: [CommonModule, RouterModule],
    exports: [HeaderComponent, SidebarComponent, FooterComponent, MenuComponent],
    providers: [
        { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true }
    ]
})
export class CoreModule {}

