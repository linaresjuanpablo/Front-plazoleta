import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SidebarComponent } from '../../../../../shared/components/sidebar/sidebar.component';
import { AlertMessageComponent } from '../../../../../shared/components/alert-message/alert-message.component';
import { LoadingSpinnerComponent } from '../../../../../shared/components/loading-spinner/loading-spinner.component';
import { GetEfficiencyUseCase } from '../../../use-cases/get-efficiency.use-case';
import { EfficiencyData } from '../../../models/owner.model';

@Component({
  selector: 'app-efficiency-page',
  standalone: true,
  imports: [CommonModule, RouterModule, SidebarComponent, AlertMessageComponent, LoadingSpinnerComponent],
  template: `
    <div class="app-layout">
      <app-sidebar />
      <main class="main-content">
        <div class="topbar">
          <span class="topbar-title">Eficiencia del Restaurante</span>
        </div>
        <div class="page-container">
          <div class="page-header">
            <h2 class="page-title">Estadísticas de Eficiencia</h2>
            <button class="btn btn-primary" (click)="loadData()">Actualizar</button>
          </div>

          <app-alert-message [message]="errorMessage" type="error" />
          <app-loading-spinner [loading]="loading" />

          <ng-container *ngIf="!loading && data">
            <!-- Employee Ranking -->
            <h3 style="margin-bottom:16px">Ranking de Empleados</h3>
            <div class="stats-grid">
              <div class="stat-card" *ngFor="let emp of data.employeeRanking; let i = index">
                <div style="font-size:24px">{{ i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉' }}</div>
                <div class="stat-value">{{ emp.averageDurationMinutes | number:'1.1-1' }}<small style="font-size:14px">min</small></div>
                <div class="stat-label">{{ emp.employeeName }}</div>
                <div style="font-size:12px;color:#999;margin-top:4px">{{ emp.totalOrders }} pedidos</div>
              </div>
            </div>

            <!-- Order Times Table -->
            <h3 style="margin-bottom:16px;margin-top:24px">Tiempos de Pedidos</h3>
            <div class="table-wrapper" *ngIf="data.orderTimes.length > 0">
              <table>
                <thead>
                  <tr>
                    <th>ID Pedido</th>
                    <th>Inicio</th>
                    <th>Fin</th>
                    <th>Duración</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let order of data.orderTimes">
                    <td>#{{ order.orderId }}</td>
                    <td>{{ order.startTime | date:'dd/MM/yyyy HH:mm' }}</td>
                    <td>{{ order.endTime | date:'dd/MM/yyyy HH:mm' }}</td>
                    <td>
                      <span class="badge" [ngClass]="getDurationClass(order.durationMinutes)">
                        {{ order.durationMinutes }} min
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="empty-state" *ngIf="data.orderTimes.length === 0">
              <p>No hay datos de tiempos de pedidos disponibles.</p>
            </div>
          </ng-container>
        </div>
      </main>
    </div>
  `,
})
export class EfficiencyPage implements OnInit {
  data: EfficiencyData | null = null;
  loading = false;
  errorMessage = '';

  constructor(private getEfficiencyUseCase: GetEfficiencyUseCase) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading = true;
    this.errorMessage = '';
    this.getEfficiencyUseCase.execute().subscribe({
      next: (data) => {
        this.loading = false;
        this.data = data;
      },
      error: (err: Error) => {
        this.loading = false;
        this.errorMessage = err.message;
      },
    });
  }

  getDurationClass(minutes: number): string {
    if (minutes <= 15) return 'badge-listo';
    if (minutes <= 30) return 'badge-preparacion';
    return 'badge-cancelado';
  }
}
