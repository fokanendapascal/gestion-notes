import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthRequest } from '../../api/model/auth-request';
import { AuthService } from '../../core/services/auth.service';
import { redirectByRoles } from '../../core/utils/role-routing';
import { AuthResponse } from '../../api/model/auth-response';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

    authRequest: AuthRequest = {
        email: '',
        motDePasse: ''
    };

    errorMessage = '';
    isLoading = false;
    showPassword = false;

    constructor(
        private authService: AuthService,
        private router: Router
    ) {}

    ngOnInit(): void {
        // 🔹 Si déjà connecté, rediriger vers dashboard
        if (this.authService.isLoggedIn()) {
            redirectByRoles(this.router, this.authService.getRoles());
        }
    }

    login(): void {
        if (!this.authRequest.email || !this.authRequest.motDePasse) {
          this.errorMessage = "Email et mot de passe sont requis";
          return;
        }

        this.isLoading = true;
        this.errorMessage = '';

        console.log('Tentative login avec:', this.authRequest);

        this.authService.login(this.authRequest).subscribe({
            next: (authResponse: AuthResponse) => {
                this.isLoading = false;

                if (!authResponse) {
                    this.errorMessage = "Échec de l'authentification : utilisateur introuvable.";
                    return;
                }

                console.log('✅ Utilisateur connecté:', authResponse);

                // 🔹 Redirection par rôle
                const roles = authResponse.role ? [authResponse.role] : [];
                redirectByRoles(this.router, roles);
            },
            error: err => {
                this.isLoading = false;
                this.errorMessage = "Email et/ou mot de passe incorrect";
                console.error('❌ Erreur login:', err);
            }
        });
    }
}














