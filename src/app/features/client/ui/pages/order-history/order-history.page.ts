import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { SidebarComponent } from '../../../../../shared/components/sidebar/sidebar.component';
import { AlertMessageComponent } from '../../../../../shared/components/alert-message/alert-message.component';
import { LoadingSpinnerComponent } from '../../../../../shared/components/loading-spinner/loading-spinner.component';
import { StatusBadgeComponent } from '../../../../../shared/components/status-badge/status-badge.component';
import { GetOrderHistoryUseCase } from '../../../use-cases/get-order-history.use-case';
import { OrderHistoryEntry } from '../../../models/client.model';

@Component({
  selector: 'app-order-history-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    SidebarComponent,
    AlertMessageComponent,
    LoadingSpinnerComponent,
    StatusBadgeComponent,
  ],
  styles: [`
    .timeline {
      position: relative;
      padding-left: 32px;
    }
    .timeline::before {
      content: '';
      position: absolute;
      left: 12px; top: 0; bottom: 0;
      width: 2px;
      background: var(--border);
    }
    .timeline-item {
      position: relative;
      margin-bottom: 24px;
    }
    .timeline-item::before {
      content: '';
      position: absolute;
      left: -24px; top: 6px;
      width: 12px; height: 12px;
      border-radius: 50%;
      background: var(--primary);
      border: 2px solid #fff;
      box-shadow: 0 0 0 2px var(--primary);
    }
    .timeline-time {
      font-size: 12px; color: var(--text-muted); margin-bottom: 4px;
    }
    .timeline-status {
      display: flex; gap: 8px; align-items: center; flex-wrap: wrap;
    }
    .timeline-arrow {
      color: var(--text-muted); font-size: 14px;
    }
    .timeline-employee {
      font-size: 12px; color: var(--text-secondary); margin-top: 4px;
    }
  `],
  template: `
    <div class="app-layout">
      <app-sidebar />
      <main class="main-content">
        <div class="topbar">
          <span class="topbar-title">Historial de Pedido</span>
        </div>
        <div class="page-container">
          <div class="page-header">
            <h2 class="page-title">Historial del Pedido #{{ orderId }}</h2>
            <a routerLink="/client/orders" class="btn btn-ghost btn-sm">← Volver a mis pedidos</a>
          </div>

          <app-alert-message [message]="errorMessage" type="error" />
          <app-loading-spinner [loading]="loading" />

          <div class="card" style="max-width:600px" *ngIf="!loading && entries.length > 0">
            <h3 style="margin-bottom:20px">Línea de tiempo</h3>
            <div class="timeline">
              <div class="timeline-item" *ngFor="let entry of entries">
                <div class="timeline-time">{{ entry.timestamp | date:'dd/MM/yyyy HH:mm:ss' }}</div>
                <div class="timeline-status">
                  <app-status-badge [status]="entry.previousStatus || 'N/A'" />
                  <span class="timeline-arrow">→</span>
                  <app-status-badge [status]="entry.newStatus" />
                </div>
                <div class="timeline-employee" *ngIf="entry.employeeName">
                  Gestionado por: <strong>{{ entry.employeeName }}</strong>
                </div>
              </div>
            </div>
          </div>

          <div class="empty-state" *ngIf="!loading && entries.length === 0">
            <p>No hay historial disponible para este pedido.</p>
          </div>
        </div>
      </main>
    </div>
  `,
})
export class OrderHistoryPage implements OnInit {
  orderId = 0;
  entries: OrderHistoryEntry[] = [];
  loading = false;
  errorMessage = '';

  constructor(
    private getOrderHistoryUseCase: GetOrderHistoryUseCase,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.orderId = Number(this.route.snapshot.paramMap.get('orderId'));
    this.loadHistory();
  }

  loadHistory(): void {
    this.loading = true;
    this.errorMessage = '';
    this.getOrderHistoryUseCase.execute(this.orderId).subscribe({
      next: (entries) => {
        this.loading = false;
        this.entries = entries;
      },
      error: (err: Error) => {
        this.loading = false;
        this.errorMessage = err.message;
      },
    });
  }
}
