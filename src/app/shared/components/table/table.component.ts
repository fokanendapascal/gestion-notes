// src/app/shared/components/table.component.ts
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-table',
  standalone: false,
  templateUrl: './table.component.html',
  styleUrl: './table.component.css'
})
export class TableComponent {
    @Input() columns: string[] = [];
    @Input() rows: any[] = [];
}
