import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { RegisterRequestDto } from '../../api/model/register-request-dto';
import { AuthenticationService } from '../../api/api/authentication.service';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  registerForm: FormGroup;
  loading = false;
  errorMessage: string | null = null;

  roles = [
    { label: 'Étudiant', value: 'STUDENT' },
    { label: 'Enseignant', value: 'TEACHER' },
    { label: 'Administrateur', value: 'ADMIN' },
  ];

  constructor(
    private fb: FormBuilder,
    private authService: AuthenticationService, // utiliser le service API généré
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      motDePasse: ['', [Validators.required, Validators.minLength(6)]],
      role: ['', Validators.required],
      classeId: ['']
    });

  }

  submit(): void {
    if (this.registerForm.invalid) {
      this.errorMessage = 'Veuillez remplir tous les champs obligatoires.';
      return;
    }

    this.loading = true;
    this.errorMessage = null;

    const dto: RegisterRequestDto = {
      email: this.registerForm.value.email,
      motDePasse: this.registerForm.value.motDePasse,
      nom: this.registerForm.value.nom,
      prenom: this.registerForm.value.prenom,     // Mapped from form
      role: this.registerForm.value.role,         // Mapped from form
      classeId: this.registerForm.value.classeId  // Mapped from form
    };

    this.authService.register(dto).subscribe({
      next: () => {
        this.router.navigate(['/login']);
      },
      error: (err: any) => {
        this.errorMessage = err?.error?.message || 'Une erreur est survenue lors de l\'inscription.';
        this.loading = false;
      },
      complete: () => (this.loading = false)
    });
  }

}



