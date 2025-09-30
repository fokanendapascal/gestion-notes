import { Injectable } from '@angular/core';
import { Observable, from, of, switchMap, map } from 'rxjs';
import { ClassesService } from '../../api/api/classes.service';
import { ClasseDto } from '../../api/model/classe-dto';

@Injectable({
  providedIn: 'root'
})
export class AdminClassesService {

    constructor(private classesService: ClassesService) {}

    private parseBlob<T>(response: T | Blob): Observable<T> {
        if (response && typeof (response as Blob).text === 'function') {
            return from((response as Blob).text()).pipe(map(jsonText => JSON.parse(jsonText) as T));
        }
        return of(response as T);
    }

    enregistrerClasse(classeDto: ClasseDto): Observable<ClasseDto> {
        return this.classesService.saveClasse(classeDto).pipe(
            switchMap(resp => this.parseBlob<ClasseDto>(resp))
        );
    }

    modifierClasse(id: number, classeDto: ClasseDto): Observable<ClasseDto> {
        return this.classesService.updateClasse(id, classeDto).pipe(
            switchMap(resp => this.parseBlob<ClasseDto>(resp))
        );
    }

    // Correction: Application de parseBlob pour s'assurer que l'array est bien parsé depuis un Blob
    findAll(): Observable<ClasseDto[]> {
        return this.classesService.findAllClasse().pipe(
            switchMap(resp => this.parseBlob<ClasseDto[]>(resp))
        );
    }

    // Correction: Application de parseBlob
    findById(id: number): Observable<ClasseDto> {
        return this.classesService.findClasseById(id).pipe(
            switchMap(resp => this.parseBlob<ClasseDto>(resp))
        );
    }

    // Correction: Application de parseBlob (même pour le type 'any', au cas où la réponse est un Blob vide)
    delete(id: number): Observable<any> {
        return this.classesService.deleteClasse(id).pipe(
            switchMap(resp => this.parseBlob<any>(resp))
        );
    }
}
