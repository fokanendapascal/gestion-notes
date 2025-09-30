import { Component, OnInit } from '@angular/core';
import { NoteDto } from '../../api/model/note-dto';
import { AdminNotesService } from '../../core/services/admin.notes.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
    selector: 'app-student-dashboard',
    standalone: false,
    templateUrl: './student-dashboard.component.html',
    styleUrls: ['./student-dashboard.component.css']
})
export class StudentDashboardComponent implements OnInit {

    notes: NoteDto[] = [];
    private allStudentNotes: NoteDto[] = [];

    studentId?: number;
    selectedSemestre?: number;

    constructor(
        private notesService: AdminNotesService,
        private authService: AuthService
    ) {}

    ngOnInit(): void {
        this.authService.currentUserFull$.subscribe(user => {
            if (user && user.id) {
                this.studentId = user.id;
                this.loadAllStudentNotes();
            }
        });
    }

    loadAllStudentNotes() {
        if (!this.studentId) return;

        this.notesService.findAll().subscribe(notes => {
            this.allStudentNotes = notes.filter(n => n.etudiant?.id === this.studentId);
            this.notes = this.allStudentNotes;
        });
    }

    filterSemestre(semestre?: number) {
        this.selectedSemestre = semestre;
        this.notes = semestre ? this.allStudentNotes.filter(n => n.semestre === semestre) : this.allStudentNotes;
    }
}



