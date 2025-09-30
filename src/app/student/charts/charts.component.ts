import { Component, AfterViewInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Chart, ChartConfiguration } from 'chart.js';
import { NoteDto } from '../../api/model/note-dto';

@Component({
  selector: 'app-student-charts',
  standalone: false,
  templateUrl: './charts.component.html',
  styleUrl: './charts.component.css'
})
export class ChartsComponent implements AfterViewInit, OnChanges {

  @Input() notes: NoteDto[] = [];
  chart!: Chart;

  ngAfterViewInit(): void {
    this.initChart();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['notes'] && this.chart) {
      this.updateChart();
    }
  }

  initChart() {
    const ctx = document.getElementById('moyenneChart') as HTMLCanvasElement;
    this.chart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Semestre 1', 'Semestre 2'],
        datasets: [{ label: 'Moyenne', data: [0, 0], backgroundColor: ['#3B82F6', '#10B981'] }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: true } },
        scales: { y: { beginAtZero: true, max: 20 } }
      }
    });
    this.updateChart();
  }

  updateChart() {
    const moyenneS1 = this.notes.filter(n => n.semestre === 1)
                                .reduce((sum, n) => sum + (n.valeur ?? 0), 0) /
                     Math.max(this.notes.filter(n => n.semestre === 1).length, 1);

    const moyenneS2 = this.notes.filter(n => n.semestre === 2)
                                .reduce((sum, n) => sum + (n.valeur ?? 0), 0) /
                     Math.max(this.notes.filter(n => n.semestre === 2).length, 1);

    this.chart.data.datasets[0].data = [moyenneS1, moyenneS2];
    this.chart.update();
  }
}
