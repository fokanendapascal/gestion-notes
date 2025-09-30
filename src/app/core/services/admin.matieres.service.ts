import { Injectable } from '@angular/core';
import { Observable, of, map, switchMap, from } from 'rxjs';
import { MatieresService } from '../../api/api/matieres.service';
import { MatiereDto } from '../../api/model/matiere-dto';

@Injectable({
  providedIn: 'root'
})
export class AdminMatieresService {

    constructor(
        private matieresService: MatieresService
    ){}

    /**
     * Utility function to convert a potential Blob response (often JSON) into a parsed object or array.
     */
    private parseBlob<T>(response: T | Blob): Observable<T> {
        if (response && typeof (response as Blob).text === 'function') {
            // Converts Blob's Promise<string> to Observable<T>
            return from((response as Blob).text()).pipe(
                map(jsonText => JSON.parse(jsonText) as T)
            );
        }
        return of(response as T);
    }


    enregistrerMatiere(matiereDto : MatiereDto) : Observable< MatiereDto >{
        return this.matieresService.saveMatiere(matiereDto).pipe(
             // 1. Use the dedicated utility function
            switchMap(response => this.parseBlob<MatiereDto>(response))
        );
    }

    modifierMatiere(id: number, matiereDto: MatiereDto): Observable<MatiereDto> {
        return this.matieresService.updateMatiere(id, matiereDto).pipe(
             // 2. Use the dedicated utility function
            switchMap(response => this.parseBlob<MatiereDto>(response))
        );
    }

    findAll(): Observable < MatiereDto [] > {
       // 3. APPLY the Blob parsing logic to findAll() to fix the "API returned non-array data: Blob" error
       return this.matieresService.findAllMatieres().pipe(
           switchMap(response => this.parseBlob<MatiereDto[]>(response))
       );
    }

    findById(idMatiere : number): Observable< MatiereDto >{
        // 4. APPLY the Blob parsing logic to findById() as it returns a single object
        return this.matieresService.findMatiereById(idMatiere).pipe(
            switchMap(response => this.parseBlob<MatiereDto>(response))
        );
    }

    delete(id: number): Observable<any>{
        // 5. Deletion often returns void or a simple status, but we apply the parsing
        // in case the API returns a Blob for non-204 responses.
        return this.matieresService.deleteMatiere(id).pipe(
             switchMap(response => this.parseBlob<any>(response))
        );
    }
}
