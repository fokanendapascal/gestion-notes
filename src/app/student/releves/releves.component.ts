import { Component, Input, OnInit } from '@angular/core';
import { AdminRelevesService } from '../../core/services/admin.releves.service';

@Component({
  selector: 'app-releves',
  standalone: false,
  templateUrl: './releves.component.html',
  styleUrls: ['./releves.component.css']
})
export class RelevesComponent implements OnInit {
  @Input() studentId?: number;

  constructor(private relevesService: AdminRelevesService) {}

  ngOnInit(): void {}

  downloadPdf() {
    if (!this.studentId) return;
    this.relevesService.genererPdf(this.studentId).subscribe(blobData => {
      const blob = new Blob(blobData as any, { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'releve.pdf';
      a.click();
      window.URL.revokeObjectURL(url);
    });
  }

  downloadExcel() {
    if (!this.studentId) return;
    this.relevesService.genererExcel(this.studentId).subscribe(data => {
      console.log('Excel généré', data);
    });
  }
}
