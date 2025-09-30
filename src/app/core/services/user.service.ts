import { Injectable } from '@angular/core';
import { Observable, from, of, switchMap, map } from 'rxjs';
import { UtilisateursService } from '../../api/api/utilisateurs.service';
import { UtilisateurDto } from '../../api/model/utilisateur-dto';

@Injectable({ providedIn: 'root' })
export class UserService {

    constructor(private utilisateursService: UtilisateursService) {}

    private parseBlob<T>(response: T | Blob): Observable<T> {
        if (response && typeof (response as Blob).text === 'function') {
            return from((response as Blob).text()).pipe(map(jsonText => JSON.parse(jsonText) as T));
        }
        return of(response as T);
    }

    enregistrerUtilisateur(utilisateurDto: UtilisateurDto): Observable<UtilisateurDto> {
        return this.utilisateursService.saveUtilisateur(utilisateurDto).pipe(
            switchMap(resp => this.parseBlob<UtilisateurDto>(resp))
        );
    }

    modifierUtilisateur(id: number, utilisateurDto: UtilisateurDto): Observable<UtilisateurDto> {
        return this.utilisateursService.updateUtilisateur(id, utilisateurDto).pipe(
            switchMap(resp => this.parseBlob<UtilisateurDto>(resp))
        );
    }

    // Correction: Application de parseBlob pour s'assurer que l'array est bien parsé depuis un Blob
    findAll(): Observable<UtilisateurDto[]> {
        return this.utilisateursService.findAllUtilisateur().pipe(
            switchMap(resp => this.parseBlob<UtilisateurDto[]>(resp))
        );
    }

    // Correction: Application de parseBlob
    findById(id: number): Observable<UtilisateurDto> {
        return this.utilisateursService.findUtilisateurById(id).pipe(
            switchMap(resp => this.parseBlob<UtilisateurDto>(resp))
        );
    }

    // Correction: Application de parseBlob
    findByEmail(email: string): Observable<UtilisateurDto> {
        return this.utilisateursService.findUtilisateurByEmail(email).pipe(
            switchMap(resp => this.parseBlob<UtilisateurDto>(resp))
        );
    }

    // Correction: Application de parseBlob (même pour le type 'any', au cas où la réponse est un Blob vide)
    delete(id: number): Observable<any> {
        return this.utilisateursService.deleteUtilisateur(id).pipe(
            switchMap(resp => this.parseBlob<any>(resp))
        );
    }
}


