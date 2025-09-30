import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, of, from, switchMap, map, tap } from 'rxjs';
import { AuthRequest } from '../../api/model/auth-request';
import { AuthResponse } from '../../api/model/auth-response';
import { RegisterRequestDto } from '../../api/model/register-request-dto';
import { UtilisateurDto } from '../../api/model/utilisateur-dto';
import { ChangerMotDePasseUtilisateurDto } from '../../api/model/changer-mot-de-passe-utilisateur-dto';
import { AuthenticationService } from '../../api/api/authentication.service';
import { UtilisateursService } from '../../api/api/utilisateurs.service';

@Injectable({ providedIn: 'root' })
export class AuthService {

    // ... (propriétés inchangées)
    private currentUserSubject = new BehaviorSubject<AuthResponse | null>(this.loadConnectedUser());
    public currentUser$ = this.currentUserSubject.asObservable();

    constructor(
        private authenticationService: AuthenticationService,
        private utilisateursService: UtilisateursService,
        private router: Router
    ) {}

    // ... (login, register, changerMotDePasse, logout inchangés)

    login(request: AuthRequest): Observable<AuthResponse> {
        return this.authenticationService.login(request).pipe(
            switchMap(resp => this.parseBlob<AuthResponse>(resp)),
            tap(authResp => this.setAuthData(authResp))
        );
    }

    register(registerDto: RegisterRequestDto): Observable<AuthResponse> {
        return this.authenticationService.register(registerDto).pipe(
            switchMap(resp => this.parseBlob<AuthResponse>(resp)),
            tap(authResp => this.setAuthData(authResp))
        );
    }

    changerMotDePasse(dto: ChangerMotDePasseUtilisateurDto): Observable<void> {
        return this.utilisateursService.changePassword(dto).pipe(map(() => undefined));
    }

    /**
     * Effectue la requête de rafraîchissement de token.
     * Utilisé par l'interceptor pour obtenir un nouveau token d'accès.
     */
    refreshAccessToken(): Observable<AuthResponse> {
        const refreshToken = this.getRefreshToken();
        if (!refreshToken) {
            // Renvoie une erreur pour que l'intercepteur sache qu'il doit déconnecter
            return new Observable(observer => observer.error({ status: 401, message: "No refresh token" }));
        }

        // Assurez-vous que le modèle RefreshRequestDto existe et contient refreshToken
        return this.authenticationService.refresh({ refreshToken }).pipe(
            switchMap(resp => this.parseBlob<AuthResponse>(resp)),
            tap(authResp => this.setAuthData(authResp))
        );
    }

    // Le reste des méthodes utilitaires...

    logout(): void {
        const refreshToken = this.getRefreshToken();
        if (refreshToken) {
            this.authenticationService.logout({ refreshToken }).subscribe({
                next: () => this.clearAuthData(),
                error: () => this.clearAuthData()
            });
        } else {
            this.clearAuthData();
        }
    }

    private setAuthData(authResponse: AuthResponse): void {
        if (!authResponse) return;
        if (authResponse.accessToken) localStorage.setItem('accessToken', authResponse.accessToken);
        if (authResponse.refreshToken) localStorage.setItem('refreshToken', authResponse.refreshToken);
        localStorage.setItem('connectedUser', JSON.stringify(authResponse));
        this.currentUserSubject.next(authResponse);
    }

    private clearAuthData(): void {
        localStorage.removeItem('connectedUser');
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        this.currentUserSubject.next(null);
        this.router.navigate(['/auth/login']);
    }

    getAccessToken(): string | null { return localStorage.getItem('accessToken'); }
    getRefreshToken(): string | null { return localStorage.getItem('refreshToken'); }

    isLoggedIn(): boolean { return !!this.getConnectedUser() && !!this.getAccessToken(); }
    getConnectedUser(): AuthResponse | null { return this.currentUserSubject.value; }
    hasRole(role: string): boolean { const user = this.getConnectedUser(); return user?.role === role; }
    getRoles(): string[] { const user = this.getConnectedUser(); return user?.role ? [user.role] : []; }

    getUserByEmail(email?: string) {
        return email ? this.utilisateursService.findUtilisateurByEmail(email) : of();
    }

    get currentUserFull$(): Observable<UtilisateurDto | null> {
        return this.currentUser$.pipe(
            switchMap(authResp => {
                if (authResp?.email) {
                    return this.getUserByEmail(authResp.email);
                }
                return of(null);
            })
        );
    }

    private loadConnectedUser(): AuthResponse | null {
        const userString = localStorage.getItem('connectedUser');
        return userString ? JSON.parse(userString) as AuthResponse : null;
    }

    private parseBlob<T>(response: T | Blob): Observable<T> {
        if (response && typeof (response as Blob).text === 'function') {
            return from((response as Blob).text()).pipe(map(jsonText => JSON.parse(jsonText) as T));
        }
        return of(response as T);
    }


}











