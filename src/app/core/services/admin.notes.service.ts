import { Injectable } from '@angular/core';
import { Observable, from, of, switchMap, map } from 'rxjs';
import { NotesService } from '../../api/api/notes.service';
import { NoteDto } from '../../api/model/note-dto';

@Injectable({
  providedIn: 'root'
})
export class AdminNotesService {

    constructor(private notesService: NotesService) {}

    private parseBlob<T>(response: T | Blob): Observable<T> {
        if (response && typeof (response as Blob).text === 'function') {
            return from((response as Blob).text()).pipe(map(jsonText => JSON.parse(jsonText) as T));
        }
        return of(response as T);
    }

    enregistrerNote(noteDto: NoteDto): Observable<NoteDto> {
        return this.notesService.saveNote(noteDto).pipe(
            switchMap(resp => this.parseBlob<NoteDto>(resp))
        );
    }

    modifierNote(id: number, noteDto: NoteDto): Observable<NoteDto> {
        return this.notesService.updateNote(id, noteDto).pipe(
            switchMap(resp => this.parseBlob<NoteDto>(resp))
        );
    }

    // Correction: Application de parseBlob pour s'assurer que l'array est bien parsé depuis un Blob
    findAll(): Observable<NoteDto[]> {
        return this.notesService.findAllNotes().pipe(
            switchMap(resp => this.parseBlob<NoteDto[]>(resp))
        );
    }

    // Correction: Application de parseBlob
    findById(id: number): Observable<NoteDto> {
        return this.notesService.findNoteById(id).pipe(
            switchMap(resp => this.parseBlob<NoteDto>(resp))
        );
    }

    // Correction: Application de parseBlob (même pour le type 'any', au cas où la réponse est un Blob vide)
    delete(id: number): Observable<any> {
        return this.notesService.deleteNote(id).pipe(
            switchMap(resp => this.parseBlob<any>(resp))
        );
    }

}
