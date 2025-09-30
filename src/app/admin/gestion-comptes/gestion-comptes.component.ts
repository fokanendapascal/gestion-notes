import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../../core/services/user.service';
import { UtilisateurDto } from '../../api/model/utilisateur-dto';

@Component({
    selector: 'app-gestion-comptes',
    standalone: false,
    templateUrl: './gestion-comptes.component.html',
    styleUrls: ['./gestion-comptes.component.css']
})
export class GestionComptesComponent implements OnInit {

    utilisateurs: UtilisateurDto[] = [];
    form!: FormGroup;
    selectedUser?: UtilisateurDto;
    searchEmail: string = '';
    isEditing = false;

    constructor(
        private userService: UserService,
        private fb: FormBuilder
    ) {}

    ngOnInit(): void {
        this.initForm();
        this.loadUsers();
    }

    initForm() {
        this.form = this.fb.group({
            id: [null],
            nom: ['', Validators.required],
            prenom: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            motDePasse: [''],
            role: ['', Validators.required]
        });
    }

    loadUsers() {
        this.userService.findAll().subscribe({
            next: users => this.utilisateurs = users,
            error: err => console.error('Erreur chargement utilisateurs', err)
        });
    }

    saveUser() {
        if (this.form.invalid) return;

        const utilisateur: UtilisateurDto = this.form.value;

        if (this.isEditing && utilisateur.id) {
            this.userService.modifierUtilisateur(utilisateur.id, utilisateur).subscribe({
                next: () => {
                  this.loadUsers();
                  this.cancelEdit();
                },
                error: err => console.error('Erreur modification utilisateur', err)
            });
        } else {
            this.userService.enregistrerUtilisateur(utilisateur).subscribe({
                next: () => {
                    this.loadUsers();
                    this.form.reset();
                },
                error: err => console.error('Erreur création utilisateur', err)
            });
        }
    }

    editUser(user: UtilisateurDto) {
        this.isEditing = true;
        this.form.patchValue(user);
        this.selectedUser = user;
    }

    cancelEdit() {
        this.isEditing = false;
        this.form.reset();
        this.selectedUser = undefined;
    }

    deleteUser(id: number) {
        if (confirm('Voulez-vous vraiment supprimer cet utilisateur ?')) {
            this.userService.delete(id).subscribe({
                next: () => this.loadUsers(),
                error: err => console.error('Erreur suppression utilisateur', err)
            });
        }
    }

    searchByEmail() {
        if (!this.searchEmail.trim()) {
            this.loadUsers();
            return;
        }

        this.userService.findByEmail(this.searchEmail).subscribe({
            next: user => this.utilisateurs = user ? [user] : [],
            error: err => console.error('Erreur recherche utilisateur', err)
        });
    }
}





