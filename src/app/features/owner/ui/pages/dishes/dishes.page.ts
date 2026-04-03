import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SidebarComponent } from '../../../../../shared/components/sidebar/sidebar.component';
import { AlertMessageComponent } from '../../../../../shared/components/alert-message/alert-message.component';
import { ConfirmDialogComponent } from '../../../../../shared/components/confirm-dialog/confirm-dialog.component';
import { LoadingSpinnerComponent } from '../../../../../shared/components/loading-spinner/loading-spinner.component';
import { GetDishesUseCase } from '../../../use-cases/get-dishes.use-case';
import { ToggleDishUseCase } from '../../../use-cases/toggle-dish.use-case';
import { Dish } from '../../../models/owner.model';

@Component({
  selector: 'app-dishes-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    SidebarComponent,
    AlertMessageComponent,
    ConfirmDialogComponent,
    LoadingSpinnerComponent,
  ],
  styles: [`
    .dish-table-img { width: 48px; height: 48px; object-fit: cover; border-radius: 4px; background: #eee; }
    .filter-row { display: flex; gap: 12px; align-items: flex-end; margin-bottom: 16px; }
    .filter-row .form-group { margin-bottom: 0; }
  `],
  template: `
    <div class="app-layout">
      <app-sidebar />
      <main class="main-content">
        <div class="topbar">
          <span class="topbar-title">Gestión de Platos</span>
        </div>
        <div class="page-container">
          <div class="page-header">
            <h2 class="page-title">Platos</h2>
            <a routerLink="/owner/dishes/new" class="btn btn-primary">+ Nuevo Plato</a>
          </div>

          <app-alert-message [message]="errorMessage" type="error" />
          <app-alert-message [message]="successMessage" type="success" />

          <div class="filter-row">
            <div class="form-group">
              <label class="form-label">ID del Restaurante</label>
              <input type="number" class="form-control" [(ngModel)]="restaurantId"
                placeholder="ID" style="width:120px" />
            </div>
            <button class="btn btn-primary" (click)="loadDishes()">Cargar Platos</button>
          </div>

          <app-loading-spinner [loading]="loading" />

          <div class="table-wrapper" *ngIf="!loading && dishes.length > 0">
            <table>
              <thead>
                <tr>
                  <th>Imagen</th>
                  <th>Nombre</th>
                  <th>Categoría</th>
                  <th>Precio</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let dish of dishes">
                  <td>
                    <img [src]="dish.imageUrl" [alt]="dish.name" class="dish-table-img"
                      (error)="onImgError($event)" />
                  </td>
                  <td>
                    <strong>{{ dish.name }}</strong>
                    <div style="font-size:12px;color:#666;max-width:200px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
                      {{ dish.description }}
                    </div>
                  </td>
                  <td>{{ dish.categoryId }}</td>
                  <td><strong>{{ dish.price | currency:'COP':'symbol':'1.0-0' }}</strong></td>
                  <td>
                    <span class="badge" [class.badge-listo]="dish.active" [class.badge-cancelado]="!dish.active">
                      {{ dish.active ? 'Activo' : 'Inactivo' }}
                    </span>
                  </td>
                  <td>
                    <div style="display:flex;gap:8px;align-items:center">
                      <a [routerLink]="['/owner/dishes', dish.id, 'edit']" class="btn btn-ghost btn-sm">Editar</a>
                      <label class="toggle-switch" [title]="dish.active ? 'Deshabilitar' : 'Habilitar'">
                        <input type="checkbox" [checked]="dish.active" (change)="onToggle(dish)" />
                        <span class="toggle-slider"></span>
                      </label>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="empty-state" *ngIf="!loading && dishes.length === 0 && searched">
            <p>No se encontraron platos para este restaurante.</p>
            <a routerLink="/owner/dishes/new" class="btn btn-primary mt-2">Crear primer plato</a>
          </div>

          <div class="pagination" *ngIf="totalPages > 1">
            <button (click)="changePage(currentPage - 1)" [disabled]="currentPage === 0">←</button>
            <button
              *ngFor="let p of pagesArray"
              [class.active]="p === currentPage"
              (click)="changePage(p)"
            >{{ p + 1 }}</button>
            <button (click)="changePage(currentPage + 1)" [disabled]="currentPage === totalPages - 1">→</button>
          </div>
        </div>
      </main>
    </div>

    <app-confirm-dialog
      [open]="confirmOpen"
      title="Deshabilitar plato"
      message="¿Estás seguro de que deseas deshabilitar este plato? Dejará de ser visible para los clientes."
      (confirmed)="confirmToggle()"
      (cancelled)="cancelToggle()"
    />
  `,
})
export class DishesPage implements OnInit {
  dishes: Dish[] = [];
  loading = false;
  errorMessage = '';
  successMessage = '';
  restaurantId = 1;
  currentPage = 0;
  totalPages = 0;
  searched = false;

  confirmOpen = false;
  pendingToggleDish: Dish | null = null;

  constructor(
    private getDishesUseCase: GetDishesUseCase,
    private toggleDishUseCase: ToggleDishUseCase
  ) {}

  ngOnInit(): void {
    this.loadDishes();
  }

  get pagesArray(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i);
  }

  loadDishes(): void {
    this.loading = true;
    this.errorMessage = '';
    this.searched = true;
    this.getDishesUseCase.execute(this.restaurantId, this.currentPage).subscribe({
      next: (result) => {
        this.loading = false;
        this.dishes = result.content;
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
    this.loadDishes();
  }

  onToggle(dish: Dish): void {
    if (dish.active) {
      // Deshabilitar → pedir confirmación
      this.pendingToggleDish = dish;
      this.confirmOpen = true;
    } else {
      // Habilitar → directo
      this.doToggle(dish);
    }
  }

  confirmToggle(): void {
    this.confirmOpen = false;
    if (this.pendingToggleDish) {
      this.doToggle(this.pendingToggleDish);
      this.pendingToggleDish = null;
    }
  }

  cancelToggle(): void {
    this.confirmOpen = false;
    this.pendingToggleDish = null;
  }

  private doToggle(dish: Dish): void {
    this.toggleDishUseCase.execute(dish.id).subscribe({
      next: (result) => {
        dish.active = result.active;
        this.successMessage = `Plato "${dish.name}" ${result.active ? 'habilitado' : 'deshabilitado'} exitosamente.`;
        setTimeout(() => (this.successMessage = ''), 3000);
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
      },
    });
  }

  onImgError(event: Event): void {
    (event.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIGZpbGw9IiNFRUUiLz48dGV4dCB4PSI1MCUiIHk9IjUwJSIgZm9udC1zaXplPSIyMCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPvCfjrI8L3RleHQ+PC9zdmc+';
  }
}
