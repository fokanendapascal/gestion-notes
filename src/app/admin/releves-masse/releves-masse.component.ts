import { Component} from '@angular/core';
import { AdminRelevesService } from '../../core/services/admin.releves.service';

@Component({
    selector: 'app-releves-masse',
    standalone: false,
    templateUrl: './releves-masse.component.html',
    styleUrl: './releves-masse.component.css'
})
export class RelevesMasseComponent {

    idEtudiant!: number;
    email!: string;
    message: string = '';

    constructor(private adminRelevesService: AdminRelevesService) {}

    genererPdf() {
      this.adminRelevesService.genererPdf(this.idEtudiant).subscribe({
        next: res => this.message = `PDF généré avec succès: ${res}`,
        error: () => this.message = 'Erreur lors de la génération du PDF'
      });
    }

    genererExcel() {
      this.adminRelevesService.genererExcel(this.idEtudiant).subscribe({
        next: res => this.message = `Excel généré avec succès: ${res}`,
        error: () => this.message = 'Erreur lors de la génération de l’Excel'
      });
    }

    envoyerParEmail() {
      this.adminRelevesService.envoyerParEmail(this.idEtudiant, this.email).subscribe({
        next: res => this.message = `Relevé envoyé: ${res}`,
        error: () => this.message = 'Erreur lors de l’envoi'
      });
    }

}
