import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing-module';

import { CoreModule } from './core/core.module';
import { SharedModule } from './shared/shared.module';

import { Configuration, ApiModule } from './api';
import { environment } from '../environments/environment';
import { JwtInterceptor } from './core/services/jwt.interceptor';

export function apiConfigFactory(): Configuration {
    return new Configuration({
        basePath: environment.apiUrl,
    });
}

@NgModule({
    declarations: [
        AppComponent,
    ],
    imports: [
        BrowserModule,
        HttpClientModule,
        AppRoutingModule,
        ApiModule.forRoot(apiConfigFactory),
        CoreModule,
        SharedModule,
    ],
    providers: [
        provideBrowserGlobalErrorListeners(),
        {
            provide: HTTP_INTERCEPTORS,
            useClass: JwtInterceptor,
            multi: true,
        },
    ],
    bootstrap: [AppComponent],
})
export class AppModule {}
