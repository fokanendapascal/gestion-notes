import { Component, OnInit, Output, EventEmitter  } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: false,
  templateUrl: './sidebar.component.html',
  // On retire le styleUrls car les classes Tailwind sont dans le HTML
  // styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {

    // Gère l'état de la barre latérale : 'true' si réduite, 'false' si ouverte.
    isCollapsed: boolean = false;

    // L'Output émet un boolean, ce qui correspond à la signature attendue par AppComponent
    @Output() collapsedChange = new EventEmitter<boolean>();

    constructor(
        private router: Router
    ) { }

    ngOnInit(): void {
        // Émet l'état initial pour que le parent puisse définir la marge au chargement
        this.collapsedChange.emit(this.isCollapsed);
    }

    /**
     * Inverse l'état de la barre latérale et notifie le composant parent.
     */
    toggleCollapse(): void {
      // 1. Inverse l'état
      this.isCollapsed = !this.isCollapsed;

      // 2. Émet le NOUVEL état pour informer le AppComponent
      this.collapsedChange.emit(this.isCollapsed);
    }

    logout(): void {
        this.router.navigate(['/auth/login']);
    }
}
