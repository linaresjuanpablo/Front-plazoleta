import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { TokenService } from '../../../core/services/token.service';
import { UserRole } from '../../../core/models/jwt-payload.model';

interface NavItem {
  label: string;
  route: string;
  icon: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <aside class="sidebar">
      <div class="sidebar-brand">
        <span>Gastro</span>polis
      </div>
      <nav class="sidebar-nav">
        <div class="sidebar-section">{{ roleLabel }}</div>
        <a
          *ngFor="let item of navItems"
          [routerLink]="item.route"
          routerLinkActive="active"
          class="sidebar-link"
        >
          <span>{{ item.icon }}</span>
          {{ item.label }}
        </a>
      </nav>
      <div class="sidebar-footer">
        <div class="sidebar-user">{{ email }}</div>
        <button class="btn btn-ghost btn-sm btn-full" (click)="logout()" style="color:#ccc;border-color:#555">
          Cerrar sesión
        </button>
      </div>
    </aside>
  `,
})
export class SidebarComponent implements OnInit {
  navItems: NavItem[] = [];
  roleLabel = '';
  email = '';

  private readonly roleNavMap: Record<UserRole, NavItem[]> = {
    ADMINISTRADOR: [
      { label: 'Dashboard', route: '/admin/dashboard', icon: '🏠' },
      { label: 'Nuevo Propietario', route: '/admin/owners/new', icon: '👤' },
      { label: 'Nuevo Restaurante', route: '/admin/restaurants/new', icon: '🍽️' },
    ],
    PROPIETARIO: [
      { label: 'Dashboard', route: '/owner/dashboard', icon: '🏠' },
      { label: 'Nuevo Empleado', route: '/owner/employees/new', icon: '👷' },
      { label: 'Platos', route: '/owner/dishes', icon: '🍲' },
      { label: 'Nuevo Plato', route: '/owner/dishes/new', icon: '➕' },
      { label: 'Eficiencia', route: '/owner/efficiency', icon: '📊' },
    ],
    EMPLEADO: [{ label: 'Pedidos', route: '/employee/orders', icon: '📋' }],
    CLIENTE: [
      { label: 'Restaurantes', route: '/client/restaurants', icon: '🏪' },
      { label: 'Mis Pedidos', route: '/client/orders', icon: '🛒' },
    ],
  };

  private readonly roleLabelMap: Record<UserRole, string> = {
    ADMINISTRADOR: 'Administrador',
    PROPIETARIO: 'Propietario',
    EMPLEADO: 'Empleado',
    CLIENTE: 'Cliente',
  };

  constructor(private tokenService: TokenService, private router: Router) {}

  ngOnInit(): void {
    const role = this.tokenService.getRole();
    if (role) {
      this.navItems = this.roleNavMap[role] ?? [];
      this.roleLabel = this.roleLabelMap[role] ?? role;
    }
    this.email = this.tokenService.getEmail() ?? '';
  }

  logout(): void {
    this.tokenService.removeToken();
    this.router.navigate(['/login']);
  }
}
