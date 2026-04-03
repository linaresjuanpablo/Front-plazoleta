import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { SidebarComponent } from '../../../../../shared/components/sidebar/sidebar.component';
import { AlertMessageComponent } from '../../../../../shared/components/alert-message/alert-message.component';
import { StatusBadgeComponent } from '../../../../../shared/components/status-badge/status-badge.component';
import { ConfirmDialogComponent } from '../../../../../shared/components/confirm-dialog/confirm-dialog.component';
import { LoadingSpinnerComponent } from '../../../../../shared/components/loading-spinner/loading-spinner.component';
import { GetMyOrdersUseCase } from '../../../use-cases/get-my-orders.use-case';
import { CancelOrderUseCase } from '../../../use-cases/cancel-order.use-case';
import { ClientOrder } from '../../../models/client.model';

@Component({
  selector: 'app-my-orders-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    SidebarComponent,
    AlertMessageComponent,
    StatusBadgeComponent,
    ConfirmDialogComponent,
    LoadingSpinnerComponent,
  ],
  template: `
    <div class="app-layout">
      <app-sidebar />
      <main class="main-content">
        <div class="topbar">
          <span class="topbar-title">Mis Pedidos</span>
        </div>
        <div class="page-container">
          <div class="page-header">
            <h2 class="page-title">Mis Pedidos</h2>
            <button class="btn btn-primary" (click)="loadOrders()">Actualizar</button>
          </div>

          <app-alert-message [message]="errorMessage" type="error" />
          <app-alert-message [message]="successMessage" type="success" />

          <app-loading-spinner [loading]="loading" />

          <div class="table-wrapper" *ngIf="!loading && orders.length > 0">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Fecha</th>
                  <th>Restaurante</th>
                  <th>Platos</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let order of orders">
                  <td>#{{ order.id }}</td>
                  <td>{{ order.date | date:'dd/MM/yy HH:mm' }}</td>
                  <td>#{{ order.restaurantId }}</td>
                  <td>
                    <span style="font-size:12px;color:#666">
                      <span *ngFor="let d of order.dishes; let last = last">
                        {{ d.dishName }} (x{{ d.quantity }})<span *ngIf="!last">, </span>
                      </span>
                    </span>
                  </td>
                  <td><app-status-badge [status]="order.status" /></td>
                  <td>
                    <div style="display:flex;gap:6px;flex-wrap:wrap">
                      <a [routerLink]="['/client/orders', order.id, 'history']"
                        class="btn btn-ghost btn-sm">Historial</a>
                      <button
                        *ngIf="order.status === 'PENDIENTE'"
                        class="btn btn-danger btn-sm"
                        (click)="confirmCancel(order)"
                      >Cancelar</button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="empty-state" *ngIf="!loading && orders.length === 0">
            <p>No tienes pedidos aún.</p>
            <a routerLink="/client/restaurants" class="btn btn-primary mt-2">Explorar restaurantes</a>
          </div>
        </div>
      </main>
    </div>

    <app-confirm-dialog
      [open]="cancelDialogOpen"
      title="Cancelar pedido"
      message="¿Estás seguro de que deseas cancelar este pedido?"
      (confirmed)="doCancel()"
      (cancelled)="cancelDialogOpen = false"
    />
  `,
})
export class MyOrdersPage implements OnInit {
  orders: ClientOrder[] = [];
  loading = false;
  errorMessage = '';
  successMessage = '';
  cancelDialogOpen = false;
  pendingCancelOrder: ClientOrder | null = null;

  constructor(
    private getMyOrdersUseCase: GetMyOrdersUseCase,
    private cancelOrderUseCase: CancelOrderUseCase,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.loading = true;
    this.errorMessage = '';
    this.getMyOrdersUseCase.execute().subscribe({
      next: (orders) => {
        this.loading = false;
        this.orders = orders;
      },
      error: (err: Error) => {
        this.loading = false;
        this.errorMessage = err.message;
      },
    });
  }

  confirmCancel(order: ClientOrder): void {
    this.pendingCancelOrder = order;
    this.cancelDialogOpen = true;
  }

  doCancel(): void {
    this.cancelDialogOpen = false;
    if (!this.pendingCancelOrder) return;

    const order = this.pendingCancelOrder;
    this.cancelOrderUseCase.execute(order.id).subscribe({
      next: () => {
        order.status = 'CANCELADO';
        this.successMessage = `Pedido #${order.id} cancelado exitosamente.`;
        this.pendingCancelOrder = null;
        setTimeout(() => (this.successMessage = ''), 3000);
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
        this.pendingCancelOrder = null;
      },
    });
  }
}
