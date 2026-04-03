import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { SidebarComponent } from '../../../../../shared/components/sidebar/sidebar.component';
import { AlertMessageComponent } from '../../../../../shared/components/alert-message/alert-message.component';
import { CartService } from '../../../services/cart.service';
import { CreateOrderUseCase } from '../../../use-cases/create-order.use-case';
import { CartItem } from '../../../models/client.model';

@Component({
  selector: 'app-order-page',
  standalone: true,
  imports: [CommonModule, RouterModule, SidebarComponent, AlertMessageComponent],
  styles: [`
    .order-summary { margin-bottom: 24px; }
    .order-item { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid var(--border); }
    .order-item:last-child { border-bottom: none; }
    .order-total { display: flex; justify-content: space-between; font-weight: 700; font-size: 18px; margin-top: 16px; padding-top: 16px; border-top: 2px solid var(--border); }
  `],
  template: `
    <div class="app-layout">
      <app-sidebar />
      <main class="main-content">
        <div class="topbar">
          <span class="topbar-title">Confirmar Pedido</span>
        </div>
        <div class="page-container">
          <div class="page-header">
            <h2 class="page-title">Resumen del Pedido</h2>
            <a [routerLink]="['/client/restaurants', restaurantId, 'menu']" class="btn btn-ghost btn-sm">← Volver al menú</a>
          </div>

          <app-alert-message [message]="errorMessage" type="error" />
          <app-alert-message [message]="successMessage" type="success" />

          <ng-container *ngIf="!orderPlaced">
            <div class="card" style="max-width:500px">
              <div *ngIf="items.length === 0" class="empty-state">
                <p>El carrito está vacío.</p>
                <a [routerLink]="['/client/restaurants', restaurantId, 'menu']" class="btn btn-primary mt-2">Ir al menú</a>
              </div>

              <ng-container *ngIf="items.length > 0">
                <h3 style="margin-bottom:16px">Platos seleccionados</h3>
                <div class="order-summary">
                  <div class="order-item" *ngFor="let item of items">
                    <div>
                      <strong>{{ item.dishName }}</strong>
                      <div style="font-size:12px;color:#666">x{{ item.quantity }} × {{ item.price | currency:'COP':'symbol':'1.0-0' }}</div>
                    </div>
                    <strong>{{ item.price * item.quantity | currency:'COP':'symbol':'1.0-0' }}</strong>
                  </div>
                </div>
                <div class="order-total">
                  <span>Total</span>
                  <span>{{ total | currency:'COP':'symbol':'1.0-0' }}</span>
                </div>

                <div style="display:flex;gap:12px;margin-top:24px;justify-content:flex-end">
                  <a [routerLink]="['/client/restaurants', restaurantId, 'menu']" class="btn btn-ghost">
                    Editar carrito
                  </a>
                  <button class="btn btn-primary" (click)="placeOrder()" [disabled]="loading">
                    <span *ngIf="loading" class="spinner" style="width:16px;height:16px;border-width:2px"></span>
                    {{ loading ? 'Procesando...' : 'Confirmar Pedido' }}
                  </button>
                </div>
              </ng-container>
            </div>
          </ng-container>

          <div class="card" style="max-width:500px;text-align:center" *ngIf="orderPlaced">
            <div style="font-size:64px;margin-bottom:16px">✅</div>
            <h3>¡Pedido confirmado!</h3>
            <p class="text-muted mt-1">Tu pedido #{{ orderId }} ha sido recibido y está siendo procesado.</p>
            <div style="display:flex;gap:12px;justify-content:center;margin-top:24px">
              <a routerLink="/client/orders" class="btn btn-primary">Ver mis pedidos</a>
              <a routerLink="/client/restaurants" class="btn btn-ghost">Seguir comprando</a>
            </div>
          </div>
        </div>
      </main>
    </div>
  `,
})
export class OrderPage implements OnInit {
  items: CartItem[] = [];
  restaurantId = 0;
  loading = false;
  errorMessage = '';
  successMessage = '';
  orderPlaced = false;
  orderId = 0;

  constructor(
    private cartService: CartService,
    private createOrderUseCase: CreateOrderUseCase,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.restaurantId = Number(this.route.snapshot.paramMap.get('restaurantId'));
    this.cartService.items$.subscribe((items) => {
      this.items = items;
    });
  }

  get total(): number {
    return this.cartService.total;
  }

  placeOrder(): void {
    if (this.items.length === 0) return;
    this.loading = true;
    this.errorMessage = '';

    this.createOrderUseCase.execute(this.restaurantId, this.items).subscribe({
      next: (order) => {
        this.loading = false;
        this.orderId = order.id;
        this.orderPlaced = true;
        this.cartService.clear();
      },
      error: (err: Error) => {
        this.loading = false;
        this.errorMessage = err.message;
      },
    });
  }
}
