import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SidebarComponent } from '../../../../../shared/components/sidebar/sidebar.component';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, SidebarComponent],
  template: `
    <div class="app-layout">
      <app-sidebar />
      <main class="main-content">
        <div class="topbar">
          <span class="topbar-title">Panel de Administración</span>
        </div>
        <div class="page-container">
          <div class="page-header">
            <h2 class="page-title">Dashboard</h2>
          </div>

          <div class="grid-2">
            <div class="card" style="cursor:pointer" routerLink="/admin/owners/new">
              <div style="font-size:40px;margin-bottom:12px">👤</div>
              <h3>Crear Propietario</h3>
              <p class="text-muted mt-1">Registra un nuevo propietario de restaurante en el sistema.</p>
              <a routerLink="/admin/owners/new" class="btn btn-primary mt-2">Ir al formulario →</a>
            </div>

            <div class="card" style="cursor:pointer" routerLink="/admin/restaurants/new">
              <div style="font-size:40px;margin-bottom:12px">🍽️</div>
              <h3>Crear Restaurante</h3>
              <p class="text-muted mt-1">Registra un nuevo restaurante y asígnalo a su propietario.</p>
              <a routerLink="/admin/restaurants/new" class="btn btn-primary mt-2">Ir al formulario →</a>
            </div>
          </div>
        </div>
      </main>
    </div>
  `,
})
export class AdminDashboardPage {}
