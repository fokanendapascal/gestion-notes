import { Component, OnInit } from '@angular/core';
import { ChartData, ChartOptions } from 'chart.js';
import { UserService } from '../../core/services/user.service';
import { UtilisateurDto } from '../../api/model/utilisateur-dto';

// Import necessary type for Chart.js update
import { ChartType } from 'chart.js';

@Component({
    selector: 'app-statistiques',
    standalone: false,
    templateUrl: './statistiques.component.html',
    styleUrls: ['./statistiques.component.css']
})
export class StatistiquesComponent implements OnInit {

    // 1. Correct Initialization: this prevents 'filter is not a function' error.
    utilisateurs: UtilisateurDto[] = [];

    // Add chart type property for better compatibility with Angular Chart modules
    public pieChartType: ChartType = 'pie';

    pieChartData: ChartData<'pie', number[], string | string[]> = {
        labels: ['Étudiants', 'Enseignants', 'Administrateurs'],
        datasets: [{
            data: [0, 0, 0],
            backgroundColor: ['#3b82f6', '#f59e0b', '#ef4444']
        }]
    };

    pieChartOptions: ChartOptions<'pie'> = {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom'
            }
        }
    };

    // 2. Add property to trigger chart refresh (required by some Angular Chart libraries)
    public chartNeedsUpdate: boolean = true;

    constructor(private userService: UserService) {}

    ngOnInit(): void {
        this.loadUsers();
    }

    private loadUsers(): void {
        // Ensure that userService.findAll() returns Observable<UtilisateurDto[]>
        this.userService.findAll().subscribe({
            next: users => {
                // Defensive check to ensure we received an array
                if (Array.isArray(users)) {
                    this.utilisateurs = users;
                    this.updateStats();
                } else {
                    console.warn('API returned non-array data:', users);
                    this.utilisateurs = []; // Safety first
                }
            },
            error: err => {
                console.error('Erreur lors du chargement des utilisateurs', err);
                this.utilisateurs = []; // Reset on error
                this.updateStats(); // Update stats with 0s after error
            }
        });
    }

    private updateStats(): void {
        // Your logic for filtering is correct, assuming the roles are correctly defined.
        const nbEtudiants = this.utilisateurs.filter(u => u.role === UtilisateurDto.RoleEnum.Student).length;
        const nbEnseignants = this.utilisateurs.filter(u => u.role === UtilisateurDto.RoleEnum.Teacher).length;
        const nbAdmins = this.utilisateurs.filter(u => u.role === UtilisateurDto.RoleEnum.Admin).length;

        // Update the data array
        this.pieChartData.datasets[0].data = [nbEtudiants, nbEnseignants, nbAdmins];

        // 3. Toggle property to force chart redraw (essential for Chart.js in Angular)
        this.chartNeedsUpdate = true;
    }
}


