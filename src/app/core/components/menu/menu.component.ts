import { Component, OnInit, Input } from '@angular/core';
import { MenuService } from '../../services/menu.service';
import { MenuItem } from '../../models/menu.model';

@Component({
    selector: 'app-menu',
    standalone: false,
    templateUrl: './menu.component.html',
    styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {

    // 👈 Ajoutez l'Input pour recevoir l'état de réduction de la Sidebar
    @Input() isSidebarCollapsed: boolean = false;

    /** Le tableau des éléments de menu filtrés et prêts à être affichés */
    menuItems: MenuItem[] = [];

    // Injecte le MenuService
    constructor(public menuService: MenuService) {}

    ngOnInit(): void {
        // Récupère les éléments de menu filtrés en fonction des rôles de l'utilisateur
        this.menuItems = this.menuService.getMenu();
    }

    /**
     * Méthode pour suivre les éléments du menu dans le *ngFor.
     * Améliore les performances lors de la mise à jour des listes.
     */
    trackByPath(index: number, item: MenuItem): string {
      return item.path;
    }
}
