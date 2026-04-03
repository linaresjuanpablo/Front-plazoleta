import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { SidebarComponent } from '../../../../../shared/components/sidebar/sidebar.component';
import { AlertMessageComponent } from '../../../../../shared/components/alert-message/alert-message.component';
import { StatusBadgeComponent } from '../../../../../shared/components/status-badge/status-badge.component';
import { LoadingSpinnerComponent } from '../../../../../shared/components/loading-spinner/loading-spinner.component';
import { GetOrdersUseCase } from '../../../use-cases/get-orders.use-case';
import { AssignOrderUseCase } from '../../../use-cases/assign-order.use-case';
import { MarkReadyUseCase } from '../../../use-cases/mark-ready.use-case';
import { DeliverOrderUseCase } from '../../../use-cases/deliver-order.use-case';
import { EmployeeOrder } from '../../../models/employee.model';

@Component({
  selector: 'app-orders-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    SidebarComponent,
    AlertMessageComponent,
    StatusBadgeComponent,
    LoadingSpinnerComponent,
  ],
  styles: [`
    .filter-bar { display: flex; gap: 12px; align-items: flex-end; margin-bottom: 16px; flex-wrap: wrap; }
    .pin-modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 300; }
    .pin-modal { background: #fff; padding: 28px 32px; border-radius: 8px; width: 320px; box-shadow: 0 10px 40px rgba(0,0,0,0.2); }
    .dishes-list { font-size: 12px; color: #666; }
    .action-buttons { display: flex; gap: 6px; flex-wrap: wrap; }
    .expandable { cursor: pointer; }
  `],
  template: `
    <div class="app-layout">
      <app-sidebar />
      <main class="main-content">
        <div class="topbar">
          <span class="topbar-title">Gestión de Pedidos</span>
        </div>
        <div class="page-container">
          <div class="page-header">
            <h2 class="page-title">Pedidos</h2>
            <button class="btn btn-primary" (click)="loadOrders()">Actualizar</button>
          </div>

          <app-alert-message [message]="errorMessage" type="error" />
          <app-alert-message [message]="successMessage" type="success" />

          <!-- Filters -->
          <div class="filter-bar">
            <div class="form-group" style="margin:0">
              <label class="form-label">Estado</label>
              <select class="form-control" [(ngModel)]="statusFilter" style="width:180px">
                <option value="">Todos</option>
                <option value="PENDIENTE">Pendiente</option>
                <option value="EN_PREPARACION">En Preparación</option>
                <option value="LISTO">Listo</option>
                <option value="ENTREGADO">Entregado</option>
                <option value="CANCELADO">Cancelado</option>
              </select>
            </div>
            <button class="btn btn-secondary" (click)="applyFilter()">Filtrar</button>
          </div>

          <app-loading-spinner [loading]="loading" />

          <div class="table-wrapper" *ngIf="!loading && orders.length > 0">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Fecha</th>
                  <th>Cliente</th>
                  <th>Platos</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let order of orders">
                  <td>#{{ order.id }}</td>
                  <td>{{ order.date | date:'dd/MM/yy HH:mm' }}</td>
                  <td>{{ order.clientName }}</td>
                  <td>
                    <div class="dishes-list">
                      <span *ngFor="let d of order.dishes; let last = last">
                        {{ d.dishName }} (x{{ d.quantity }})<span *ngIf="!last">, </span>
                      </span>
                    </div>
                  </td>
                  <td><app-status-badge [status]="order.status" /></td>
                  <td>
                    <div class="action-buttons">
                      <button
                        *ngIf="order.status === 'PENDIENTE'"
                        class="btn btn-primary btn-sm"
                        (click)="assign(order)"
                        [disabled]="actionLoading[order.id]"
                      >Tomar</button>
                      <button
                        *ngIf="order.status === 'EN_PREPARACION'"
                        class="btn btn-secondary btn-sm"
                        (click)="markReady(order)"
                        [disabled]="actionLoading[order.id]"
                      >Listo</button>
                      <button
                        *ngIf="order.status === 'LISTO'"
                        class="btn btn-primary btn-sm"
                        (click)="openDeliverModal(order)"
                      >Entregar</button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="empty-state" *ngIf="!loading && orders.length === 0">
            <p>No hay pedidos disponibles para el filtro seleccionado.</p>
          </div>

          <div class="pagination" *ngIf="totalPages > 1">
            <button (click)="changePage(currentPage - 1)" [disabled]="currentPage === 0">←</button>
            <button *ngFor="let p of pagesArray" [class.active]="p === currentPage" (click)="changePage(p)">{{ p + 1 }}</button>
            <button (click)="changePage(currentPage + 1)" [disabled]="currentPage === totalPages - 1">→</button>
          </div>
        </div>
      </main>
    </div>

    <!-- PIN Modal -->
    <div class="pin-modal-overlay" *ngIf="deliverModalOpen">
      <div class="pin-modal">
        <h3 style="margin-bottom:12px">Entregar Pedido #{{ selectedOrder?.id }}</h3>
        <p style="font-size:13px;color:#666;margin-bottom:16px">Ingresa el PIN del cliente para confirmar la entrega.</p>
        <form [formGroup]="pinForm" (ngSubmit)="confirmDeliver()">
          <div class="form-group">
            <label class="form-label">PIN</label>
            <input type="text" class="form-control" formControlName="pin"
              placeholder="Ingresa el PIN" maxlength="6" />
            <span *ngIf="pinForm.get('pin')?.invalid && pinForm.get('pin')?.touched" class="invalid-feedback">PIN requerido.</span>
          </div>
          <div style="display:flex;gap:12px;justify-content:flex-end">
            <button type="button" class="btn btn-ghost" (click)="closeDeliverModal()">Cancelar</button>
            <button type="submit" class="btn btn-primary" [disabled]="deliverLoading">
              <span *ngIf="deliverLoading" class="spinner" style="width:14px;height:14px;border-width:2px"></span>
              {{ deliverLoading ? 'Entregando...' : 'Confirmar Entrega' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
})
export class OrdersPage implements OnInit {
  orders: EmployeeOrder[] = [];
  loading = false;
  errorMessage = '';
  successMessage = '';
  statusFilter = '';
  currentPage = 0;
  totalPages = 0;
  actionLoading: Record<number, boolean> = {};

  deliverModalOpen = false;
  selectedOrder: EmployeeOrder | null = null;
  pinForm: FormGroup;
  deliverLoading = false;

  constructor(
    private getOrdersUseCase: GetOrdersUseCase,
    private assignOrderUseCase: AssignOrderUseCase,
    private markReadyUseCase: MarkReadyUseCase,
    private deliverOrderUseCase: DeliverOrderUseCase,
    private fb: FormBuilder
  ) {
    this.pinForm = this.fb.group({
      pin: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadOrders();
  }

  get pagesArray(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i);
  }

  applyFilter(): void {
    this.currentPage = 0;
    this.loadOrders();
  }

  loadOrders(): void {
    this.loading = true;
    this.errorMessage = '';
    this.getOrdersUseCase.execute(this.statusFilter, this.currentPage).subscribe({
      next: (result) => {
        this.loading = false;
        this.orders = result.content;
        this.totalPages = result.totalPages;
      },
      error: (err: Error) => {
        this.loading = false;
        this.errorMessage = err.message;
      },
    });
  }

  changePage(page: number): void {
    if (page < 0 || page >= this.totalPages) return;
    this.currentPage = page;
    this.loadOrders();
  }

  assign(order: EmployeeOrder): void {
    this.actionLoading[order.id] = true;
    this.assignOrderUseCase.execute(order.id).subscribe({
      next: () => {
        this.actionLoading[order.id] = false;
        order.status = 'EN_PREPARACION';
        this.successMessage = `Pedido #${order.id} asignado exitosamente.`;
        setTimeout(() => (this.successMessage = ''), 3000);
      },
      error: (err: Error) => {
        this.actionLoading[order.id] = false;
        this.errorMessage = err.message;
      },
    });
  }

  markReady(order: EmployeeOrder): void {
    this.actionLoading[order.id] = true;
    this.markReadyUseCase.execute(order.id).subscribe({
      next: () => {
        this.actionLoading[order.id] = false;
        order.status = 'LISTO';
        this.successMessage = `Pedido #${order.id} marcado como listo.`;
        setTimeout(() => (this.successMessage = ''), 3000);
      },
      error: (err: Error) => {
        this.actionLoading[order.id] = false;
        this.errorMessage = err.message;
      },
    });
  }

  openDeliverModal(order: EmployeeOrder): void {
    this.selectedOrder = order;
    this.deliverModalOpen = true;
    this.pinForm.reset();
  }

  closeDeliverModal(): void {
    this.deliverModalOpen = false;
    this.selectedOrder = null;
    this.pinForm.reset();
  }

  confirmDeliver(): void {
    if (this.pinForm.invalid || !this.selectedOrder) {
      this.pinForm.markAllAsTouched();
      return;
    }
    this.deliverLoading = true;
    const pin = this.pinForm.value.pin;

    this.deliverOrderUseCase.execute(this.selectedOrder.id, pin).subscribe({
      next: () => {
        this.deliverLoading = false;
        if (this.selectedOrder) {
          this.selectedOrder.status = 'ENTREGADO';
        }
        this.successMessage = `Pedido #${this.selectedOrder?.id} entregado exitosamente.`;
        this.closeDeliverModal();
        setTimeout(() => (this.successMessage = ''), 3000);
      },
      error: (err: Error) => {
        this.deliverLoading = false;
        this.errorMessage = err.message;
      },
    });
  }
}
