// src/app/teacher/saisie-notes/saisie-notes.component.ts

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http'; // Pour un meilleur typage des erreurs

// Assurez-vous que ces chemins d'importation des services et DTOs sont corrects
import { AdminClassesService } from '../../core/services/admin.classes.service';
import { AdminMatieresService } from '../../core/services/admin.matieres.service';
import { AdminNotesService } from '../../core/services/admin.notes.service';

import { ClasseDto } from '../../api/model/classe-dto';
import { MatiereDto } from '../../api/model/matiere-dto';
import { NoteDto } from '../../api/model/note-dto';
import { UtilisateurLightDto } from '../../api/model/utilisateur-light-dto';

@Component({
  selector: 'app-saisie-notes',
  // Si votre module parent est un NgModule, 'standalone: false' est correct.
  standalone: false,
  templateUrl: './saisie-notes.component.html',
  styleUrls: ['./saisie-notes.component.css']
})
export class SaisieNotesComponent implements OnInit {

  // Listes de données
  classes: ClasseDto[] = [];
  matieres: MatiereDto[] = [];
  etudiants: UtilisateurLightDto[] = [];
  notes: NoteDto[] = [];

  // Sélections utilisateur
  selectedClasse?: ClasseDto;
  selectedMatiere?: MatiereDto;

  // État du formulaire
  noteToEditId?: number;
  noteForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private classesService: AdminClassesService,
    private matieresService: AdminMatieresService,
    private notesService: AdminNotesService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadClasses();
  }

  // --- Initialisation et chargement des données de base ---

  initForm() {
    this.noteForm = this.fb.group({
      // L'ID étudiant est souvent une chaîne dans le formulaire select HTML
      etudiantId: ['', Validators.required],
      valeur: ['', [Validators.required, Validators.min(0), Validators.max(20)]],
      commentaire: ['']
    });
  }

  loadClasses() {
    this.classesService.findAll().subscribe({
      next: (data: ClasseDto[]) => this.classes = data,
      error: (err: HttpErrorResponse) => console.error("Erreur chargement classes:", err)
    });
  }

  // --- Gestion des sélections (Classes et Matières) ---

  onSelectClasse(classe: ClasseDto) {
    this.selectedClasse = classe;
    this.etudiants = classe.etudiants || [];
    this.selectedMatiere = undefined;
    this.matieres = [];
    this.notes = [];

    // CHARGER LES MATIÈRES DE CETTE CLASSE
    this.matieresService.findAll().subscribe({
      next: (data: MatiereDto[]) => {
        // Filtrage des matières liées à la classe sélectionnée
        this.matieres = data.filter(m => m.classe?.id === classe.id);
      },
      error: (err: HttpErrorResponse) => console.error("Erreur chargement matières:", err)
    });
  }

  onSelectMatiere(matiere: MatiereDto) {
    this.selectedMatiere = matiere;
    this.loadNotes();
  }

  // --- Opérations CRUD sur les Notes ---

  loadNotes() {
    if (!this.selectedMatiere) return;

    this.notesService.findAll().subscribe({
      next: (data: NoteDto[]) => {
        // Filtrer les notes pour la matière sélectionnée ET les étudiants de la classe sélectionnée
        this.notes = data.filter(n =>
          n.matiere?.id === this.selectedMatiere?.id &&
          n.etudiant?.id !== undefined &&
          this.etudiants.some(e => e.id === n.etudiant?.id)
        );
      },
      error: (err: HttpErrorResponse) => console.error("Erreur chargement notes:", err)
    });
  }

  /**
   * Ajoute ou modifie une note.
   */
  addNote() {
    if (!this.noteForm.valid || !this.selectedMatiere || !this.noteForm.value.etudiantId) return;

    const etudiantId = Number(this.noteForm.value.etudiantId); // Convertit l'ID du formulaire en nombre
    const etudiant = this.etudiants.find(e => e.id === etudiantId);

    if (!etudiant) {
        console.error("Erreur: Étudiant non trouvé pour l'ID:", etudiantId);
        return;
    }

    const noteData: NoteDto = {
      valeur: this.noteForm.value.valeur,
      commentaire: this.noteForm.value.commentaire,
      // On envoie seulement les ID de l'étudiant et de la matière à l'API
      etudiant: { id: etudiant.id } as UtilisateurLightDto,
      matiere: { id: this.selectedMatiere.id } as MatiereDto
    };

    if (this.noteToEditId) {
      // MODIFICATION
      this.notesService.modifierNote(this.noteToEditId, { ...noteData, id: this.noteToEditId }).subscribe({
        next: () => {
            this.loadNotes();
            this.resetForm();
        },
        error: (err: HttpErrorResponse) => console.error("Erreur de modification:", err)
      });
    } else {
      // AJOUT
      this.notesService.enregistrerNote(noteData).subscribe({
        next: () => {
            this.loadNotes();
            this.resetForm();
        },
        error: (err: HttpErrorResponse) => console.error("Erreur d'enregistrement:", err)
      });
    }
  }

  editNote(note: NoteDto) {
    this.noteToEditId = note.id;
    this.noteForm.patchValue({
      // L'ID étudiant doit être patché comme string si le formulaire l'attend comme tel (select)
      etudiantId: note.etudiant?.id?.toString(),
      valeur: note.valeur,
      commentaire: note.commentaire
    });
  }

  deleteNote(note: NoteDto) {
    if (!note.id || !confirm('Voulez-vous vraiment supprimer cette note ?')) return;

    this.notesService.delete(note.id).subscribe({
      next: () => this.loadNotes(),
      error: (err: HttpErrorResponse) => console.error("Erreur de suppression:", err)
    });
  }

  // --- Fonctions utilitaires du composant ---

  /**
   * Méthode essentielle pour corriger l'erreur TS2339.
   * Réinitialise le formulaire et l'état d'édition.
   */
  public resetForm(): void {
    this.noteForm.reset({
        etudiantId: '',
        valeur: '',
        commentaire: ''
    });

    this.noteToEditId = undefined;
  }

  /**
   * Assure que la valeur de la note reste entre 0 et 20.
   */
  validateNote(event: any) {
    let valeur = parseFloat(event.target.value);

    // Si la valeur n'est pas un nombre, on sort ou on met 0.
    if (isNaN(valeur)) {
        this.noteForm.get('valeur')?.setValue(0, { emitEvent: false });
        return;
    }

    // Clipping entre 0 et 20
    if (valeur < 0) valeur = 0;
    if (valeur > 20) valeur = 20;

    this.noteForm.get('valeur')?.setValue(valeur, { emitEvent: false });
  }

  get submitButtonText(): string {
    return this.noteToEditId ? 'Modifier la Note' : 'Enregistrer la Note';
  }

  /**
   * Utilisé dans le template pour afficher le nom de l'étudiant à partir de son ID
   */
  getEtudiantNom(id: number | undefined): string {
    if (id === undefined) return 'Inconnu';
    const etudiant = this.etudiants.find(e => e.id === id);
    return etudiant ? `${etudiant.prenom} ${etudiant.nom}` : 'Inconnu';
  }
}
