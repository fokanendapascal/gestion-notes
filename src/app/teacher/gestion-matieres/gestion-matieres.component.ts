// src/app/teacher/gestion-matieres/gestion-matieres.component.ts

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { AdminMatieresService } from '../../core/services/admin.matieres.service';
import { MatiereDto } from '../../api/model/matiere-dto'; // Assurez-vous du bon chemin pour l'interface
import { tap, finalize } from 'rxjs';

@Component({
  selector: 'app-gestion-matieres',
  standalone: false,
  templateUrl: './gestion-matieres.component.html',
  styleUrls: ['./gestion-matieres.component.css']
})
export class GestionMatieresComponent implements OnInit {
  // Liste des matières affichées
  matieres: MatiereDto[] = [];
  // Formulaire pour l'ajout/édition
  matiereForm!: FormGroup;
  // Matière en cours d'édition (null si ajout)
  matiereToEdit: MatiereDto | null = null;
  // Texte du bouton pour l'UX
  submitButtonText: string = 'Ajouter la Matière';

  isLoading: boolean = false;

  // Injection du FormBuilder et du service API
  constructor(
    private fb: FormBuilder,
    private adminMatieresService: AdminMatieresService
  ) {
    this.createForm();
  }

  ngOnInit(): void {
    this.loadMatieres();
  }

  // Initialisation du formulaire
  private createForm(): void {
    this.matiereForm = this.fb.group({
      // L'ID est souvent omis dans le formulaire mais est nécessaire pour l'édition
      // Si l'API utilise un nom différent, ajustez ici.
      nom: ['', Validators.required],
      coefficient: ['', [Validators.required, Validators.min(1), Validators.max(10)]]
    });
  }

  // --- Opérations CRUD ---

  public loadMatieres(): void {
    this.isLoading = true;
    this.adminMatieresService.findAll().pipe(
      // On utilise finalize pour s'assurer que isLoading est désactivé quelle que soit l'issue
      finalize(() => this.isLoading = false)
    ).subscribe({
      next: (data) => {
        this.matieres = data;
      },
      error: (err) => {
        console.error("Erreur lors du chargement des matières:", err);
        // Ici, vous pourriez ajouter un affichage d'erreur utilisateur
      }
    });
  }

  public onSubmit(): void {
    if (this.matiereForm.invalid) {
      this.matiereForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    const matiereData: MatiereDto = this.matiereForm.value;

    let operation$: any;

    if (this.matiereToEdit && this.matiereToEdit.id !== undefined) {
      // MODIFICATION
      operation$ = this.adminMatieresService.modifierMatiere(this.matiereToEdit.id, matiereData);
    } else {
      // AJOUT
      operation$ = this.adminMatieresService.enregistrerMatiere(matiereData);
    }

    operation$.pipe(
      finalize(() => this.isLoading = false)
    ).subscribe({
      next: () => {
        // Recharger la liste pour voir le résultat de l'opération
        this.loadMatieres();
        this.resetForm();
      },
      error: (err: HttpErrorResponse | any) => {
        console.error("Erreur lors de l'enregistrement de la matière:", err);
        // Afficher un message d'erreur spécifique si nécessaire
      }
    });
  }

  public editMatiere(matiere: MatiereDto): void {
    this.matiereToEdit = matiere;
    this.submitButtonText = `Modifier ${matiere.nom}`;
    // patchValue car MatiereDto pourrait contenir plus de champs que le formulaire
    this.matiereForm.patchValue({
      nom: matiere.nom,
      coefficient: matiere.coefficient
    });
  }

  public deleteMatiere(matiere: MatiereDto): void {
    if (matiere.id === undefined) {
      console.error("Impossible de supprimer : ID manquant.");
      return;
    }

    if (confirm(`Êtes-vous sûr de vouloir supprimer la matière "${matiere.nom}" ?`)) {
      this.isLoading = true;
      this.adminMatieresService.delete(matiere.id).pipe(
        finalize(() => this.isLoading = false)
      ).subscribe({
        next: () => {
          this.loadMatieres(); // Recharger la liste
          this.resetForm();
        },
        error: (err) => {
          console.error("Erreur lors de la suppression:", err);
        }
      });
    }
  }

  public resetForm(): void {
    this.matiereForm.reset({
      nom: '',
      coefficient: ''
    });
    this.matiereToEdit = null;
    this.submitButtonText = 'Ajouter la Matière';
  }
}
