import { Component } from '@angular/core';

@Component({
  selector: 'app-teacher-dashboard',
  standalone: false,
  templateUrl: './teacher-dashboard.component.html',
  styleUrls: ['./teacher-dashboard.component.css']
})
export class TeacherDashboardComponent {
  activeTab: 'matieres' | 'notes' = 'matieres';

  setTab(tab: 'matieres' | 'notes') {
    this.activeTab = tab;
  }
}
