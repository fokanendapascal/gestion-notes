import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent {
    protected readonly title = signal('gestion-notes');

    // État pour la barre latérale en mode Desktop (réduite vs étendue)
    isSidebarCollapsed: boolean = false;

    // État pour la barre latérale en mode Mobile (ouverte vs fermée)
    isSidebarOpen: boolean = false;

    constructor() { }

    ngOnInit(): void {
      // Initialisation ou chargement des données initiales ici
    }

    /**
     * Méthode appelée par l'événement (collapsedChange) de la SidebarComponent
     * pour mettre à jour l'état de la marge du contenu principal.
     */
    onCollapseChange(collapsed: boolean): void {
      this.isSidebarCollapsed = collapsed;
    }

    /**
     * Ouvre la barre latérale pour la vue mobile.
     * Cette méthode est liée au bouton burger dans le header.
     */
    toggleSidebar(): void {
      this.isSidebarOpen = !this.isSidebarOpen;
    }

    /**
     * Ferme la barre latérale mobile (utilisée par l'overlay).
     */
    closeSidebar(): void {
      this.isSidebarOpen = false;
    }
}
