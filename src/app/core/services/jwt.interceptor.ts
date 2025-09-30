import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject } from 'rxjs';
import { catchError, filter, take, switchMap } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {

    private isRefreshing = false;
    private refreshTokenSubject: BehaviorSubject<any> = new BehaviorSubject<any>(null);

    constructor(private auth: AuthService) {}

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        let request = req;
        const token = this.auth.getAccessToken();

        // 1. Attach the Access Token to the request
        if (token) {
            request = this.addToken(req, token);
        }

        // 2. Handle errors, specifically 401 Unauthorized
        return next.handle(request).pipe(
            catchError(error => {
                if (error instanceof HttpErrorResponse && error.status === 401) {
                    // Check if the request is not for the refresh endpoint itself
                    if (!request.url.includes('/auth/refresh')) {
                      return this.handle401Error(request, next);
                    }
                }
                return throwError(() => error);
            })
        );
    }

    // Helper function to attach the token
    private addToken(request: HttpRequest<any>, token: string) {
        return request.clone({
            setHeaders: {
                Authorization: `Bearer ${token}`
            }
        });
    }

    // Logic to refresh the token and retry the original request
    private handle401Error(request: HttpRequest<any>, next: HttpHandler) {
        if (!this.isRefreshing) {
            this.isRefreshing = true;
            this.refreshTokenSubject.next(null); // Clear previous token

            // Call the service method to get a new token pair
            return this.auth.refreshAccessToken().pipe(
                switchMap((response: any) => {
                    this.isRefreshing = false;
                    // Set the new Access Token for immediate use
                    this.refreshTokenSubject.next(response.accessToken);

                    // Retry the original failed request with the new token
                    return next.handle(this.addToken(request, response.accessToken));
                }),
                catchError((err: any) => {
                    this.isRefreshing = false;
                    // If refresh fails (e.g., Refresh Token is also expired), log out the user
                    this.auth.logout();
                    return throwError(() => err);
                })
            );
        } else {
            // If a refresh is already in progress, wait for the new token
            return this.refreshTokenSubject.pipe(
                filter(token => token != null), // Wait until the new token is available
                take(1), // Take the first value and complete
                switchMap(jwt => {
                    // Retry the original request with the new token
                    return next.handle(this.addToken(request, jwt));
                })
            );
        }
    }
}

