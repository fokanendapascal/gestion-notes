// src/app/admin/dashboard/admin-dashboard.component.ts

import { Component } from '@angular/core';

// Définition des types de chemins pour les onglets
export type AdminTab = 'comptes' | 'releves' | 'stats' | 'teacher-views' | 'student-views' | 'matieres';

@Component({
  selector: 'app-admin-dashboard',
  standalone: false,
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent {

    // ⭐ MIS À JOUR : Ajout des nouveaux chemins ⭐
    activeTab: AdminTab = 'comptes';

    // ⭐ MIS À JOUR : La méthode accepte les nouveaux chemins ⭐
    setTab(tab: AdminTab) {
        this.activeTab = tab;
    }
}

