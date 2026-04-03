import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { SidebarComponent } from '../../../../../shared/components/sidebar/sidebar.component';
import { AlertMessageComponent } from '../../../../../shared/components/alert-message/alert-message.component';
import { LoadingSpinnerComponent } from '../../../../../shared/components/loading-spinner/loading-spinner.component';
import { GetRestaurantsUseCase } from '../../../use-cases/get-restaurants.use-case';
import { Restaurant } from '../../../models/client.model';

@Component({
  selector: 'app-restaurants-page',
  standalone: true,
  imports: [CommonModule, RouterModule, SidebarComponent, AlertMessageComponent, LoadingSpinnerComponent],
  styles: [`
    .restaurant-card-img-wrapper {
      width: 100%; height: 140px;
      background: var(--primary-light);
      display: flex; align-items: center; justify-content: center;
      overflow: hidden;
    }
    .restaurant-card-img-wrapper img {
      width: 100%; height: 100%; object-fit: cover;
    }
    .restaurant-logo-placeholder {
      font-size: 48px;
    }
  `],
  template: `
    <div class="app-layout">
      <app-sidebar />
      <main class="main-content">
        <div class="topbar">
          <span class="topbar-title">Restaurantes</span>
        </div>
        <div class="page-container">
          <div class="page-header">
            <h2 class="page-title">Elige tu restaurante</h2>
          </div>

          <app-alert-message [message]="errorMessage" type="error" />
          <app-loading-spinner [loading]="loading" />

          <div class="restaurant-grid" *ngIf="!loading && restaurants.length > 0">
            <div
              class="restaurant-card"
              *ngFor="let restaurant of restaurants"
              (click)="goToMenu(restaurant.id)"
            >
              <div class="restaurant-card-img-wrapper">
                <img
                  *ngIf="restaurant.logoUrl"
                  [src]="restaurant.logoUrl"
                  [alt]="restaurant.name"
                  (error)="onImgError($event)"
                />
                <span *ngIf="!restaurant.logoUrl" class="restaurant-logo-placeholder">🍽️</span>
              </div>
              <div class="restaurant-card-body">
                <p class="restaurant-card-name">{{ restaurant.name }}</p>
                <p class="text-muted" style="font-size:12px;margin-top:4px">Ver menú →</p>
              </div>
            </div>
          </div>

          <div class="empty-state" *ngIf="!loading && restaurants.length === 0">
            <p>No hay restaurantes disponibles en este momento.</p>
          </div>

          <div class="pagination" *ngIf="totalPages > 1">
            <button (click)="changePage(currentPage - 1)" [disabled]="currentPage === 0">←</button>
            <button *ngFor="let p of pagesArray" [class.active]="p === currentPage" (click)="changePage(p)">{{ p + 1 }}</button>
            <button (click)="changePage(currentPage + 1)" [disabled]="currentPage === totalPages - 1">→</button>
          </div>
        </div>
      </main>
    </div>
  `,
})
export class RestaurantsPage implements OnInit {
  restaurants: Restaurant[] = [];
  loading = false;
  errorMessage = '';
  currentPage = 0;
  totalPages = 0;

  constructor(
    private getRestaurantsUseCase: GetRestaurantsUseCase,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.load();
  }

  get pagesArray(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i);
  }

  load(): void {
    this.loading = true;
    this.errorMessage = '';
    this.getRestaurantsUseCase.execute(this.currentPage).subscribe({
      next: (result) => {
        this.loading = false;
        this.restaurants = result.content;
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
    this.load();
  }

  goToMenu(restaurantId: number): void {
    this.router.navigate(['/client/restaurants', restaurantId, 'menu']);
  }

  onImgError(event: Event): void {
    (event.target as HTMLImageElement).style.display = 'none';
  }
}
