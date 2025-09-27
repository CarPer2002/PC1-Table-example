import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { HolidaysService } from '../../services/holidays.service';
import { Holiday } from '../../models/holidays.model';

@Component({
  selector: 'app-cats-table',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatCardModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './holidays-table.component.html',
  styleUrls: ['./holidays-table.component.css']
})
export class HolidaysTableComponent implements OnInit {
  displayedColumns: string[] = ['name', 'description', 'date', 'type'];
  dataSource = new MatTableDataSource<Holiday>([]);

  loading = true;
  error: string | null = null;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private holidaysService: HolidaysService) {}

  ngOnInit(): void {
    this.holidaysService.getBreeds().subscribe({
      next: (data) => {
        console.log('Datos recibidos de la API:', data);
        this.dataSource = new MatTableDataSource<Holiday>(data);
        this.dataSource.paginator = this.paginator;
        this.loading = false;
      },
      error: () => {
        this.error = 'Error loading cat breeds';
        this.loading = false;
      }
    });
  }

  formatWeight(weight: { metric: string }): string {
    return weight?.metric ? `${weight.metric} kg` : 'N/A';
  }
}
