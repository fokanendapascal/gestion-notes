import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { RelevesService } from '../../api/api/releves.service';

@Injectable({
  providedIn: 'root'
})
export class AdminRelevesService {

    constructor(
        private relevesServices: RelevesService
    ){}

    calculerMoyenne(idEtudiant: number) : Observable< number >{
        return this.relevesServices.calculerMoyenne(idEtudiant);
    }

    envoyerParEmail(idEtudiant: number, destinataire: string): Observable<string>{
        return this.relevesServices.envoyerReleveParEmail(idEtudiant, destinataire);
    }

    genererPdf(idEtudiant: number) : Observable<Array<string>> {
        return this.relevesServices.genererPdf(idEtudiant);
    }

    genererExcel(idEtudiant: number) : Observable<Array<string>> {
        return this.relevesServices.genererExcel(idEtudiant);
    }

}
