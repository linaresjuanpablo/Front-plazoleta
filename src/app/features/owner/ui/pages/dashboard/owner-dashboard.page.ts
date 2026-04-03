import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SidebarComponent } from '../../../../../shared/components/sidebar/sidebar.component';

@Component({
  selector: 'app-owner-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, SidebarComponent],
  template: `
    <div class="app-layout">
      <app-sidebar />
      <main class="main-content">
        <div class="topbar">
          <span class="topbar-title">Panel del Propietario</span>
        </div>
        <div class="page-container">
          <div class="page-header">
            <h2 class="page-title">Dashboard</h2>
          </div>

          <div class="grid-3">
            <div class="card">
              <div style="font-size:36px;margin-bottom:12px">👷</div>
              <h3>Empleados</h3>
              <p class="text-muted mt-1">Gestiona el personal de tu restaurante.</p>
              <a routerLink="/owner/employees/new" class="btn btn-primary mt-2">Nuevo Empleado</a>
            </div>

            <div class="card">
              <div style="font-size:36px;margin-bottom:12px">🍲</div>
              <h3>Platos</h3>
              <p class="text-muted mt-1">Administra el menú de tu restaurante.</p>
              <a routerLink="/owner/dishes" class="btn btn-primary mt-2">Ver Platos</a>
            </div>

            <div class="card">
              <div style="font-size:36px;margin-bottom:12px">📊</div>
              <h3>Eficiencia</h3>
              <p class="text-muted mt-1">Analiza el rendimiento de tu equipo.</p>
              <a routerLink="/owner/efficiency" class="btn btn-primary mt-2">Ver Estadísticas</a>
            </div>
          </div>
        </div>
      </main>
    </div>
  `,
})
export class OwnerDashboardPage {}
