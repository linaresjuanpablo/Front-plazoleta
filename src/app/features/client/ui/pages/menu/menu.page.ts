import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SidebarComponent } from '../../../../../shared/components/sidebar/sidebar.component';
import { AlertMessageComponent } from '../../../../../shared/components/alert-message/alert-message.component';
import { LoadingSpinnerComponent } from '../../../../../shared/components/loading-spinner/loading-spinner.component';
import { CartComponent } from '../../components/cart/cart.component';
import { GetMenuUseCase } from '../../../use-cases/get-menu.use-case';
import { CartService } from '../../../services/cart.service';
import { MenuItem } from '../../../models/client.model';

@Component({
  selector: 'app-menu-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    SidebarComponent,
    AlertMessageComponent,
    LoadingSpinnerComponent,
    CartComponent,
  ],
  styles: [`
    .cart-fab {
      position: fixed;
      bottom: 24px; right: 24px;
      width: 56px; height: 56px;
      border-radius: 50%;
      background: var(--primary);
      color: #fff;
      border: none;
      font-size: 22px;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(0,0,0,0.2);
      display: flex; align-items: center; justify-content: center;
      z-index: 100;
    }
    .cart-badge {
      position: absolute;
      top: -4px; right: -4px;
      background: #e53935;
      color: #fff;
      border-radius: 50%;
      width: 20px; height: 20px;
      font-size: 11px;
      display: flex; align-items: center; justify-content: center;
      font-weight: 700;
    }
    .category-filter { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; }
    .category-chip {
      padding: 6px 14px; border-radius: 99px;
      border: 1px solid var(--border);
      background: #fff; cursor: pointer; font-size: 13px;
      transition: all 0.2s;
    }
    .category-chip.active {
      background: var(--primary); color: #fff; border-color: var(--primary);
    }
  `],
  template: `
    <div class="app-layout">
      <app-sidebar />
      <main class="main-content">
        <div class="topbar">
          <span class="topbar-title">Menú del Restaurante</span>
        </div>
        <div class="page-container">
          <div class="page-header">
            <div>
              <h2 class="page-title">Menú</h2>
              <p class="text-muted" style="font-size:13px">Restaurante #{{ restaurantId }}</p>
            </div>
            <a routerLink="/client/restaurants" class="btn btn-ghost btn-sm">← Volver</a>
          </div>

          <app-alert-message [message]="errorMessage" type="error" />
          <app-alert-message [message]="successMessage" type="success" />

          <!-- Category filter -->
          <div class="category-filter">
            <button
              class="category-chip"
              [class.active]="selectedCategory === null"
              (click)="selectCategory(null)"
            >Todos</button>
            <button
              *ngFor="let cat of categories"
              class="category-chip"
              [class.active]="selectedCategory === cat"
              (click)="selectCategory(cat)"
            >Categoría {{ cat }}</button>
          </div>

          <app-loading-spinner [loading]="loading" />

          <div class="dish-grid" *ngIf="!loading && dishes.length > 0">
            <div class="dish-card" *ngFor="let dish of dishes">
              <img
                [src]="dish.imageUrl"
                [alt]="dish.name"
                class="dish-card-img"
                (error)="onImgError($event)"
              />
              <div class="dish-card-body">
                <p class="dish-card-name">{{ dish.name }}</p>
                <p class="dish-card-desc">{{ dish.description }}</p>
                <p style="font-size:12px;color:#999">Categoría: {{ dish.categoryId }}</p>
              </div>
              <div class="dish-card-footer">
                <span class="dish-price">{{ dish.price | currency:'COP':'symbol':'1.0-0' }}</span>
                <button class="btn btn-primary btn-sm" (click)="addToCart(dish)">
                  + Agregar
                </button>
              </div>
            </div>
          </div>

          <div class="empty-state" *ngIf="!loading && dishes.length === 0">
            <p>No hay platos disponibles para esta selección.</p>
          </div>

          <div class="pagination" *ngIf="totalPages > 1">
            <button (click)="changePage(currentPage - 1)" [disabled]="currentPage === 0">←</button>
            <button *ngFor="let p of pagesArray" [class.active]="p === currentPage" (click)="changePage(p)">{{ p + 1 }}</button>
            <button (click)="changePage(currentPage + 1)" [disabled]="currentPage === totalPages - 1">→</button>
          </div>
        </div>
      </main>
    </div>

    <!-- Cart FAB -->
    <button class="cart-fab" (click)="toggleCart()" *ngIf="cartCount > 0">
      🛒
      <span class="cart-badge">{{ cartCount }}</span>
    </button>

    <!-- Cart Sidebar -->
    <app-cart
      *ngIf="cartOpen"
      (close)="cartOpen = false"
      (checkout)="goToOrder()"
    />
  `,
})
export class MenuPage implements OnInit {
  dishes: MenuItem[] = [];
  loading = false;
  errorMessage = '';
  successMessage = '';
  restaurantId = 0;
  currentPage = 0;
  totalPages = 0;
  selectedCategory: number | null = null;
  categories: number[] = [1, 2, 3, 4, 5];
  cartOpen = false;

  constructor(
    private getMenuUseCase: GetMenuUseCase,
    private cartService: CartService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.restaurantId = Number(this.route.snapshot.paramMap.get('restaurantId'));
    this.loadMenu();
  }

  get pagesArray(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i);
  }

  get cartCount(): number {
    return this.cartService.count;
  }

  selectCategory(cat: number | null): void {
    this.selectedCategory = cat;
    this.currentPage = 0;
    this.loadMenu();
  }

  loadMenu(): void {
    this.loading = true;
    this.errorMessage = '';
    this.getMenuUseCase.execute(this.restaurantId, this.selectedCategory, this.currentPage).subscribe({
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
    this.loadMenu();
  }

  addToCart(dish: MenuItem): void {
    this.cartService.addItem(
      { dishId: dish.id, dishName: dish.name, price: dish.price, quantity: 1 },
      this.restaurantId
    );
    this.successMessage = `"${dish.name}" agregado al carrito.`;
    setTimeout(() => (this.successMessage = ''), 2000);
    this.cartOpen = true;
  }

  toggleCart(): void {
    this.cartOpen = !this.cartOpen;
  }

  goToOrder(): void {
    this.cartOpen = false;
    this.router.navigate(['/client/restaurants', this.restaurantId, 'order']);
  }

  onImgError(event: Event): void {
    (event.target as HTMLImageElement).src =
      'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjYwIiBoZWlnaHQ9IjE2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjYwIiBoZWlnaHQ9IjE2MCIgZmlsbD0iI2YwZjBmMCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjQwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSIgZmlsbD0iI2NjYyI+8J+OsjwvdGV4dD48L3N2Zz4=';
  }
}
